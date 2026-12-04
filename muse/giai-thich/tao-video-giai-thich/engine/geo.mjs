// Bản đồ thế giới (Natural Earth qua world-atlas, 1:50m) → SVG phép chiếu Mercator + bảng tra tên nước.
// Toạ độ gốc: chu vi xích đạo = W đơn vị, kinh độ -180 ở x=0, xích đạo ở y=W/2 (khớp hàm P() trong lib-head.js).
import {geoMercator, geoPath, geoClipRectangle} from 'd3-geo';
import {feature} from 'topojson-client';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
export const W = 1920;
const norm = s => String(s).toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim();

// Tên tiếng Việt hay dùng → tên tiếng Anh trong dữ liệu
const VI = {
  'việt nam': 'Vietnam', 'lào': 'Laos', 'campuchia': 'Cambodia', 'thái lan': 'Thailand', 'miến điện': 'Myanmar', 'myanmar': 'Myanmar',
  'mã lai': 'Malaysia', 'malaysia': 'Malaysia', 'singapore': 'Singapore', 'indonesia': 'Indonesia', 'philippines': 'Philippines',
  'trung quốc': 'China', 'nhật bản': 'Japan', 'nhật': 'Japan', 'triều tiên': 'North Korea', 'hàn quốc': 'South Korea', 'mông cổ': 'Mongolia', 'đài loan': 'Taiwan',
  'ấn độ': 'India', 'pakistan': 'Pakistan', 'iran': 'Iran', 'iraq': 'Iraq', 'thổ nhĩ kỳ': 'Turkey', 'ả rập xê út': 'Saudi Arabia', 'israel': 'Israel', 'ai cập': 'Egypt', 'libya': 'Libya',
  'đức': 'Germany', 'pháp': 'France', 'anh': 'United Kingdom', 'ý': 'Italy', 'tây ban nha': 'Spain', 'bồ đào nha': 'Portugal', 'hà lan': 'Netherlands', 'bỉ': 'Belgium',
  'ba lan': 'Poland', 'áo': 'Austria', 'thụy sĩ': 'Switzerland', 'thụy điển': 'Sweden', 'na uy': 'Norway', 'phần lan': 'Finland', 'đan mạch': 'Denmark', 'hy lạp': 'Greece',
  'hungary': 'Hungary', 'romania': 'Romania', 'bulgaria': 'Bulgaria', 'ireland': 'Ireland', 'iceland': 'Iceland', 'nga': 'Russia', 'ukraine': 'Ukraine', 'belarus': 'Belarus',
  'mỹ': 'United States of America', 'hoa kỳ': 'United States of America', 'canada': 'Canada', 'mexico': 'Mexico', 'cuba': 'Cuba', 'brazil': 'Brazil', 'argentina': 'Argentina',
  'úc': 'Australia', 'new zealand': 'New Zealand', 'nam phi': 'South Africa', 'ethiopia': 'Ethiopia', 'algeria': 'Algeria', 'maroc': 'Morocco', 'tunisia': 'Tunisia',
  'usa': 'United States of America', 'us': 'United States of America', 'uk': 'United Kingdom', 'britain': 'United Kingdom', 'great britain': 'United Kingdom',
  'czech republic': 'Czechia', 'czechia': 'Czechia', 'bosnia': 'Bosnia and Herz.', 'drc': 'Dem. Rep. Congo',
};
// Nhóm lịch sử / khu vực (dùng biên giới hiện đại để tô gần đúng)
const GROUPS = {
  'liên xô': ['Russia', 'Ukraine', 'Belarus', 'Moldova', 'Lithuania', 'Latvia', 'Estonia', 'Georgia', 'Armenia', 'Azerbaijan', 'Kazakhstan', 'Uzbekistan', 'Turkmenistan', 'Kyrgyzstan', 'Tajikistan'],
  'nam tư': ['Slovenia', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia', 'North Macedonia'],
  'tiệp khắc': ['Czechia', 'Slovakia'],
  'đông dương': ['Vietnam', 'Laos', 'Cambodia'],
  'triều tiên cả bán đảo': ['North Korea', 'South Korea'],
  'ấn độ thuộc anh': ['India', 'Pakistan', 'Bangladesh', 'Myanmar', 'Sri Lanka'],
  'đông ấn hà lan': ['Indonesia'],
  'baltic': ['Lithuania', 'Latvia', 'Estonia'],
  'bắc âu': ['Norway', 'Sweden', 'Finland', 'Denmark', 'Iceland'],
  'eu': ['Germany', 'France', 'Italy', 'Spain', 'Portugal', 'Netherlands', 'Belgium', 'Luxembourg', 'Austria', 'Ireland', 'Denmark', 'Sweden', 'Finland', 'Poland', 'Czechia', 'Slovakia', 'Hungary', 'Slovenia', 'Croatia', 'Romania', 'Bulgaria', 'Greece', 'Cyprus', 'Malta', 'Lithuania', 'Latvia', 'Estonia'],
};
GROUPS['ussr'] = GROUPS['liên xô']; GROUPS['yugoslavia'] = GROUPS['nam tư']; GROUPS['czechoslovakia'] = GROUPS['tiệp khắc']; GROUPS['indochina'] = GROUPS['đông dương'];

let cache, cacheKey;
// splits: [{country:'Vietnam', lat:17, north:'bắc việt nam', south:'nam việt nam'}] — cắt một nước theo vĩ tuyến thành hai vùng tô màu riêng
export function loadWorld(splits = []) {
  const key = JSON.stringify(splits);
  if (cache && cacheKey === key) return cache;
  const topo = JSON.parse(readFileSync(require.resolve('world-atlas/countries-50m.json'), 'utf8'));
  const fc = feature(topo, topo.objects.countries);
  const feats = fc.features.filter(f => f.id !== '010' && f.properties.name !== 'Antarctica');
  feats.forEach((f, k) => { if (!f.id) f.id = 'x' + k; });
  const mk = () => geoMercator().scale(W / (2 * Math.PI)).translate([W / 2, W / 2]).precision(0.2);
  const proj = mk(), path = geoPath(proj).digits(1);
  const byName = {}, extra = [];
  const out = [];
  for (const f of feats) {
    const sp = splits.find(x => norm(x.country) === norm(f.properties.name));
    if (!sp) { out.push({id: String(f.id), d: path(f)}); (byName[norm(f.properties.name)] ||= []).push(String(f.id)); continue; }
    const y = proj([0, sp.lat])[1];
    const north = geoPath(mk().postclip(geoClipRectangle(-1e4, -1e5, W + 1e4, y))).digits(1)(f);
    const south = geoPath(mk().postclip(geoClipRectangle(-1e4, y, W + 1e4, 1e5))).digits(1)(f);
    const idn = f.id + 'n', ids = f.id + 's';
    out.push({id: idn, d: north}, {id: ids, d: south});
    byName[norm(f.properties.name)] = [idn, ids];
    byName[norm(sp.north || f.properties.name + ' north')] = [idn];
    byName[norm(sp.south || f.properties.name + ' south')] = [ids];
  }
  cache = {feats, out, byName}; cacheKey = key;
  return cache;
}

// Trả về danh sách id cho một tên (Anh/Việt/nhóm/id) hoặc mảng tên; groups riêng của video ưu tiên trước.
export function resolver(extraGroups = {}, splits = []) {
  const {byName} = loadWorld(splits);
  const groups = {...GROUPS}; for (const [k, v] of Object.entries(extraGroups)) groups[norm(k)] = v;
  const unknown = new Set();
  const one = (name, depth = 0) => {
    const n = norm(name);
    if (groups[n] && depth < 4) return groups[n].flatMap(x => one(x, depth + 1));
    if (byName[n]) return byName[n];
    if (VI[n] && byName[norm(VI[n])]) return byName[norm(VI[n])];
    if (/^\d{3}$/.test(n)) return [n];
    unknown.add(name); return [];
  };
  const r = names => [...new Set((Array.isArray(names) ? names : [names]).flatMap(x => one(x)))];
  r.unknown = unknown;
  // bảng tra gửi vào trình duyệt
  r.index = () => {
    const idx = {};
    for (const [n, ids] of Object.entries(byName)) idx[n] = ids;
    for (const [vi, en] of Object.entries(VI)) if (byName[norm(en)]) idx[vi] = byName[norm(en)];
    for (const k of Object.keys(groups)) idx[k] = one(k);
    return idx;
  };
  return r;
}

export function mapSvg(splits = []) {
  const {out} = loadWorld(splits);
  const paths = out.filter(o => o.d).map(o => `<path id="c${o.id}" d="${o.d}"/>`).join('');
  return `<svg id="mapsvg" width="1920" height="1080" viewBox="0 0 1920 1080">
<defs>
<radialGradient id="sea" cx="50%" cy="45%" r="75%"><stop offset="0" style="stop-color:var(--sea1)"/><stop offset="1" style="stop-color:var(--sea2)"/></radialGradient>
<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="rgba(0,0,0,0)"/><line x1="0" y1="0" x2="0" y2="7" stroke="rgba(255,255,255,.22)" stroke-width="2"/></pattern>
<filter id="softglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
<rect width="1920" height="1080" fill="url(#sea)"/>
<g id="mapcam"><g id="countries">${paths}</g><g id="mhl"></g></g>
</svg>`;
}

export function countryNames() {
  return loadWorld().feats.map(f => f.properties.name).sort();
}
