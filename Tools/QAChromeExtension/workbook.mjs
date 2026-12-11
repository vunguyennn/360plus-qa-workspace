const limit = 20 * 1024 * 1024;

function zipEntries(buffer) {
  const view = new DataView(buffer);
  let end = view.byteLength - 22;
  const minimum = Math.max(0, end - 65535);
  while (end >= minimum && (view.getUint32(end, true) !== 0x06054b50 || end + 22 + view.getUint16(end + 20, true) !== view.byteLength)) end--;
  if (end < minimum || end < 0 || view.getUint16(end + 4, true) || view.getUint16(end + 6, true)) throw new Error('Unsupported or invalid .xlsx ZIP package.');
  const entries = new Map();
  const decoder = new TextDecoder();
  const count = view.getUint16(end + 10, true);
  let position = view.getUint32(end + 16, true);
  for (let index = 0; index < count; index++) {
    if (position + 46 > end || view.getUint32(position, true) !== 0x02014b50) throw new Error('Invalid .xlsx directory.');
    const nameLength = view.getUint16(position + 28, true);
    const next = position + 46 + nameLength + view.getUint16(position + 30, true) + view.getUint16(position + 32, true);
    if (next > end) throw new Error('Invalid .xlsx filename.');
    const name = decoder.decode(new Uint8Array(buffer, position + 46, nameLength));
    entries.set(name, {
      flags: view.getUint16(position + 8, true), method: view.getUint16(position + 10, true),
      compressed: view.getUint32(position + 20, true), size: view.getUint32(position + 24, true),
      offset: view.getUint32(position + 42, true)
    });
    position = next;
  }
  let total = 0;
  return async name => {
    const entry = entries.get(name);
    if (!entry) return null;
    const { flags, method, compressed, size, offset } = entry;
    if ((flags & 1) || size + total > limit || offset + 30 > end || view.getUint32(offset, true) !== 0x04034b50) throw new Error('Unsupported or oversized .xlsx entry.');
    const start = offset + 30 + view.getUint16(offset + 26, true) + view.getUint16(offset + 28, true);
    if (start + compressed > end) throw new Error('Truncated .xlsx entry.');
    const bytes = new Uint8Array(buffer, start, compressed);
    total += size;
    if (method === 0 && bytes.length === size) return decoder.decode(bytes);
    if (method !== 8) throw new Error('Unsupported .xlsx compression.');
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    const chunks = [];
    let received = 0;
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        received += value.length;
        if (received > size) throw new Error('Invalid .xlsx uncompressed size.');
        chunks.push(decoder.decode(value, { stream: true }));
      }
      if (received !== size) throw new Error('Truncated .xlsx XML.');
      return chunks.join('') + decoder.decode();
    } finally {
      await reader.cancel().catch(() => {});
    }
  };
}

const nodes = (element, name) => [...element.getElementsByTagNameNS('*', name)];
function parseXml(markup) {
  if (!markup || /<!DOCTYPE/i.test(markup)) throw new Error('Missing or unsupported workbook XML.');
  const document = new DOMParser().parseFromString(markup, 'application/xml');
  if (nodes(document, 'parsererror').length) throw new Error('Invalid workbook XML.');
  return document;
}

const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
const fields = {
  id: ['testcaseid', 'tcid', 'id'], title: ['testcasename', 'testcasetitle', 'title', 'testname', 'name', 'testcase', 'testdescription', 'description'],
  steps: ['steps', 'teststeps', 'stepbystep', 'steptoexecute', 'stepstoexecute', 'testprocedure', 'procedure'],
  expected: ['expectedresult', 'expectedresults', 'expected', 'expectedoutcome'],
  data: ['testdata', 'data', 'preconditions'], priority: ['priority', 'testpriority']
};
const guidanceFields = ['Case ID', 'Step', 'Instruction', 'Path', 'Target Kind', 'Target Value'];

