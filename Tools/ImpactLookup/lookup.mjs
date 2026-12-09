import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { topics } from './catalog.mjs';
import { profiles } from './profiles.mjs';

const mapPath = 'knowledge/360Plus_Impacted_Areas_Map.md';
const casePath = 'knowledge/Test_Cases/cache/cases.tsv';
const itemPath = 'knowledge/ADO_Digest/Items_Index.tsv';
const projectUrl = 'https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/';
const preferredPriorities = ['Critical', 'High', 'Medium', 'Low'];
const boringWords = new Set(['the','and','with','from','this','when','after','before','for','into','using','verify','create','display','edit','settings','configuration','does','not','plus']);
const scenarioSignals = [
  [/command\s*(?:&|and)\s*control|\bc&c\b/i, /command\s*(?:&|and)\s*control|\bc&c\b/i],
  [/deactivat|inactive/i, /deactivat|inactive/i],
  [/operational log/i, /operational log|log note/i],
  [/date range|time zone|eastern time/i, /date range|time zone|eastern time|utc/i],
  [/fixed asset id/i, /fixed asset id/i],
  [/duplicate|same name|trùng tên/i, /duplicate|same name|unique name/i]
];

const lines = file => readFileSync(file, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
const visibleText = text => (text ?? '').replace(/https?:\/\/\S+/gi, '[link]').replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[email]').trim().slice(0, 260);
const words = text => [...new Set((text.toLowerCase().match(/[a-z][a-z0-9]{2,}/g) ?? []).filter(word => !boringWords.has(word)).map(word => word.length > 4 ? word.replace(/s$/, '') : word))];
const termSet = text => new Set(words(text));

export function parseWorkItemId(input) {
  const value = String(input ?? '').trim();
  const bare = /^(?:(?:ADO|Bug|Task)\s*)?#?([1-9]\d{0,9})$/i.exec(value);
  if (bare) return Number(bare[1]);
  let url;
  try { url = new URL(value); } catch { return null; }
  if (url.protocol !== 'https:' || url.username || url.password) return null;
  const appvity = url.hostname === 'appvity.visualstudio.com' ||
    (url.hostname === 'dev.azure.com' && /^\/appvity(?:\/|$)/i.test(url.pathname));
  const item = appvity && /\/_workitems\/edit\/([1-9]\d{0,9})\/?$/i.exec(url.pathname);
  return item ? Number(item[1]) : null;
}

function indexMap(workspace) {
  const sections = [];
  for (const [line, text] of lines(join(workspace, mapPath)).entries()) {
    const heading = /^#{1,6}\s+(.+)$/.exec(text);
    if (heading) sections.push({heading:heading[1], line:line + 1, body:[]});
    else if (sections.length) sections.at(-1).body.push({line:line + 1, text});
  }
  return sections;
}

function getParent(id, snapshotRoot, items) {
  for (const folder of ['knowledge', 'ADO_Knowledge']) {
    let dossier;
    try { dossier = lines(join(snapshotRoot, folder, 'Sources', id + '.md')); }
    catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    for (const entry of dossier) {
      const relation = /^-\s+System\.LinkTypes\.Hierarchy-Reverse:\s+\[ADO\s+(\d+)\]/i.exec(entry);
      if (relation) {
        const parent = Number(relation[1]);
        return {id:parent, title:items.get(parent)?.title ?? null, url:projectUrl + parent};
      }
    }
    return null;
  }
  return null;
}

function suggestCases(candidates, topicWords, areaWords, focus = [], exclude = null) {
  const scored = [];
  for (const item of candidates) {
    const common = topicWords.filter(term => item.terms.has(term));
    if (!areaWords.test(item.title) || common.length === 0 || exclude?.test(item.title)) continue;
    const sameScenario = focus.filter(pattern => pattern.test(item.title)).length;
    if (focus.length && !sameScenario) continue;
    const score = sameScenario * 15 + common.length * 3 + (areaWords.test(item.group) ? 1 : 0);
    const priority = preferredPriorities.indexOf(item.priority);
    scored.push({item, common, score, priority:priority < 0 ? preferredPriorities.length : priority});
  }
  const unique = new Map();
  for (const hit of scored.sort((a, b) => b.score - a.score || a.priority - b.priority || a.item.id.localeCompare(b.item.id))) {
    if (unique.has(hit.item.id)) continue;
    const { id, title, priority, suite, line } = hit.item;
    unique.set(id, {id, title, priority, suite, source:{path:casePath, line}, reason:'Khớp từ khóa: ' + hit.common.slice(0, 4).join(', ') + '.'});
    if (unique.size === 4) break;
  }
  return [...unique.values()];
}

function compactCase(item) {
  const {id, title, priority, suite, line} = item;
  return {id, title, priority, suite, source:{path:casePath, line}, reason:'Khớp thao tác hoặc điều kiện của phạm vi này.'};
}

function profileCases(candidates, matches) {
  const used = new Set();
  return matches.flatMap(pattern => {
    const hit = candidates.find(item => !used.has(item.id) && pattern.test(item.title));
    if (!hit) return [];
    used.add(hit.id);
    return [compactCase(hit)];
  });
}

function profileSource(workspace, path) {
  try { return lines(join(workspace, path)); }
  catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

export function loadLookup(workspace, snapshotRoot) {
  const index = join(workspace, itemPath);
  const items = new Map();
  for (const line of lines(index)) {
    const [id, type, state, , changed, ...title] = line.split('\t');
    if (!/^\d+$/.test(id) || !type || !title.length) continue;
    items.set(Number(id), {id:Number(id), type, state:visibleText(state), changed, title:visibleText(title.join(' ')), url:projectUrl + id});
  }
  const caseFile = join(workspace, casePath);
  let cases = [];
  let caseCacheAvailable = true;
  try {
    cases = lines(caseFile).flatMap((row, index) => {
      const [id, suite, group, priority, , title] = row.split('\t', 7);
      if (!/^[A-Z][A-Z0-9-]+-\d+$/i.test(id) || !title) return [];
      const clean = visibleText(title);
      return [{id, suite, group, priority, title:clean, line:index + 1, terms:termSet(clean + ' ' + group)}];
    });
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    caseCacheAvailable = false;
  }
  const sections = indexMap(workspace);
  const data = {indexModifiedAt:statSync(index).mtime.toISOString(), caseCacheAvailable, engineRevision:'scope-profiles-v3'};
  const catalog = topics.map(topic => ({
    ...topic,
    cases:cases.filter(item => topic.suites.test(item.id + ' ' + item.suite)),
    section:sections.find(section => section.heading.startsWith(topic.heading))
  }));
  const scopedProfiles = profiles.map(profile => ({
    ...profile,
    cases:cases.filter(item => profile.suites.test(item.id)),
    sourceLines:profileSource(workspace, profile.source)
  })).filter(profile => profile.sourceLines.length);

  return function lookup(id) {
    const item = items.get(id);
    if (!item) return {httpStatus:404, code:'unknown_id', message:'Không có ID này trong snapshot. Kiểm tra ID hoặc mở ticket trong ADO.'};
    if (!['Bug','Task'].includes(item.type)) {
      return {httpStatus:422, code:'unsupported_type', message:'Ticket này có loại ' + item.type + '. Hãy chọn một Bug hoặc Task.'};
    }
    const parent = getParent(id, snapshotRoot, items);
    const profile = scopedProfiles.find(entry => entry.match.test(item.title));
    const matches = catalog.filter(topic => topic.match.test(item.title));
    const parentMatches = matches.length || !parent?.title ? [] : catalog.filter(topic => topic.match.test(parent.title));
    const matchedTopics = (matches.length ? matches : parentMatches).slice(0, 2);
    const [topic] = matchedTopics;
    const matchedFrom = profile ? 'ticket-profile' : topic ? matches.length ? 'ticket' : 'parent' : null;
    const flags = [];
    if (!caseCacheAvailable) flags.push('Thiếu TC cache. Vẫn có thể xem phạm vi và mở ticket để chọn case.');
    if (item.type === 'Task' && !parent) flags.push('Snapshot của Task chưa có liên kết cha. Phạm vi được gợi ý theo tiêu đề Task.');
    if (parent && !parent.title) flags.push('Snapshot có ID cha nhưng thiếu metadata để đối chiếu.');
    if (!topic && !profile) flags.push('Chưa tìm thấy chủ đề trong bản đồ pilot. Đọc repro hoặc AC và xác định các màn hình liên quan trước khi chốt scope.');
    if (!profile && matchedTopics.length > 1) flags.push('Phạm vi giao nhau với ' + matchedTopics[1].name + '. Kiểm tra điều kiện nào của từng luồng áp dụng cho ticket.');
    const ticketWords = words(item.title);
    const focus = scenarioSignals.filter(([signal]) => signal.test(item.title)).map(([, test]) => test);
    const conflictingCase = /operational log.*\btriggers?\b/i.test(item.title) ? /(?:does not|must not|never) trigger/i : null;
    if (conflictingCase && matchedTopics.some(entry => entry.cases.some(test => conflictingCase.test(test.title) && /operational log/i.test(test.title)))) {
      flags.push('TC cache có case Operational Log mô tả “does not trigger” khác hướng với tiêu đề Bug. Đọc Repro Steps và Expected trong ADO trước khi chọn ca.');
    }
    const primary = {
      id:'ticket',
      name:item.type === 'Bug' ? 'Retest repro gốc' : 'Kiểm tra Acceptance Criteria',
      level:'direct',
      reason:item.type === 'Bug' ? 'Mở ticket để lặp lại điều kiện và thao tác trong Repro Steps. Dùng Expected của ticket để kết luận.' :
        'Mở Task để đối chiếu với Acceptance Criteria hoặc mô tả được duyệt. Kiểm tra Story cha nếu tiêu chí nằm ở đó.',
      source:{label:'ADO ' + id + ' · ' + (item.type === 'Bug' ? 'Repro Steps' : 'Acceptance Criteria'), url:item.url},
      cases:profile ? [] : suggestCases(matchedTopics.flatMap(entry => entry.cases), ticketWords, /./, focus, conflictingCase)
    };
    const areas = [primary];
    if (profile) {
      const picks = new Map();
      for (const [index, area] of profile.areas.entries()) {
        if (!profile.sourceLines[area.line - 1]?.trim()) continue;
        const casesForArea = profileCases(profile.cases, area.matches);
        for (const item of casesForArea) picks.set(item.id, item);
        areas.push({
          id:'area-' + (index + 1), name:area.name, level:'recorded', reason:area.reason,
          source:{label:'Scope QA đã ghi nhận', path:profile.source, line:area.line},
          manualCheck:area.check || null, cases:casesForArea
        });
      }
      primary.cases = [...picks.values()].slice(0, 4);
      if (areas.length === 1) flags.push('Thiếu dòng nguồn của scope QA. Mở ticket và xác nhận phạm vi trực tiếp.');
      if (areas.some(area => area.manualCheck)) flags.push('Mục “Kiểm tay từ scope QA” là hướng dẫn đối chiếu từ report, chưa được gắn với mã TC.');
      return {item, parent, topic:profile.name, matchedFrom, flags, areas, data};
    }
    for (const [groupIndex, matched] of matchedTopics.entries()) {
      for (const [index, area] of matched.areas.entries()) {
        const section = area.heading ? sections.find(entry => entry.heading.startsWith(area.heading)) : matched.section;
        const anchor = section?.body.find(entry => entry.text.toLowerCase().includes(area.anchor.toLowerCase()));
        if (!section) continue;
        const candidateWords = [...new Set([...ticketWords, ...words(matched.name)])];
        areas.push({
          id:'area-' + (groupIndex * 10 + index + 1), name:area.name, level:anchor ? 'mapped' : 'review', reason:area.reason,
          source:{label:section.heading, path:mapPath, line:anchor?.line ?? section.line},
          cases:suggestCases(matched.cases, candidateWords, area.words, focus, conflictingCase).concat(
            suggestCases(matched.cases, candidateWords, area.words, [], conflictingCase)
          ).filter((item, position, list) => list.findIndex(entry => entry.id === item.id) === position).slice(0, 4)
        });
      }
    }
    if (topic && areas.length === 1) flags.push('Không tìm thấy đoạn bản đồ tương ứng trong bản hiện tại. Kiểm tra lại dữ liệu nguồn.');
    return {item, parent, topic:topic?.name ?? null, matchedFrom, flags, areas, data};
  };
}
