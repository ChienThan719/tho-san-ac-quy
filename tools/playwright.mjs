// Tìm Playwright: cài trong dự án, NODE_PATH, hoặc cài chung (npm -g) trên Windows.
import { createRequire } from 'node:module';
import { join } from 'node:path';
const thu = [import.meta.url]; if (process.env.APPDATA) thu.push(join(process.env.APPDATA, 'npm', 'node_modules', 'x.js'));
let pw;
for (const t of thu) { try { pw = createRequire(t)('playwright'); break; } catch { /* thử chỗ khác */ } }
if (!pw) { console.error('Chưa có Playwright. Cài: npm install -g playwright'); process.exit(1); }
export const { chromium } = pw;