function readGuidanceRow(values, columns, row) {
  const [caseId, step, instruction, path, kind, value] = columns.map(column => values.get(column) ?? '');
  return { row, entry: { caseId, step: /^\d+$/.test(step) ? Number(step) : NaN, instruction, path, target: { kind, value } } };
}

export function splitSteps(value) {
  return value.split(/(?:\r?\n\s*|\s+\/\s+)(?=\d+[.)]\s)|\r?\n/)
    .map(line => line.trim().replace(/^\d+[.)]\s*/, '')).filter(Boolean);
}

export async function readWorkbook(buffer) {
  if (buffer.byteLength > limit) throw new Error('Workbook exceeds 20 MB.');
  const get = zipEntries(buffer);
  const workbook = parseXml(await get('xl/workbook.xml'));
  const relations = parseXml(await get('xl/_rels/workbook.xml.rels'));
  const targets = new Map(nodes(relations, 'Relationship')
    .filter(row => row.getAttribute('Type')?.endsWith('/worksheet') && row.getAttribute('TargetMode') !== 'External')
    .map(row => [row.getAttribute('Id'), new URL(row.getAttribute('Target'), 'https://xlsx.invalid/xl/workbook.xml').pathname.slice(1)]));
  const sharedXml = await get('xl/sharedStrings.xml');
  const readText = element => nodes(element, 't').map(node => node.textContent).join('');
  const shared = sharedXml ? nodes(parseXml(sharedXml), 'si').map(readText) : [];
  const cases = [];
  const malformed = [];
  const guidanceRows = [];
  const seen = new Set();
  for (const sheet of nodes(workbook, 'sheet')) {
    const sheetName = sheet.getAttribute('name');
    const relationId = [...sheet.attributes].find(attribute => attribute.localName === 'id')?.value;
    if (!targets.has(relationId)) continue;
    const isGuidance = normalize(sheetName) === 'guidedsteps';
    let columns;
    for (const row of nodes(parseXml(await get(targets.get(relationId))), 'row')) {
      const values = new Map(nodes(row, 'c').map(cell => {
        const column = cell.getAttribute('r')?.match(/^[A-Z]+/)?.[0];
        const value = nodes(cell, 'v')[0]?.textContent ?? '';
        const type = cell.getAttribute('t');
        return [column, (type === 's' ? shared[Number(value)] ?? '' : type === 'inlineStr' ? readText(cell) : value).trim()];
      }));
      const rowNumber = Number(row.getAttribute('r'));
      if (isGuidance) {
        if (![...values.values()].some(Boolean)) continue;
        if (!columns) {
          const headers = new Map([...values].map(([column, value]) => [normalize(value), column]));
          columns = guidanceFields.map(field => headers.get(normalize(field)));
          if (columns.some(column => !column)) {
            guidanceRows.push({ row: rowNumber, issue: 'Guided Steps sheet is missing required headers.' });
            break;
          }
        } else guidanceRows.push(readGuidanceRow(values, columns, rowNumber));
        continue;
      }
      const headers = Object.fromEntries(Object.entries(fields).map(([key, aliases]) => [key, [...values].find(([, value]) => aliases.includes(normalize(value)))?.[0]]));
      if (headers.id && headers.title && headers.steps && headers.expected) { columns = headers; continue; }
      if (!columns) continue;
      const record = Object.fromEntries(Object.entries(columns).map(([field, column]) => [field, values.get(column) ?? '']));
      if (!/^[A-Z][A-Z0-9_-]*-\d+$/i.test(record.id)) continue;
      const key = record.id.toUpperCase();
      if (seen.has(key)) throw new Error(`Duplicate test case ID: ${record.id}.`);
      seen.add(key);
      const steps = splitSteps(record.steps);
      if (!record.title || !steps.length || !record.expected) { malformed.push(record.id); continue; }
      cases.push({ ...record, steps, sheet: sheetName, row: rowNumber });
    }
  }
  if (!cases.length) throw new Error('No complete test case rows found. Check the workbook headers.');
  return { cases, malformed, guidanceRows };
}
