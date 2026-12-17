// usage: node scripts/stills.mjs <comp> <outDir> <frame,frame,...>   (one bundle, many stills)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [comp, outDir, list] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public') });
const opts = { browserExecutable: 'C:/Program Files/Google/Chrome/Application/chrome.exe', chromeMode: 'chrome-for-testing', timeoutInMilliseconds: 120000 };
const composition = await selectComposition({ serveUrl, id: comp, ...opts });
for (const fr of list.split(',').map(Number)) {
  await renderStill({ composition, serveUrl, frame: fr, output: path.join(outDir, `${comp}-${String(fr).padStart(5, '0')}.png`), ...opts });
  console.log('still', fr);
}
