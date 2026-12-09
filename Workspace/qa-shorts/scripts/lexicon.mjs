// Respell technical terms so the Vietnamese voice reads them correctly.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const lex = JSON.parse(readFileSync(resolve(import.meta.dirname, '../src/lexicon.json'), 'utf8')).entries;
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const alt = [...lex].sort((a, b) => b.k.length - a.k.length).map((e) => esc(e.k)).join('|');
const re = new RegExp(`(?<![\\p{L}\\d])(${alt})(?![\\p{L}\\d])`, 'giu');

export const spoken = (text) =>
  text.replace(re, (m) => {
    const e = lex.find((x) => (x.cs ? x.k === m : x.k.toLowerCase() === m.toLowerCase()));
    return e ? e.v : m;
  });
