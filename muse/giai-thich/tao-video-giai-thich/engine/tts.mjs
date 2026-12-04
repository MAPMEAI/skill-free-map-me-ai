// Giọng đọc Edge TTS (miễn phí) + mốc thời gian từng từ → voice.mp3, scene-plan.json, captions.html, subtitles.srt
// Dùng qua: node engine/cli.mjs tts <thư mục video>
import {execFileSync, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const SR = 44100, SENT_GAP = 0.12, SCENE_TAIL = 0.22;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]);
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();
const norm = s => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const PY = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
const HELPER = join(dirname(fileURLToPath(import.meta.url)), 'edge_tts_words.py');
// Edge TTS trả từ không có dấu câu → ghép lại đúng chữ gốc (kèm dấu câu) từ lời đọc
function restorePunct(cues, text) {
  const toks = text.trim().split(/\s+/); let j = 0;
  for (const c of cues) {
    const target = norm(c.text).replace(/ /g, ''); if (!target) continue;
    let acc = '', k = j, got = [];
    while (k < toks.length && acc.length < target.length) { const n = norm(toks[k]).replace(/ /g, ''); if (n || got.length) got.push(toks[k]); acc += n; k++; }
    if (acc === target) { c.text = got.join(' '); j = k; }
  }
}

async function synth(text, voice, mp3) {
  const delays = [1000, 2000, 3000, 5000, 5000, 8000, 8000]; // Edge TTS thỉnh thoảng từ chối ngẫu nhiên
  for (let attempt = 0; ; attempt++) {
    try {
      const r = spawnSync(PY, [HELPER], {input: JSON.stringify({text, voice: voice.name, rate: voice.rate, pitch: voice.pitch, out: mp3}), encoding: 'utf8', env: {...process.env, PYTHONIOENCODING: 'utf-8'}, maxBuffer: 1 << 26});
      if (r.error) throw new Error(`Không chạy được ${PY}: ${r.error.message} (cần Python + pip install edge-tts)`);
      if (r.status) throw new Error((r.stderr || '').trim().split(/\r?\n/).at(-1) || 'lỗi không rõ');
      const cues = JSON.parse(r.stdout || '[]');
      restorePunct(cues, text);
      const tail = norm(text).split(' ').slice(-3).join(' ');
      if (cues.length && !norm(cues.map(c => c.text).join(' ')).endsWith(tail)) throw new Error('Edge TTS đọc thiếu cuối câu');
      return cues;
    } catch (e) {
      if (/Không chạy được/.test(e.message) || attempt >= delays.length) throw new Error(`TTS lỗi với câu: "${text}" — ${e.message}`);
      await sleep(delays[attempt]);
    }
  }
}

function applyCaptionMap(words, map) {
  const entries = Object.entries(map || {}).map(([from, to]) => [norm(from).split(' '), to]).sort((a, b) => b[0].length - a[0].length);
  const out = [];
  for (let i = 0; i < words.length; i++) {
    let hit = null;
    for (const [seq, to] of entries) {
      if (seq.every((w, k) => words[i + k] && norm(words[i + k].text) === w)) { hit = [seq, to]; break; }
    }
    if (hit) {
      const last = words[i + hit[0].length - 1];
      out.push({text: hit[1] + (last.text.match(/[.,!?;:]+$/)?.[0] || ''), start: words[i].start, end: last.end});
      i += hit[0].length - 1;
    } else out.push({...words[i]});
  }
  return out;
}

// Phụ đề kiểu phim tài liệu: mỗi cụm là một câu (tối đa 2 dòng ≈ 96 ký tự).
// Câu dài thì tách ở dấu phẩy/hai chấm gần giữa câu nhất, không được thì tách theo số ký tự.
const MAXC = 96;
const len = g => g.map(x => x.text).join(' ').length;
function splitLong(g) {
  if (len(g) <= MAXC || g.length < 4) return [g];
  const half = len(g) / 2; let best = -1, bd = 1e9, acc = 0;
  g.forEach((w, k) => { acc += w.text.length + 1; if (k < g.length - 2 && /[,;:]$/.test(w.text) && Math.abs(acc - half) < bd) { bd = Math.abs(acc - half); best = k; } });
  if (best < 0 || bd > half * .6) { acc = 0; best = g.findIndex(w => (acc += w.text.length + 1) >= half); }
  return [...splitLong(g.slice(0, best + 1)), ...splitLong(g.slice(best + 1))];
}
function groups(words) {
  const res = []; let g = [];
  for (const w of words) {
    if (g.length && w.start - g.at(-1).end > .7) { res.push(g); g = []; }
    g.push(w);
    if (/[.!?]$/.test(w.text)) { res.push(g); g = []; }
  }
  if (g.length) res.push(g);
  return res.flatMap(splitLong);
}

