// Renders review stills for bcflow scenes 0-26 (one per beat at 80% + extra ~50%/90% of long beats).
import { build } from 'esbuild';
import path from 'node:path';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';

const root = process.cwd();
fs.mkdirSync(path.join(root,'out/bcflow-review-b'),{recursive:true});fs.writeFileSync(path.join(root, 'out/bcflow-review-b/_stub.js'), 'module.exports = new Proxy({}, { get: () => () => null });');
const tmp = path.join(root, 'out', 'bcflow-review-b', '_beats.cjs');
await build({
  entryPoints: [path.join(root, 'src/clips/bcflow/index.tsx')], bundle: true, platform: 'node', format: 'cjs', outfile: tmp,
  jsx: 'automatic', loader: { '.mp3': 'empty', '.wav': 'empty', '.png': 'empty', '.svg': 'empty', '.jpg': 'empty' }, logLevel: 'error',
  external: ['react', 'react-dom', 'remotion'], alias: { '@remotion/media': path.join(root, 'out/bcflow-review-b/_stub.js'), '@remotion/google-fonts/Inter': path.join(root, 'out/bcflow-review-b/_stub.js') },
});
fs.writeFileSync(path.join(root, 'out/bcflow-review-b/_stub.js'), 'module.exports = new Proxy({}, { get: () => () => null });');
const req = createRequire(import.meta.url);
const { BCFLOW_BEATS } = req(tmp);
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null; // e.g. "3,4,5"
const maxScene = 26;
const list = BCFLOW_BEATS.filter((b) => b.scene <= maxScene && (!only || only.includes(b.scene)));
const bundled = await bundle({ entryPoint: path.join(root, 'src/index.ts') });
const comp = await selectComposition({ serveUrl: bundled, id: 'bcflow' });
const out = path.join(root, 'out', 'bcflow-review-b');
const tag = process.argv[3] || '';
for (const b of list) {
  const file = path.join(out, `s${String(b.scene).padStart(2, '0')}_b${b.beat}${tag}.png`);
  await renderStill({ composition: comp, serveUrl: bundled, frame: b.frame, output: file, scale: 0.5, imageFormat: 'png' });
  console.log(file, b.frame);
}
fs.rmSync(tmp, { force: true });
