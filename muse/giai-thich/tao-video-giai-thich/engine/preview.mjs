// Mở dist/index.html bằng Chrome: xuất danh sách SFX, chụp khung hình, kiểm tra bố cục.
// Dùng: node engine/preview.mjs <thư mục video> [mốc giây,... | scenes] [--check]
//   (không có mốc) chỉ xuất SFX · "scenes" = chụp mỗi cảnh một ảnh ở 70% thời lượng · --check = báo chữ tràn/đè vùng phụ đề
import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join, extname, resolve} from 'node:path';

const args = process.argv.slice(2);
const proj = resolve(args[0] || '.');
const check = args.includes('--check');
const spec = args.slice(1).find(a => !a.startsWith('--')) || '';
const dir = join(proj, 'dist');
const mime = {'.woff': 'font/woff', '.svg': 'image/svg+xml', '.css': 'text/css', '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.json': 'application/json'};
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(p => p && existsSync(p));
if (!chrome) throw new Error('Không tìm thấy Chrome. Đặt biến môi trường CHROME_PATH tới chrome.exe.');

const srv = createServer(async (q, r) => {
  try { const f = join(dir, q.url === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0])); r.setHeader('content-type', mime[extname(f)] || 'application/octet-stream'); r.end(await readFile(f)); }
  catch { r.writeHead(404); r.end(); }
});
await new Promise(r => srv.listen(0, r));
const b = await chromium.launch({executablePath: chrome});
const p = await b.newPage({viewport: {width: 1920, height: 1080}});
let errors = 0;
p.on('pageerror', e => { errors++; console.log('LỖI TRANG:', e.message); });
p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) { errors++; console.log('LỖI CONSOLE:', m.text()); } });
p.on('response', r => { if (r.status() >= 400 && !r.url().endsWith('audio-mix.mp3')) { errors++; console.log('THIẾU FILE:', r.url().replace(/^https?:\/\/[^/]+/, ''), r.status()); } });
await p.goto('http://127.0.0.1:' + srv.address().port, {waitUntil: 'domcontentloaded'});
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);

const sfx = await p.evaluate(() => window.__sfx || []);
await writeFile(join(dir, 'sfx.json'), JSON.stringify(sfx));
console.log('SFX:', sfx.length, 'hiệu ứng');
const miss = await p.evaluate(() => window.__miss || []);
const mm = miss.filter(m => m.map), tm = miss.filter(m => !m.map);
if (tm.length) console.log('CẢNH BÁO — T() không khớp từ nào (dùng thời điểm dự phòng):', JSON.stringify(tm));
if (mm.length) { errors++; console.log('LỖI — tên nước không có trong dữ liệu bản đồ:', [...new Set(mm.map(m => m.name))].join(', '), '(xem: node engine/cli.mjs countries)'); }

const plan = await p.evaluate(() => window.PLAN);
const seek = t => p.evaluate(t => { window.__timelines.main.seek(t, false); }, t);
let times = [];
if (spec === 'scenes') times = plan.map(s => +(s.start + s.duration * .7).toFixed(2));
else times = spec.split(',').filter(Boolean).map(Number);
if (times.length) await mkdir(join(dir, 'prev'), {recursive: true});
for (const t of times) { await seek(t); await p.screenshot({path: join(dir, 'prev', `t${t}.png`)}); console.log('ảnh', t + 's'); }

if (check) {
  let issues = 0;
  for (const s of plan) {
    for (const f of [.45, .7, .92]) {
      const t = s.start + s.duration * f; await seek(t);
      const found = await p.evaluate(id => {
        const sc = document.getElementById('scene-' + id); const out = []; if (!sc) return out;
        const vis = e => { for (let n = e; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); if (+c.opacity < .6 || c.visibility === 'hidden' || c.display === 'none') return false; } return true; };
        sc.querySelectorAll('*').forEach(e => {
          const own = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
          if (!own || !vis(e)) return;
          const rg = document.createRange(); rg.selectNodeContents(e);
          const r = rg.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return; // đo vùng chữ thật, không đo khung chứa
          const txt = e.textContent.trim().slice(0, 30);
          if (r.left < -4 || r.right > 1924 || r.top < -4 || r.bottom > 1084) out.push(`tràn khung: "${txt}" (${Math.round(r.left)},${Math.round(r.top)})-(${Math.round(r.right)},${Math.round(r.bottom)})`);
          else if (r.bottom > 925 && r.left < 1560 && r.right > 360) out.push(`đè vùng phụ đề: "${txt}" y=${Math.round(r.top)}-${Math.round(r.bottom)}`);
          if (e.scrollWidth > e.clientWidth + 6 && getComputedStyle(e).overflow === 'hidden' && !e.classList.contains('hw') && !e.closest('.hw')) out.push(`chữ bị cắt: "${txt}"`);
        });
        return out;
      }, s.id);
      for (const m of new Set(found)) { issues++; console.log(`  [${s.id} @${t.toFixed(1)}s] ${m}`); }
    }
  }
  console.log(issues ? `KIỂM TRA: ${issues} điểm cần xem lại` : 'KIỂM TRA: không thấy chữ tràn/đè vùng phụ đề');
}
await b.close(); srv.close();
process.exit(errors ? 1 : 0);