const srtTime = t => { const ms = Math.round(t * 1000); const p = (n, l = 2) => String(n).padStart(l, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };

export async function tts(proj) {
  const script = JSON.parse(readFileSync(join(proj, 'script.json'), 'utf8'));
  if (script.voiceFile) return importVoice(proj, script);
  const voice = {name: 'vi-VN-NamMinhNeural', rate: '-4%', pitch: '-2Hz', ...script.voice};
  const cache = join(proj, 'voice'), assets = join(proj, 'assets');
  mkdirSync(cache, {recursive: true}); mkdirSync(assets, {recursive: true});

  const silence = len => { const f = join(cache, `sil-${Math.round(len * 1000)}.wav`); if (!existsSync(f)) ff('-f', 'lavfi', '-i', `anullsrc=r=${SR}:cl=mono`, '-t', String(len), f); return f; };
  const toWav = (mp3, wav) => ff('-i', mp3, '-ar', String(SR), '-ac', '1', wav);

  const plan = [], allWords = [], pieces = [];
  let cursor = 0;
  for (const [idx, sc] of script.scenes.entries()) {
    if (!sc.id || sc.voiceText == null) throw new Error(`Cảnh #${idx + 1} thiếu id hoặc voiceText`);
    const sentences = sc.voiceText.trim().split(/(?<=[.!?])\s+/u).filter(Boolean);
    const scenePieces = []; let local = 0; const words = [];
    // một "đoạn đọc": có cache; nếu cả câu bị Edge TTS từ chối thì tách theo dấu phẩy/hai chấm
    const unit = async text => {
      const key = createHash('sha1').update(JSON.stringify([voice, text])).digest('hex').slice(0, 12);
      const mp3 = join(cache, key + '.mp3'), wav = join(cache, key + '.wav'), js = join(cache, key + '.json');
      let cues;
      if (existsSync(mp3) && existsSync(js)) cues = JSON.parse(readFileSync(js, 'utf8'));
      else { cues = await synth(text, voice, mp3); writeFileSync(js, JSON.stringify(cues)); }
      if (!existsSync(wav)) toWav(mp3, wav);
      return {wav, cues, d: dur(wav)};
    };
    const units = [];
    for (const s of sentences) {
      try { units.push(await unit(s)); }
      catch (e) {
        const parts = s.split(/(?<=[,:;])\s+/u).filter(Boolean);
        if (parts.length < 2) throw e;
        console.log(`  (tách câu theo dấu phẩy vì TTS từ chối: "${s.slice(0, 40)}...")`);
        for (const part of parts) units.push(await unit(part));
      }
    }
    units.forEach((u, k) => {
      u.cues.forEach(c => words.push({text: c.text, start: local + c.start, end: Math.min(local + u.d, local + c.end)}));
      scenePieces.push(u.wav); local += u.d;
      if (k < units.length - 1) { scenePieces.push(silence(SENT_GAP)); local += SENT_GAP; }
    });
    const tail = sc.pause ?? SCENE_TAIL; local += tail; scenePieces.push(silence(tail));
    const minD = sc.minDuration ?? 3.2;
    if (local < minD) { const pad = +(minD - local).toFixed(3); scenePieces.push(silence(pad)); local += pad; }
    if (idx === script.scenes.length - 1) { const hold = script.outroHold ?? 5; scenePieces.push(silence(hold)); local += hold; }
    plan.push({id: sc.id, start: +cursor.toFixed(3), duration: +local.toFixed(3), voiceText: sc.voiceText});
    words.forEach(w => allWords.push({scene: sc.id, text: w.text, start: cursor + w.start, end: cursor + w.end}));
    pieces.push(...scenePieces); cursor += local;
  }

  return finish(proj, script, plan, allWords, pieces);
}

// Ghép các mảnh âm thanh thành voice.mp3 và ghi scene-plan.json, captions.html, subtitles.srt, narration.txt
function finish(proj, script, plan, allWords, pieces) {
  const cache = join(proj, 'voice'), assets = join(proj, 'assets');
  const list = join(cache, 'concat.txt');
  writeFileSync(list, pieces.map(p => `file '${p.replace(/\\/g, '/')}'`).join('\n'));
  ff('-f', 'concat', '-safe', '0', '-i', list, '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', String(SR), join(assets, 'voice.mp3'));
  writeFileSync(join(assets, 'scene-plan.json'), JSON.stringify(plan, null, 1));

  // phụ đề: thứ tự từ giữ nguyên, chỉ đổi cách viết (captionMap) và ghép mốc thời gian
  let html = '', srt = '', n = 0;
  for (const sc of plan) {
    const ws = applyCaptionMap(allWords.filter(w => w.scene === sc.id), script.captionMap);
    groups(ws).forEach((g, k, all) => {
      const s = g[0].start, e = k < all.length - 1 ? all[k + 1][0].start : g.at(-1).end;
      html += `<div id="caption-${sc.id}-${k}" class="caption clip" data-start="${s.toFixed(3)}" data-duration="${(e - s).toFixed(3)}" data-track-index="10"><div class="caption-copy">` +
        g.map(w => `<span class="caption-word" data-word-start="${w.start.toFixed(3)}" data-word-end="${w.end.toFixed(3)}">${esc(w.text)}</span>`).join(' ') + '</div></div>\n';
      srt += `${++n}\n${srtTime(s)} --> ${srtTime(g.at(-1).end)}\n${g.map(w => w.text).join(' ')}\n\n`;
    });
  }
  writeFileSync(join(proj, 'captions.html'), html);
  writeFileSync(join(proj, 'subtitles.srt'), srt);
  writeFileSync(join(proj, 'narration.txt'), plan.map((p, i) => `${i + 1}. [${p.id}] ${p.voiceText}`).join('\n') + '\n');
  const total = plan.at(-1).start + plan.at(-1).duration;
  console.log(`TTS xong: ${plan.length} cảnh, ${total.toFixed(1)}s`);
  plan.forEach(p => console.log(`  ${p.id.padEnd(18)} ${p.start.toFixed(2).padStart(6)}s  +${p.duration.toFixed(2)}s${p.duration > 11 ? '  ⚠ dài, nên tách cảnh' : ''}`));
  return plan;
}

// ---- Dùng giọng đọc có sẵn (một file mp3/wav đọc liền cả bài, mỗi cảnh cách nhau một khoảng lặng) ----
function silences(wav, d) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', wav, '-af', `silencedetect=noise=-38dB:d=${d}`, '-f', 'null', '-'], {encoding: 'utf8'});
  const out = [], re = /silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g; let m;
  const txt = r.stderr || '';
  const starts = [...txt.matchAll(/silence_start: (-?[\d.]+)/g)].map(x => Math.max(0, +x[1]));
  const ends = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map(x => +x[1]);
  starts.forEach((st, i) => out.push([st, ends[i] ?? null]));
  return out;
}

