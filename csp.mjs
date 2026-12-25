// node csp.mjs : Muhasebecim.html içindeki güvenlik politikasını yazar. Betik değişince yeniden çalıştırılır, test eskimiş politikayı yakalar.
// Politika yalnız dosyanın kendi betiklerine ve iki kur adresine izin verir. Sayfaya sızan yabancı kod çalışmaz, başka adrese veri gidemez.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
export const ETIKET = /<meta http-equiv="Content-Security-Policy" content="[^"]*">/;
export function politika(html, {kendi = false} = {}) {
  const h = html.replace(/\r\n/g, '\n'), self = kendi ? `'self' ` : '';
  const betikler = [...h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  const adresler = [...new Set([...h.match(/const KURADRES=\{.*\}/)[0].matchAll(/https:\/\/[^/']+/g)].map(m => m[0]))];
  const p = [`default-src 'none'`, `script-src ${betikler.join(' ')}`, `style-src 'unsafe-inline'`, `img-src ${self}blob: data:`, `connect-src ${self}blob: ${adresler.join(' ')}`];
  if (kendi) p.push(`manifest-src 'self'`, `worker-src 'self'`);
  return [...p, `base-uri 'none'`, `form-action 'none'`].join('; ');
}
export const etiket = p => `<meta http-equiv="Content-Security-Policy" content="${p}">`;
if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  const y = fileURLToPath(new URL('./Muhasebecim.html', import.meta.url)), h = fs.readFileSync(y, 'utf8');
  if (h.split(ETIKET).length !== 2) throw new Error('Politika etiketi bir kez bulunmalı.');
  const yeni = h.replace(ETIKET, () => etiket(politika(h)));
  if (yeni !== h) fs.writeFileSync(y, yeni);
  console.log(yeni === h ? 'politika güncel' : 'politika yazıldı');
}
