// One-time sign-in helper. The USER signs in by hand in the window that opens;
// this script never types or reads a password. It saves the browser session
// (cookies) to auth/<env>.json, which is gitignored.
//
//   npm run login -- qa
//   npm run login -- blank
import { chromium } from '@playwright/test';
import { createInterface } from 'node:readline/promises';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENVS = {
  qa: 'https://qaweb360plus.360awareqa.com/',
  blank: 'https://vublankv40.360awareqa.com/',
};

const env = process.argv[2];
if (!ENVS[env]) {
  console.error('Usage: npm run login -- <qa|blank>');
  process.exit(2);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'auth', `${env}.json`);
mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const context = await browser.newContext({ viewport: null });
const page = await context.newPage();
await page.goto(ENVS[env]);

console.log(`\nA Chrome window opened at the ${env} environment.`);
console.log('Sign in there yourself. When the 360 Plus home page is showing,');
const rl = createInterface({ input: process.stdin, output: process.stdout });
await rl.question('come back here and press Enter to save the session... ');
rl.close();

await context.storageState({ path: out });
await browser.close();
console.log(`Saved session to auth/${env}.json (gitignored, do not share or commit).`);