export function importVoice(proj, script) {
  const cache = join(proj, 'voice'), assets = join(proj, 'assets');
  mkdirSync(cache, {recursive: true}); mkdirSync(assets, {recursive: true});
  const src = join(proj, script.voiceFile), N = script.scenes.length;
  if (!existsSync(src)) throw new Error(`Không thấy file giọng đọc: ${src}`);
  const wav = join(cache, 'import.wav');
  ff('-i', src, '-ar', String(SR), '-ac', '1', wav);
  const total = dur(wav);
  const silence = len => { const f = join(cache, `sil-${Math.round(len * 1000)}.wav`); if (!existsSync(f)) ff('-f', 'lavfi', '-i', `anullsrc=r=${SR}:cl=mono`, '-t', String(len), f); return f; };

  // 1) tìm ranh giới cảnh: tăng dần ngưỡng khoảng lặng cho tới khi ra đúng N đoạn nói
  let segs = null, used = 0;
  for (const d of [0.5, 0.6, 0.7, 0.8, 0.85, 0.9, 1.0, 1.2]) {
    const sil = silences(wav, d).map(([a, b]) => [a, b ?? total]);
    const sp = []; let pos = 0;
    for (const [a, b] of sil) { if (a - pos > 0.25) sp.push([pos, a]); pos = b; }
    if (total - pos > 0.25) sp.push([pos, total]);
    if (sp.length === N) { segs = sp; used = d; break; }
  }
  if (!segs) throw new Error(`Không tách được đúng ${N} đoạn từ file giọng đọc (độ dài ${total.toFixed(1)}s). Hãy để im lặng khoảng 1 giây giữa các cảnh, hoặc xuất mỗi cảnh một file.`);
  console.log(`Tách ${N} đoạn theo khoảng lặng ≥ ${used}s`);

  // 2) mốc từng từ: chia theo cụm câu (dấu , : . ? !) dựa trên các khoảng lặng nhỏ bên trong đoạn
  const inner = silences(wav, 0.2).map(([a, b]) => [a, b ?? total]);
  const plan = [], allWords = [], pieces = []; let cursor = 0;
  script.scenes.forEach((sc, idx) => {
    const [a0, b0] = segs[idx], lead = 0.06, a = Math.max(0, a0 - 0.06), b = Math.min(total, b0 + 0.08);
    const clip = join(cache, `seg-${String(idx + 1).padStart(2, '0')}.wav`);
    ff('-ss', String(a), '-t', String(b - a), '-i', wav, clip);
    const dseg = dur(clip);
    const phrases = sc.voiceText.trim().split(/(?<=[,:;.!?])\s+/u).filter(Boolean);
    const L = ph => ph.split(/\s+/).filter(Boolean).reduce((x, t) => x + t.replace(/[^\p{L}\p{N}]/gu, '').length + 1, 0);
    const cum = []; phrases.reduce((x, ph) => { cum.push(x + L(ph)); return x + L(ph); }, 0);  // cum[k] = số "ký tự" tới hết cụm k
    const sumL = cum.at(-1);
    // mỗi quãng nghỉ bên trong được gán cho ranh giới cụm gần nhất theo tỉ lệ độ dài chữ (thứ tự tăng dần)
    const cuts = inner.filter(([x, y]) => x > a0 + 0.2 && y < b0 - 0.1 && y - x >= 0.35).sort((p, q) => (q[1] - q[0]) - (p[1] - p[0])).slice(0, phrases.length - 1).sort((p, q) => p[0] - q[0]);
    const assigned = []; let lastK = -1;
    for (const c of cuts) {
      const m = (c[0] + c[1]) / 2; let best = -1, bd = 1e9;
      for (let k = lastK + 1; k < phrases.length - 1; k++) { const e = a0 + (b0 - a0) * cum[k] / sumL, dd = Math.abs(m - e); if (dd < bd) { bd = dd; best = k; } }
      if (best >= 0) { assigned.push([best, c]); lastK = best; }
    }
    const exact = assigned.length === phrases.length - 1;
    const words = []; let from = 0, tStart = a0;
    const chunkEnds = [...assigned.map(x => x[0]), phrases.length - 1];
    chunkEnds.forEach((endK, j) => {
      const tEnd = j < assigned.length ? assigned[j][1][0] : b0;
      const toks = phrases.slice(from, endK + 1).join(' ').split(/\s+/).filter(Boolean);
      const w = toks.map(t => t.replace(/[^\p{L}\p{N}]/gu, '').length + 1), sum = w.reduce((x, y) => x + y, 0);
      let t = tStart - a; const span = tEnd - tStart;
      toks.forEach((tok, i2) => { const e = t + span * w[i2] / sum; words.push({text: tok, start: lead + t, end: lead + e}); t = e; });
      from = endK + 1; if (j < assigned.length) tStart = assigned[j][1][1];
    });
    if (!exact) console.log(`  (cảnh ${sc.id}: ${assigned.length}/${phrases.length - 1} quãng nghỉ khớp dấu câu, phần còn lại chia theo độ dài chữ)`);
    let local = lead + dseg + 0.16; const sp = [silence(lead), clip, silence(0.16)];
    const minD = sc.minDuration ?? 3.2;
    if (local < minD) { const pad = +(minD - local).toFixed(3); sp.push(silence(pad)); local += pad; }
    if (idx === N - 1) { const hold = script.outroHold ?? 5; sp.push(silence(hold)); local += hold; }
    plan.push({id: sc.id, start: +cursor.toFixed(3), duration: +local.toFixed(3), voiceText: sc.voiceText});
    words.forEach(w => allWords.push({scene: sc.id, text: w.text, start: cursor + w.start, end: cursor + w.end}));
    pieces.push(...sp); cursor += local;
  });
  return finish(proj, script, plan, allWords, pieces);
}
