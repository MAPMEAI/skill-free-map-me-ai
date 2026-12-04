// Tìm & tải ẢNH THẬT có giấy phép tự do từ Wikimedia Commons → <dir>/images/<tên>.jpg + ghi nguồn vào images/credits.json
// Dùng: node engine/cli.mjs img <dir> <tên> "<từ khoá tiếng Anh>" [--pick N] [--list] [--min 700]
//       node engine/cli.mjs img <dir> <tên> "File:Tên chính xác.jpg"
//   --list  chỉ in danh sách ứng viên (không tải) · --pick N  tải ứng viên thứ N (mặc định 0)
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const UA = {'User-Agent': 'tao-video-giai-thich/1.0 (Claude Code skill; personal documentary videos)'};
const API = 'https://commons.wikimedia.org/w/api.php';
const OK = /public domain|^pd|cc0|^cc[ -]by(-sa)?[ -]?\d|^cc by(-sa)? \d|gfdl|attribution/i;   // cho phép
const BAD = /\bnc\b|non-?commercial|\bnd\b|no ?deriv|fair use|copyrighted/i;               // loại
const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// Gọi bằng curl (Commons chặn fetch của Node bằng trang HTML). Bị giới hạn tốc độ (429/HTML) thì đợi rồi thử lại, tối đa 6 lần.
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function curl(u, out) {
  for (let k = 0; ; k++) {
    let code = 0, body = null;
    try {
      const args = ['-sL', '--max-time', '60', '-A', UA['User-Agent'], '-w', '\n%{http_code}', u];
      if (out) args.splice(1, 0, '-o', out);
      const r = execFileSync('curl', args, {maxBuffer: 1 << 28}).toString();
      const i = r.lastIndexOf('\n'); code = +r.slice(i + 1); body = r.slice(0, i);
    } catch (e) { code = 0; }
    const html = !out && /^\s*</.test(body || '');
    if (code >= 200 && code < 300 && !html) return body;
    if (k >= 5 || (code >= 400 && code < 500 && code !== 429)) throw new Error('Commons trả lỗi ' + (code || 'mạng'));
    const wait = 5000 * (k + 1);
    console.log(`  (Commons bận — đợi ${wait / 1000}s rồi thử lại)`); await sleep(wait);
  }
}
const getJSON = async u => JSON.parse(await curl(u));

async function query(params) {
  const u = API + '?' + new URLSearchParams({action: 'query', format: 'json', prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1920', ...params});
  const j = await getJSON(u);
  return Object.values(j.query?.pages || {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
}

function info(p) {
  const ii = p.imageinfo?.[0]; if (!ii) return null; const m = ii.extmetadata || {};
  const lic = strip(m.LicenseShortName?.value || m.License?.value || '');
  return {title: p.title, w: ii.width, h: ii.height, mime: ii.mime, url: ii.thumburl || ii.url, page: ii.descriptionurl,
    license: lic, artist: strip(m.Artist?.value || m.Credit?.value || 'Không rõ').slice(0, 80), desc: strip(m.ImageDescription?.value || '').slice(0, 120),
    ok: OK.test(lic) && !BAD.test(lic) && !/Restrictions/i.test(strip(m.Restrictions?.value || '')) && /jpeg|png/.test(ii.mime)};
}

export async function img(proj, name, q, args = []) {
  if (!proj || !name || !q) { console.error('Dùng: img <dir> <tên> "<từ khoá>" [--pick N] [--list] [--min 700]'); process.exit(1); }
  const pick = +(args[args.indexOf('--pick') + 1] ?? 0) || 0, list = args.includes('--list');
  const min = args.includes('--min') ? +args[args.indexOf('--min') + 1] : 700;
  let pages;
  if (/^file:/i.test(q)) pages = await query({titles: q});
  else pages = await query({generator: 'search', gsrnamespace: '6', gsrlimit: '20', gsrsearch: q + ' filetype:bitmap'});
  const all = pages.map(info).filter(Boolean);
  const cands = all.filter(c => c.ok && (c.w >= min || /^file:/i.test(q)));
  if (!cands.length) {
    console.log(`Không có ảnh dùng được cho "${q}" (giấy phép tự do, rộng ≥ ${min}px). Ứng viên bị loại:`);
    all.slice(0, 6).forEach(c => console.log(`  - ${c.title} | ${c.w}x${c.h} | ${c.license || '?'}`));
    process.exit(2);
  }
  cands.slice(0, 10).forEach((c, k) => console.log(`${k === pick ? '>' : ' '} [${k}] ${c.title} | ${c.w}x${c.h} | ${c.license} | ${c.artist}${c.desc ? ' | ' + c.desc : ''}`));
  if (list) return;
  const c = cands[pick]; if (!c) { console.error('Không có ứng viên số ' + pick); process.exit(1); }
  const dir = join(proj, 'images'); mkdirSync(dir, {recursive: true});
  const raw = join(dir, `_${name}.raw`); await curl(c.url, raw);
  const out = join(dir, name + '.jpg');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-vf', "scale='min(1920,iw)':-2", '-q:v', '3', out]);
  unlinkSync(raw);
  const cf = join(dir, 'credits.json'); const credits = existsSync(cf) ? JSON.parse(readFileSync(cf, 'utf8')) : {};
  credits[name] = {title: c.title.replace(/^File:/, ''), artist: c.artist, license: c.license, page: c.page};
  writeFileSync(cf, JSON.stringify(credits, null, 1));
  console.log(`Đã lưu images/${name}.jpg — ${c.license} · ${c.artist}. Nhớ XEM ảnh (Read) trước khi dùng.`);
}
