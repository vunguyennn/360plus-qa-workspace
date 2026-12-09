'use strict';

const $ = id => document.getElementById(id);
const levels = {direct:'Bắt đầu từ ticket', mapped:'Liên quan theo bản đồ', review:'Cần xác nhận', recorded:'Scope QA đã ghi nhận'};
const dateFormat = new Intl.DateTimeFormat('vi-VN', {dateStyle:'medium', timeZone:'Asia/Ho_Chi_Minh'});
let response;
let currentArea;
let pending;
const selected = new Map();

function formatDate(iso) {
  const date = new Date(iso);
  return Number.isNaN(date.valueOf()) ? '' : dateFormat.format(date);
}

function el(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function hrefFor(id, area) {
  const url = new URL('/', location.origin);
  url.searchParams.set('id', id);
  if (area && area !== 'ticket') url.searchParams.set('area', area);
  return url.pathname + url.search;
}

function makeLink(text, href, external = false) {
  const anchor = el('a', text);
  anchor.href = href;
  if (external) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }
  return anchor;
}

function updateSelection() {
  $('selection-count').textContent = selected.size ? 'Đã chọn ' + selected.size + ' ca từ các màn hình' : 'Chưa chọn ca';
  $('copy').disabled = !selected.size;
}

function renderArea(requested, focus = false) {
  const area = response.areas.find(entry => entry.id === requested) ?? response.areas[0];
  currentArea = area.id;
  $('areas').replaceChildren(...response.areas.map(entry => {
    const anchor = makeLink(entry.name, hrefFor(response.item.id, entry.id));
    anchor.className = 'area-link';
    anchor.dataset.area = entry.id;
    if (entry.id === area.id) anchor.setAttribute('aria-current', 'location');
    anchor.append(el('small', levels[entry.level]));
    return anchor;
  }));
  $('area-title').textContent = area.name;
  $('area-badge').textContent = levels[area.level];
  $('area-badge').dataset.level = area.level;
  $('reason').textContent = area.reason;
  $('source').replaceChildren(document.createTextNode('Nguồn: '));
  if (area.source.url) $('source').append(makeLink(area.source.label, area.source.url, true));
  else $('source').append(document.createTextNode(area.source.label + ' · '), el('code', area.source.path + ':' + area.source.line));
  $('manual-check').hidden = !area.manualCheck;
  $('manual-check-text').textContent = area.manualCheck || '';
  $('cases').replaceChildren(...area.cases.map(item => {
    const line = el('li');
    const label = el('label');
    const check = el('input');
    check.type = 'checkbox';
    check.name = 'case';
    check.value = item.id;
    check.checked = selected.has(item.id);
    check.addEventListener('change', () => {
      if (check.checked) selected.set(item.id, {...item, area:area.name});
      else selected.delete(item.id);
      updateSelection();
    });
    const text = el('span');
    text.append(el('small', item.id + (item.priority ? ' · ' + item.priority : '')));
    text.append(el('span', item.title, 'case-title'));
    text.append(el('small', item.reason + ' ' + item.suite + ' · cache dòng ' + item.source.line));
    label.append(check, text);
    line.append(label);
    return line;
  }));
  $('no-cases').hidden = area.cases.length !== 0;
  $('copy-fallback').hidden = true;
  updateSelection();
  if (focus) $('area-title').focus();
}

