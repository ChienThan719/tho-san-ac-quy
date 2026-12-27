// Gói game/ thành thư mục đăng lên GitHub Pages, chơi được không mạng: node tools/dong-goi.mjs <thư mục ra>
// Ghi tep.json (danh sách file kèm mã băm, ui/offline.js dùng để tải và tìm bản mới), sw.js, và đánh dấu trang để ui/offline.js bật lên. Bỏ trang tạo mã quà.
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const goc = fileURLToPath(new URL('../game/', import.meta.url)), bam = d => createHash('sha256').update(d).digest('hex');
export function dongGoi(ra) {
  rmSync(ra, { recursive: true, force: true }); cpSync(goc, ra, { recursive: true }); rmSync(join(ra, 'giftcode.html'));
  const t = join(ra, 'index.html'), cu = readFileSync(t, 'utf8'), moi = cu.replace('</title>', '</title>\n<meta name="offline" content="1">\n<meta name="robots" content="noindex">');
  if (moi === cu) throw new Error('index.html không có thẻ title'); writeFileSync(t, moi);
  return ghiTep(ra);
}
export function ghiTep(ra) {
  const tep = {}; for (const f of readdirSync(ra, { recursive: true }).map(String).sort()) { const d = join(ra, f), s = statSync(d), ten = relative(ra, d).replaceAll('\\', '/'); if (s.isFile() && ten !== 'tep.json' && ten !== 'sw.js') tep[ten] = [bam(readFileSync(d)), s.size]; }
  const ban = bam(JSON.stringify(tep)).slice(0, 12); writeFileSync(join(ra, 'tep.json'), JSON.stringify({ ban, tep })); return { ban, tep };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) { console.error('Thiếu thư mục ra'); process.exit(1); }
  const { ban, tep } = dongGoi(resolve(process.argv[2])), n = Object.values(tep); console.log(`Bản ${ban}: ${n.length} file, ${(n.reduce((a, x) => a + x[1], 0) / 1e6).toFixed(1)} MB`);
}
