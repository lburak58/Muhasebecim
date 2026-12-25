// node telefon/derle.mjs : bilgisayardaki tek dosyadan iPhone'da ana ekrana eklenen sürümü üretir (telefon/yayin).
// Çıktıda kayıt yoktur, yalnız boş uygulama vardır.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const yol = p => fileURLToPath(new URL(p, import.meta.url));
const kaynak = process.argv[2] ? process.argv[2] : yol('../Muhasebecim.html'), cikti = yol('./yayin/');
const ozet = (m, k = 'base64') => createHash('sha256').update(m).digest(k);
let h = fs.readFileSync(kaynak, 'utf8').replace(/\r\n/g, '\n');
const betikler = [...h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${ozet(m[1])}'`);
const adresler = [...new Set([...h.match(/const KURADRES=\{.*\}/)[0].matchAll(/https:\/\/[^/']+/g)].map(m => m[0]))];
const csp = [`default-src 'none'`, `script-src ${betikler.join(' ')}`, `style-src 'unsafe-inline'`, `img-src 'self' blob: data:`, `connect-src 'self' blob: ${adresler.join(' ')}`,
  `manifest-src 'self'`, `worker-src 'self'`, `base-uri 'none'`, `form-action 'none'`].join('; ');
const degis = (a, b) => { if (h.split(a).length !== 2) throw new Error('Bir kez bulunmadı: ' + a); h = h.replace(a, () => b); };
degis('<meta name="viewport" content="width=device-width, initial-scale=1">', `<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#ffffff">
<meta name="apple-mobile-web-app-title" content="Muhasebecim">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="format-detection" content="telephone=no">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="simge-180.png">`);
fs.mkdirSync(cikti, {recursive: true});
const bildirge = JSON.stringify({name: 'Muhasebecim', short_name: 'Muhasebecim', lang: 'tr', id: './', start_url: './', scope: './', display: 'standalone', background_color: '#e9eeeb', theme_color: '#17352c',
  icons: [192, 512].map(b => ({src: `simge-${b}.png`, sizes: `${b}x${b}`, type: 'image/png', purpose: 'any maskable'}))}, null, 1);
const simgeler = [180, 192, 512].map(b => `simge-${b}.png`);
for (const s of simgeler) fs.copyFileSync(yol('./' + s), cikti + s);
const surum = ozet([h, bildirge, ...simgeler.map(s => ozet(fs.readFileSync(cikti + s)))].join('|'), 'hex').slice(0, 12);
const sw = `// Uygulamayı telefonda saklar, internet yokken de açılır. Kayıtlara dokunmaz.
const SURUM='muhasebecim-${surum}',DOSYALAR=['./','manifest.webmanifest',${simgeler.map(s => `'${s}'`).join()}];
addEventListener('install',e=>e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYALAR.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('muhasebecim-')&&k!==SURUM).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(caches.open(SURUM).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(y=>y||fetch(e.request)));
});
`;
fs.writeFileSync(cikti + 'index.html', h); fs.writeFileSync(cikti + 'manifest.webmanifest', bildirge); fs.writeFileSync(cikti + 'sw.js', sw);
fs.writeFileSync(cikti + 'robots.txt', 'User-agent: *\nDisallow: /\n'); fs.writeFileSync(cikti + '.nojekyll', '');
console.log('yayin hazır, sürüm ' + surum + ', ' + h.length + ' karakter, ' + betikler.length + ' betik');
