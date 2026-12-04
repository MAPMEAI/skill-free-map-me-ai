// Phim tài liệu motion graphic 16:9 — lệnh chung: node engine/cli.mjs <lệnh> <thư mục video> [tham số]
//   new <dir>          tạo thư mục video với script.json + scenes.js mẫu
//   tts <dir>          giọng đọc Edge TTS + mốc từng từ → assets/voice.mp3, scene-plan.json, captions.html, subtitles.srt
//   build <dir>        ghép dist/index.html (bản đồ, font, hoạt cảnh)
//   sfx <dir>          mở Chrome, xuất danh sách SFX (dist/sfx.json) + báo lỗi trang / tên nước sai / T() không khớp
//   audio <dir>        nhạc nền + SFX tự tạo, trộn với giọng đọc → dist/audio-mix.mp3
//   render <dir> [draft|standard|high]   xuất dist/video.mp4 (1920×1080, 30fps)
//   make <dir>         tts → build → sfx → audio → render
//   preview <dir> [giây,giây,...|scenes] chụp khung hình vào dist/prev/
//   check <dir>        chụp mỗi cảnh một ảnh + báo chữ tràn khung / đè phụ đề
//   img <dir> <tên> "<từ khoá>" [--list] [--pick N]   tìm + tải ảnh thật giấy phép tự do (Wikimedia Commons) → images/<tên>.jpg
//   countries          in danh sách tên nước dùng được cho bản đồ
import {execFileSync, spawnSync} from 'node:child_process';
import {copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {basename, dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';

const here = dirname(fileURLToPath(import.meta.url)), root = resolve(here, '..');
const require = createRequire(import.meta.url);
const [cmd, dirArg, ...rest] = process.argv.slice(2);
const proj = dirArg && resolve(dirArg);
const R = (...p) => readFileSync(join(...p), 'utf8');
const node = (script, ...a) => { const r = spawnSync(process.execPath, [script, ...a], {stdio: 'inherit', cwd: root}); if (r.status) process.exit(r.status); };
const need = (f, hint) => { if (!existsSync(f)) { console.error(`Thiếu ${f}. ${hint}`); process.exit(1); } };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// font có dấu tiếng Việt (Fontsource, giấy phép OFL) → dist/fonts + @font-face
function fonts(dist) {
  mkdirSync(join(dist, 'fonts'), {recursive: true});
  const list = [['oswald', ['500', '700']], ['be-vietnam-pro', ['400', '600', '700', '800']], ['playfair-display', ['400', '400-italic', '600']]];
  let css = '';
  for (const [pkg, ws] of list) for (const w of ws) {
    const dir = dirname(require.resolve(`@fontsource/${pkg}/package.json`));
    let c = readFileSync(join(dir, w + '.css'), 'utf8');
    c = c.replace(/,\s*url\(\.\/files\/[^)]+\.woff\) format\('woff'\)/g, '').replace(/url\(\.\/files\/([^)]+\.woff2)\)/g, (_, f) => { copyFileSync(join(dir, 'files', f), join(dist, 'fonts', f)); return `url(fonts/${f})`; });
    css += c.replace(/font-display:\s*swap/g, 'font-display: block') + '\n';
  }
  return css;
}

