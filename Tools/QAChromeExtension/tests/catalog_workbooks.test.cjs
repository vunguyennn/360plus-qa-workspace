const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { inflateRawSync } = require('node:zlib');
const { test } = require('node:test');
const vm = require('node:vm');

const root = join(__dirname, '..');
const read = name => readFileSync(join(root, name), 'utf8');
const { workbooks } = JSON.parse(read('catalog/index.json'));
const { pathPattern } = (() => {
  const context = vm.createContext({});
  vm.runInContext(read('catalog.js'), context);
  return context.qaRunnerCatalog;
})();
// Hint prefixes are the case-ID gates in guided-steps.js (item?.id?.startsWith('PREFIX-')).
const hintPrefixes = [...read('guided-steps.js').matchAll(/id\?\.startsWith\('([A-Z0-9-]+-)'\)/g)].map(match => match[1]);

// Case IDs without a DOM parser: every shared string that looks like a test case ID.
function caseIds(buffer) {
  let end = buffer.length - 22;
  while (end >= 0 && buffer.readUInt32LE(end) !== 0x06054b50) end--;
  let position = buffer.readUInt32LE(end + 16);
  for (let index = buffer.readUInt16LE(end + 10); index > 0; index--) {
    const nameLength = buffer.readUInt16LE(position + 28);
    const name = buffer.toString('utf8', position + 46, position + 46 + nameLength);
    if (name === 'xl/sharedStrings.xml') {
      const offset = buffer.readUInt32LE(position + 42);
      const start = offset + 30 + buffer.readUInt16LE(offset + 26) + buffer.readUInt16LE(offset + 28);
      const data = buffer.subarray(start, start + buffer.readUInt32LE(position + 20));
      const xml = (buffer.readUInt16LE(position + 10) ? inflateRawSync(data) : data).toString('utf8');
      return [...xml.matchAll(/<(?:\w+:)?t[^>]*>([^<]*)<\/(?:\w+:)?t>/g)].map(match => match[1].trim()).filter(text => /^[A-Z][A-Z0-9_-]*-\d+$/i.test(text));
    }
    position += 46 + nameLength + buffer.readUInt16LE(position + 30) + buffer.readUInt16LE(position + 32);
  }
  return [];
}

test('catalog index entries have unique IDs, valid files and valid paths', () => {
  assert.ok(workbooks.length >= 2);
  assert.equal(new Set(workbooks.map(item => item.id)).size, workbooks.length, 'duplicate catalog id');
  assert.equal(new Set(workbooks.map(item => item.file)).size, workbooks.length, 'duplicate catalog file');
  for (const item of workbooks) {
    assert.match(item.id, /^[a-z0-9-]+$/, item.id);
    assert.equal(typeof item.title, 'string', item.id);
    assert.match(item.file, /^[\w.-]+\.xlsx$/, item.id);
    assert.ok(Array.isArray(item.paths) && item.paths.length > 0, item.id);
    for (const path of item.paths) {
      assert.ok(path === '/aware' || path.startsWith('/aware/'), `${item.id}: ${path}`);
      assert.doesNotMatch(path, /\/{2}|\s|[?#]/, `${item.id}: ${path}`);
      assert.doesNotThrow(() => pathPattern(path), `${item.id}: ${path}`);
    }
  }
});

test('every packaged workbook exists and equals its Test Cases source byte for byte', () => {
  for (const item of workbooks) {
    const packaged = join(root, 'catalog', item.file);
    assert.ok(existsSync(packaged), `${item.file} missing from ext/catalog`);
    // Same location phase1.test.cjs uses (two levels above ext/); a flat scratch copy keeps Test Cases beside ext/.
    const source = [join(root, '..', '..', 'Test Cases', item.file), join(root, '..', 'Test Cases', item.file)].find(existsSync);
    assert.ok(source, `${item.file} missing from Test Cases`);
    assert.ok(readFileSync(packaged).equals(readFileSync(source)), `${item.file} differs from its Test Cases source`);
  }
});

test('every packaged workbook has at least one case gated by a guided-steps hint prefix', () => {
  assert.ok(hintPrefixes.length > 20);
  for (const item of workbooks) {
    const ids = caseIds(readFileSync(join(root, 'catalog', item.file)));
    assert.ok(ids.length > 0, `${item.file} has no case IDs`);
    if (item.id === 'rules-note-submitted') continue; // gated by exact pilot IDs and step text, not a prefix
    assert.ok(ids.some(id => hintPrefixes.some(prefix => id.toUpperCase().startsWith(prefix))), `${item.file} has no case with a hint prefix`);
  }
});