function render(result, area, focus) {
  if (response?.item.id !== result.item.id) selected.clear();
  response = result;
  const item = result.item;
  $('ticket-title').textContent = item.title;
  $('ticket-meta').textContent = [item.type + ' ' + item.id, item.state && 'Snapshot: ' + item.state, result.topic].filter(Boolean).join('  /  ');
  $('ado-link').href = item.url;
  $('parent').hidden = !result.parent;
  if (result.parent) $('parent').replaceChildren(document.createTextNode('Ticket cha: '), makeLink('ADO ' + result.parent.id + (result.parent.title ? ' · ' + result.parent.title : ''), result.parent.url, true));
  $('snapshot-note').textContent = [
    'Chỉ mục local cập nhật ' + formatDate(result.data.indexModifiedAt),
    item.changed ? 'ticket ghi thay đổi ' + formatDate(item.changed) : null,
    result.matchedFrom === 'parent' ? 'dùng chủ đề của ticket cha' : null
  ].filter(Boolean).join(' · ') + '.';
  $('flags').replaceChildren(...result.flags.map(flag => el('li', flag)));
  $('flags').hidden = !result.flags.length;
  $('result').hidden = false;
  $('empty').hidden = true;
  renderArea(area);
  $('announcer').textContent = 'Đã tải ' + item.type + ' ' + item.id + ', ' + result.areas.length + ' mục cần xem.';
  if (focus) $('ticket-title').focus();
}

function showError(message, focus) {
  $('result').hidden = true;
  $('empty').hidden = true;
  $('query').setAttribute('aria-invalid', 'true');
  $('search-error').textContent = message;
  $('search-error').hidden = false;
  if (focus) $('query').focus();
}

async function lookup(value, {area, navigate = false, focus = false} = {}) {
  if (pending) pending.abort();
  const controller = new AbortController();
  pending = controller;
  $('submit').disabled = true;
  $('submit').textContent = 'Đang tra…';
  $('search-error').hidden = true;
  $('query').removeAttribute('aria-invalid');
  $('result').hidden = true;
  $('empty').hidden = true;
  $('announcer').textContent = 'Đang tra snapshot…';
  try {
    const data = await fetch('/api/impact?id=' + encodeURIComponent(value), {signal:controller.signal});
    const result = await data.json();
    if (!data.ok) {
      showError(result.message, focus);
      return;
    }
    $('query').value = result.item.id;
    render(result, area, focus);
    if (navigate) {
      const href = hrefFor(result.item.id, currentArea);
      if (href !== location.pathname + location.search) history.pushState(null, '', href);
    }
  } catch (error) {
    if (error.name !== 'AbortError') showError('Không kết nối được app local. Kiểm tra máy chủ và thử lại.', focus);
  } finally {
    if (pending === controller) {
      pending = null;
      $('submit').disabled = false;
      $('submit').textContent = 'Xem phạm vi';
    }
  }
}

async function followUrl() {
  const query = new URLSearchParams(location.search);
  const id = query.get('id');
  if (id) {
    $('query').value = id;
    if (response?.item.id === Number(id) && !$('result').hidden) renderArea(query.get('area'));
    else await lookup(id, {area:query.get('area')});
  } else {
    if (pending) pending.abort();
    $('result').hidden = true;
    $('search-error').hidden = true;
    $('query').removeAttribute('aria-invalid');
    $('query').value = '';
    $('empty').hidden = false;
  }
}

$('search').addEventListener('submit', event => {
  event.preventDefault();
  lookup($('query').value, {navigate:true, focus:true});
});
$('areas').addEventListener('click', event => {
  const link = event.target.closest('a[data-area]');
  if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.dataset.area !== currentArea) history.pushState(null, '', link.href);
  renderArea(link.dataset.area, true);
});
$('copy').addEventListener('click', async () => {
  const {item} = response;
  const text = [item.type + ' ' + item.id + ' · ' + item.url, ...Array.from(selected.values(), entry => entry.id + ' | ' + entry.area + ' | ' + entry.title)].join('\n');
  try {
    await navigator.clipboard.writeText(text);
    $('announcer').textContent = 'Đã sao chép ' + selected.size + ' ca.';
    $('selection-count').textContent = 'Đã sao chép ' + selected.size + ' ca';
  } catch {
    $('copy-fallback').hidden = false;
    $('copy-text').value = text;
    $('copy-text').focus();
    $('copy-text').select();
  }
});
window.addEventListener('popstate', followUrl);
followUrl();