async function build() {
  const script = JSON.parse(R(proj, 'script.json'));
  need(join(proj, 'assets/scene-plan.json'), `Chạy: node engine/cli.mjs tts "${proj}"`);
  need(join(proj, 'scenes.js'), 'Viết hoạt cảnh B_[...] vào scenes.js');
  const dist = join(proj, 'dist'); mkdirSync(join(dist, 'images'), {recursive: true});
  copyFileSync(require.resolve('gsap/dist/gsap.min.js'), join(dist, 'gsap.min.js'));
  copyFileSync(join(here, 'hyperframes.json'), join(dist, 'hyperframes.json'));
  if (existsSync(join(proj, 'images'))) cpSync(join(proj, 'images'), join(dist, 'images'), {recursive: true});
  const plan = JSON.parse(R(proj, 'assets/scene-plan.json')).map(p => ({id: p.id, start: +p.start.toFixed(3), duration: +p.duration.toFixed(3)}));
  const last = plan.at(-1), total = +(last.start + last.duration).toFixed(2);
  const byId = Object.fromEntries(script.scenes.map(s => [s.id, s]));
  const scenesMeta = plan.map(p => { const s = byId[p.id] || {}; return {id: p.id, map: !!s.map, legend: !!s.legend, year: s.year, date: s.date, tone: s.tone, push: s.push, timeline: s.timeline}; });
  const usesMap = scenesMeta.some(s => s.map);
  const mapCfg = script.map || {};
  let svg = '', geo = '{}';
  const cf = join(proj, 'images', 'credits.json'), credits = existsSync(cf) ? JSON.parse(R(cf)) : {};
  if (Object.keys(credits).length) writeFileSync(join(proj, 'CREDITS.md'), ['# Nguồn ảnh (dán vào mô tả video)', '', ...Object.values(credits).map(c => `- ${c.title} — ${c.artist} — ${c.license} — ${c.page}`), ''].join('\n'));
  const meta = {theme: script.theme || 'history', credits: Object.fromEntries(Object.entries(credits).map(([k, c]) => { let a = String(c.artist || '').replace(/(Unknown author\s*)+/gi, 'Không rõ tác giả').replace(/^By\s+/i, '').trim(); if (a.length > 40) a = a.slice(0, 38).replace(/[\s.,;]+\S*$/, '') + '…'; return [k, `Ảnh: ${a} · ${c.license} · Wikimedia Commons`]; })), scenes: scenesMeta, map: {legend: mapCfg.legend, timeline: mapCfg.timeline, colors: mapCfg.colors, start: mapCfg.start, initialIds: {}}};
  if (usesMap) {
    const G = await import('./geo.mjs');
    const res = G.resolver(mapCfg.groups || {}, mapCfg.split || []);
    for (const [color, names] of Object.entries(mapCfg.initial || {})) for (const id of res(names)) meta.map.initialIds[id] = color;
    if (res.unknown.size) console.log('CẢNH BÁO — tên nước không tìm thấy trong map.initial:', [...res.unknown].join(', '), '(xem: node engine/cli.mjs countries)');
    svg = G.mapSvg(mapCfg.split || []); geo = JSON.stringify(res.index());
  }
  const css = fonts(dist) + R(here, 'style.css');
  const js = R(here, 'lib-head.js') + '\n' + R(proj, 'scenes.js') + '\n' + R(here, 'lib-tail.js');
  const legend = mapCfg.legend ? '<div id="legend"></div>' : '';
  const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=1920, height=1080"><title>${esc(script.title || basename(proj))}</title>
<script src="gsap.min.js"></script><style>${css}</style></head><body>
<div id="stage" data-composition-id="main" data-width="1920" data-height="1080" data-start="0" data-duration="${total}">
<div id="bg"><div class="tone" id="tone-dark"></div><div class="tone" id="tone-red"></div><div class="tone" id="tone-navy"></div><div class="tone" id="tone-sepia"></div><div class="tone" id="tone-black"></div><div id="smoke"></div><div id="dust"></div><div id="scan"></div></div>
<div id="map">${svg}</div>
<div id="hud"><div id="years"></div>${legend}</div>
<div id="scenes"></div>
<div id="wipe"><div></div><div></div></div><div id="vign"></div><div id="grain"></div><div id="fade"></div>
${R(proj, 'captions.html')}
<audio id="voice" class="clip" data-start="0" data-duration="${total}" data-track-index="0" src="audio-mix.mp3"></audio>
</div>
<script>window.PLAN=${JSON.stringify(plan)};window.META=${JSON.stringify(meta)};window.GEO=${geo};</script>
<script>${js}</script></body></html>`;
  writeFileSync(join(dist, 'index.html'), html);
  console.log(`build xong: ${join(proj, 'dist')} (${total}s, ${plan.length} cảnh${usesMap ? ', có bản đồ' : ''})`);
}

function render() {
  const dist = join(proj, 'dist');
  need(join(dist, 'audio-mix.mp3'), `Chạy: node engine/cli.mjs audio "${proj}"`);
  const q = ['draft', 'standard', 'high'].includes(rest[0]) ? rest[0] : 'standard';
  const bin = join(root, 'node_modules/hyperframes/dist/cli.js');
  const r = spawnSync(process.execPath, [bin, 'render', dist, '--output', join(dist, 'video.mp4'), '--quality', q], {stdio: 'inherit', cwd: root});
  if (r.status) process.exit(r.status);
  console.log(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate:format=duration', '-of', 'default=nw=1', join(dist, 'video.mp4')]).toString().trim());
}

function scaffold() {
  if (!proj) { console.error('Cần đường dẫn thư mục video, ví dụ: node engine/cli.mjs new "D:/CLAUDE COWORK/VIDEO GIAI THICH/the-chien-2"'); process.exit(1); }
  if (existsSync(join(proj, 'script.json'))) { console.error(`${proj} đã có script.json. Chọn thư mục khác hoặc sửa trực tiếp.`); process.exit(1); }
  mkdirSync(join(proj, 'images'), {recursive: true});
  cpSync(join(here, 'template'), proj, {recursive: true});
  console.log(`Đã tạo ${proj} — sửa script.json (lời đọc) và scenes.js (hoạt cảnh), rồi: node engine/cli.mjs make "${proj}"`);
}

switch (cmd) {
  case 'new': scaffold(); break;
  case 'tts': await (await import('./tts.mjs')).tts(proj); break;
  case 'build': await build(); break;
  case 'sfx': node(join(here, 'preview.mjs'), proj); break;
  case 'audio': node(join(here, 'audio.cjs'), proj); break;
  case 'render': render(); break;
  case 'preview': node(join(here, 'preview.mjs'), proj, rest[0] || 'scenes'); break;
  case 'check': node(join(here, 'preview.mjs'), proj, 'scenes', '--check'); break;
  case 'img': await (await import('./img.mjs')).img(proj, rest[0], rest[1], rest.slice(2)); break;
  case 'countries': console.log((await import('./geo.mjs')).countryNames().join('\n')); break;
  case 'make':
    await (await import('./tts.mjs')).tts(proj); await build();
    node(join(here, 'preview.mjs'), proj); node(join(here, 'audio.cjs'), proj); render(); break;
  default:
    console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(0, 12).join('\n'));
}
