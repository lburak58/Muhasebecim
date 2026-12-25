// Çalıştırma: node --test test/cekirdek.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(process.env.DOSYA || new URL('../Muhasebecim.html', import.meta.url), 'utf8');
const kod = /<script id="cekirdek">([\s\S]*?)<\/script>/.exec(html)[1];
const adlar = 'maasAra maasAyda maasIsle maasMi maasAylari zarfla kilitYap zarfOku zarfAc ibanSade ibanGecerli ibanYaz personelAd personelGrupla tekAdlar bolumAdlari farklar IZLER tutarOku tutarYaz tutarKisa tarihGecerli kalanGun kalanMetni gunEkle haftaSonu suz toplamla ortalamaVade ayGrupla donemMetni birlestir coz paketle imza excelYap excelFirma firmaAnahtar firmaDokum firmaListesi taraf odenen elleOdenen kalanTutar ayToplamlari kismiMi odemeDenkle odemeCikar durumAdi bosVeri kurOku kurYaz tl tlTutar tlKalan kurFarki dovizKalan vadeFarki degisim nakitAkisi takvimYap excelNakit kilitYap kilitCoz zarfla zarfOku zarfAc sayiOku miktarOku miktarYaz fiyatOku fiyatYaz yuzdeOku kalemHesap faturaHesap cariHesapla cariEkstre bakiyeYaz cariToplam nakitEk stokHesapla urunBul sonFiyat farklar excelCariler excelEkstre excelStok guncelKurlar cariDeger cariKurFarki kasaHesapla kasaTl eldekiPara ayEkle duzenliTarihler duzenliBekleyen kdvOzet karZarar yaslandir satisOzet yaziyla sonrakiNo belgeDurumu tcmbOku ecbOku kurSec kurBirlestir excelGenel xmlOku xMetin zipOku xlsxOku csvOku metinCoz tarihBul tutarBul baslikBul EKSTRE_ALAN ekstreSatirlari ekstreOner faturaXml faturaTuru AKTAR aktarSatiri tarihYaz';
const C = vm.runInNewContext(kod + `;({${adlar.split(' ').join(',')}})`, { TextEncoder, TextDecoder, URL, crypto, btoa, atob, Blob, DecompressionStream });
const duz = x => JSON.parse(JSON.stringify(x));

const kayit = (o = {}) => ({ id: 'a', tur: 'alinan-cek', verilme: '2026-12-01', vade: '2027-01-15', no: '100', banka: 'Türkiye İş Bankası', verilen: '', alinan: '', sahibi: 'Işık İnşaat', tutar: 100000, doviz: 'TL', kur: 0, durum: 'portfoy', durumTarih: '', ciroTarih: '', hesap: null, ciroHesap: null, kasa: '', aciklama: '', odemeler: [], onceki: null, foto: [], iz: [], silindi: false, g: 1, ...o });
const odeme = (tutar, tarih = '2026-12-10', o = {}) => ({ id: 'o' + tutar + tarih, tarih, tutar, kur: 0, kasa: '', aciklama: '', oto: false, ...o });
const ayar = (firma = '', g = 0) => ({ firma, adres: '', telefon: '', vergiDairesi: '', vergiNo: '', iban: '', eldeki: 0, kurlar: {}, kurOto: true, kurTur: 'alis', g, sifre: { acik: false, g: 0 } });
const f = (o = {}) => ({ aylar: [], olcut: 'vade', turler: [], durum: '', kalan: '', ara: '', ...o });
const kume = (o = {}) => ({ kayitlar: [], notlar: [], cariler: [], hareketler: [], urunler: [], stoklar: [], kasalar: [], islemler: [], duzenliler: [], belgeler: [], depolar: [], personeller: [], ...o });
const B = '2026-12-24';

test('tutar okuma ve yazma', () => {
  for (const [s, b] of [['12.500,50', 1250050], ['12500,5', 1250050], ['12.500', 1250000], ['12500', 1250000], ['12500.50', 1250050], ['1.250.000', 125000000], ['1,250.75', 125075], ['0,29', 29], ['1.250 TL', 125000], ['₺ 80', 8000]])
    assert.equal(C.tutarOku(s), b, s);
  for (const s of ['', 'abc', '-5', '12.50.0', '1,234,5', '12,505', '1.2.3']) assert.equal(C.tutarOku(s), null, s);
  assert.equal(C.tutarYaz(125000005), '1.250.000,05');
  assert.equal(C.tutarYaz(-1050), '-10,50');
  assert.equal(C.tutarYaz(0), '0,00');
});

test('vadeye kalan süre', () => {
  assert.equal(C.kalanGun('2027-01-15', B), 22);
  assert.equal(C.kalanMetni(kayit(), B), '22 gün');
  assert.equal(C.kalanMetni(kayit({ vade: B }), B), 'Bugün');
  assert.equal(C.kalanMetni(kayit({ vade: '2026-12-20' }), B), '4 gün geçti');
  assert.equal(C.kalanMetni(kayit({ durum: 'tahsil' }), B), '');
  assert.equal(C.gunEkle('2026-12-24', 90), '2027-03-24');
  assert.equal(C.gunEkle('2028-02-28', 1), '2028-02-29');
  assert.equal(C.haftaSonu('2027-01-16'), 'Cumartesi');
  assert.equal(C.tarihGecerli('2027-02-30'), false);
});

test('ay, tür, durum, kalan ve arama filtreleri', () => {
  const l = [kayit(), kayit({ id: 'b', tur: 'verilen-senet', vade: '2027-02-10', durum: 'bekliyor', verilen: 'Çınar Demir' }), kayit({ id: 'c', vade: '2026-12-20' }), kayit({ id: 'd', durum: 'tahsil' }), kayit({ id: 'e', silindi: true })];
  const s = o => C.suz(l, f(o), B).map(k => k.id).join('');
  assert.equal(s(), 'abcd');
  assert.equal(s({ aylar: ['2027-01'] }), 'ad');
  assert.equal(s({ aylar: ['2027-01', '2027-02'] }), 'abd');
  assert.equal(s({ aylar: ['2026-12'], olcut: 'verilme' }), 'abcd');
  assert.equal(s({ turler: ['verilen-senet'] }), 'b');
  assert.equal(s({ durum: 'acik' }), 'abc');
  assert.equal(s({ kalan: 'gecen' }), 'c');
  assert.equal(s({ kalan: '30' }), 'a');
  assert.equal(s({ ara: 'cinar' }), 'b');
  assert.equal(s({ ara: 'isik is bankasi' }), 'abcd');
  assert.equal(s({ ara: 'IŞIK' }), 'abcd');
});

test('toplam ve ortalama vade', () => {
  // Ankara Üniversitesi ders notundaki tutarlar: 15, 20 ve 18 gün -> 17,95, yani 18 gün
  const l = [[2500000, 15], [3500000, 20], [3200000, 18]].map(([tutar, n], i) => kayit({ id: 'k' + i, tutar, vade: C.gunEkle(B, n) }));
  assert.equal(C.ortalamaVade(l), C.gunEkle(B, 18));
  const t = duz(C.toplamla([...l, kayit({ id: 'v', tur: 'verilen-cek', durum: 'odendi', tutar: 10 })]));
  assert.equal(t.alinan.tutar, 9200000);
  assert.equal(t.verilen.tutar, 10);
  assert.equal(t.verilen.acikTutar, 0);
});

test('dönem metni', () => {
  assert.equal(C.donemMetni([]), 'Tüm aylar');
  assert.equal(C.donemMetni(['2027-02', '2027-01']), 'Ocak 2027, Şubat 2027');
  assert.equal(C.donemMetni(['2027-01', '2027-02', '2027-03']), 'Ocak - Mart 2027');
  assert.equal(C.donemMetni(['2026-12', '2027-01', '2027-02']), 'Aralık 2026 - Şubat 2027');
  assert.equal(C.donemMetni(Array.from({ length: 12 }, (_, i) => '2027-' + String(i + 1).padStart(2, '0'))), '2027 yılı');
});

test('birleştirme son değişeni tutar, silineni diriltmez', () => {
  const a = { ayar: { firma: 'X', g: 5 }, kayitlar: [kayit({ g: 1 }), kayit({ id: 'b', g: 1 })] };
  const b = { ayar: { firma: 'Y', g: 2 }, kayitlar: [kayit({ g: 9, silindi: true }), kayit({ id: 'c', g: 1 })] };
  const v = C.birlestir(a, b);
  assert.equal(v.ayar.firma, 'X');
  assert.equal(v.kayitlar.length, 3);
  assert.equal(v.kayitlar.find(k => k.id === 'a').silindi, true);
  assert.equal(C.imza(v), C.imza(C.birlestir(b, a)));
});

test('dosya okuma: gidiş dönüş ve bozuk veri', () => {
  const v = { ayar: ayar('Ş & <b>', 1), ...kume({ kayitlar: [kayit()] }) };
  assert.deepEqual(duz(C.coz(C.paketle(v))), v);
  assert.throws(() => C.coz('{'), /bozuk/);
  assert.throws(() => C.coz('{"kayitlar":[]}'), /verisi değil/);
  for (const o of [{ tur: 'x' }, { tur: 'constructor' }, { vade: '2027-13-01' }, { tutar: 1.5 }, { durum: 'odendi' }, { g: 'x' }])
    assert.throws(() => C.coz(C.paketle({ ...v, kayitlar: [kayit(o)] })), /1\. kayıt bozuk/, JSON.stringify(o));
});

test('protestolu yalnız senette', () => {
  assert.equal(C.durumAdi(kayit({ durum: 'karsiliksiz' })), 'Karşılıksız');
  assert.equal(C.durumAdi(kayit({ tur: 'alinan-senet', durum: 'karsiliksiz' })), 'Protestolu');
});

test('Excel dosyası üretimi', () => {
  const l = [kayit({ sahibi: 'A & B <Ltd>', tutar: 1250050 }), kayit({ id: 'b', tur: 'verilen-cek', durum: 'bekliyor', verilen: 'Çınar', vade: '2027-02-10' })];
  const x = C.excelYap(l, { firma: 'Örnek', donem: 'Tüm aylar', olcut: 'vade', olcutMetni: 'vade tarihine göre', suzMetni: '', bugun: B });
  const m = Buffer.from(x).toString('utf8');
  assert.equal(m.slice(0, 2), 'PK');
  assert.ok(m.includes('A &amp; B &lt;Ltd&gt;') && m.includes('<v>12500.5</v>'));
  if (process.env.XLSX_YAZ) fs.writeFileSync(process.env.XLSX_YAZ, x);
});

test('firma adının farklı yazımları tek firma sayılır', () => {
  for (const s of ['Işık İnşaat A.Ş.', 'IŞIK İNŞAAT AŞ', ' ışık  inşaat a.ş '])
    assert.equal(C.firmaAnahtar(s), 'isik insaat as', s);
  assert.notEqual(C.firmaAnahtar('Işık İnşaat'), C.firmaAnahtar('Işık Yapı'));
});

test('firma dökümü: alınan, verilen, açık ve ciro', () => {
  const l = [
    kayit({ id: '1', sahibi: 'Demir Ltd.', tutar: 100 }),
    kayit({ id: '2', sahibi: 'DEMİR LTD', tutar: 50, durum: 'tahsil' }),
    kayit({ id: '3', sahibi: 'Başka', alinan: 'Demir Ltd', tutar: 7, durum: 'karsiliksiz' }),
    kayit({ id: '4', sahibi: 'Demir Ltd', alinan: 'Başka', tutar: 1000 }),
    kayit({ id: '5', sahibi: 'Başka', verilen: 'Demir Ltd', tutar: 30, durum: 'ciro' }),
    kayit({ id: '6', sahibi: 'Başka', verilen: 'Demir Ltd', tutar: 9000, durum: 'portfoy' }),
    kayit({ id: '7', tur: 'verilen-senet', sahibi: 'Biz', verilen: 'Demir Ltd', tutar: 400, durum: 'bekliyor' }),
    kayit({ id: '8', tur: 'verilen-cek', sahibi: 'Biz', verilen: 'Demir Ltd', tutar: 5, durum: 'iade' }),
    kayit({ id: '9', sahibi: 'Demir Ltd', tutar: 77, silindi: true })
  ];
  const d = C.firmaDokum(l, C.firmaAnahtar('Demir Ltd'));
  const no = x => x.map(k => k.id).join('');
  assert.equal(no(d.alinan), '123');
  assert.equal(no(d.verilen), '578');
  assert.equal(no(d.yazdigi), '4');
  assert.deepEqual(duz(d.ta), { adet: 3, tutar: 157, acik: 100, kapanan: 50, sorun: 7, iade: 0 });
  assert.deepEqual(duz(d.tv), { adet: 3, tutar: 435, acik: 400, kapanan: 30, sorun: 0, iade: 5 });
  for (const t of [d.ta, d.tv]) assert.equal(t.acik + t.kapanan + t.sorun + t.iade, t.tutar);

  // liste ile döküm aynı sayıları vermeli, kendi şirketimiz firma sayılmamalı
  const f2 = C.firmaListesi(l);
  assert.deepEqual(duz(f2.map(x => x.anahtar)).sort(), ['baska', 'demir ltd']);
  for (const x of f2) {
    const y = C.firmaDokum(l, x.anahtar);
    assert.deepEqual(duz([x.ta, x.tv, x.adet]), duz([y.ta, y.tv, y.alinan.length + y.verilen.length + y.yazdigi.length]));
  }
  assert.equal(f2.find(x => x.anahtar === 'demir ltd').ad, 'Demir Ltd');
  if (process.env.XLSX_FIRMA) fs.writeFileSync(process.env.XLSX_FIRMA, C.excelFirma('Demir Ltd & <X>', d, { firma: 'Biz', donem: 'Tüm aylar', bugun: B }));
});

test('kısmi tahsilat: kalan, açık toplam ve filtre', () => {
  const k = kayit({ tutar: 1000, odemeler: [odeme(400)] });
  assert.equal(C.kalanTutar(k), 600);
  assert.equal(C.kismiMi(k), true);
  assert.equal(C.toplamla([k]).alinan.tutar, 1000);
  assert.equal(C.toplamla([k]).alinan.acikTutar, 600);
  assert.deepEqual(duz(C.taraf([k])), { adet: 1, tutar: 1000, acik: 600, kapanan: 400, sorun: 0, iade: 0 });
  assert.deepEqual(duz(C.taraf([{ ...k, durum: 'karsiliksiz' }])), { adet: 1, tutar: 1000, acik: 0, kapanan: 400, sorun: 600, iade: 0 });
  assert.equal(C.kalanTutar({ ...k, durum: 'tahsil' }), 0);
  assert.equal(C.suz([k, kayit({ id: 'b' })], f({ durum: 'kismi' }), B).map(x => x.id).join(''), 'a');
});

test('tutar tamamlanınca kayıt kapanır, ödeme silinince önceki durumuna döner', () => {
  const once = kayit({ tutar: 1000, durum: 'karsiliksiz', durumTarih: '2026-12-05', odemeler: [odeme(400)] });
  const son = C.odemeDenkle({ ...once, odemeler: [odeme(600, '2026-12-20'), odeme(400)] }, once, B);
  assert.equal(son.durum, 'tahsil');
  assert.equal(son.durumTarih, '2026-12-20');
  assert.deepEqual(duz(son.odemeler.map(o => o.tutar)), [400, 600]);
  const geri = C.odemeDenkle(C.odemeCikar(son, son.odemeler[1].id), son, B);
  assert.equal(geri.durum, 'karsiliksiz');
  assert.equal(geri.durumTarih, '2026-12-05');
  assert.equal(C.kalanTutar(geri), 600);
  assert.equal(geri.onceki, null);
  const v = kayit({ tur: 'verilen-senet', durum: 'bekliyor', tutar: 50, odemeler: [odeme(50)] });
  assert.equal(C.odemeDenkle(v, v, B).durum, 'odendi');
});

test('durumdan kapatınca kalan otomatik yazılır, yeniden açınca silinir', () => {
  const once = kayit({ tutar: 1000, odemeler: [odeme(400)] });
  const kapali = C.odemeDenkle({ ...once, durum: 'tahsil', durumTarih: B }, once, B);
  assert.deepEqual(duz(kapali.odemeler.map(o => [o.tutar, o.oto, o.tarih])), [[400, false, '2026-12-10'], [600, true, B]]);
  assert.deepEqual(duz(C.odemeDenkle(kapali, kapali, B)), duz(kapali)); // yinelenince değişmez
  const acik = C.odemeDenkle({ ...kapali, durum: 'portfoy', durumTarih: '' }, kapali, B);
  assert.deepEqual(duz(acik.odemeler.map(o => o.tutar)), [400]);
  // tutar büyütülürse otomatik satır yeni kalana göre yenilenir
  assert.equal(C.odenen(C.odemeDenkle({ ...kapali, tutar: 1500 }, kapali, B)), 1500);
  // hiç kısmi ödeme yoksa otomatik satır eklenmez
  assert.equal(C.odemeDenkle(kayit({ durum: 'tahsil', durumTarih: B }), kayit(), B).odemeler.length, 0);
});

test('ilk sürümün verisi açılır, ödemeler dosyada korunur, daha yeni veri reddedilir', () => {
  const { odemeler, onceki, doviz, kur, foto, iz, ciroTarih, hesap, ciroHesap, ...eski } = kayit();
  const v1 = JSON.stringify({ uygulama: 'cek-senet-takip', surum: 1, ayar: { firma: 'X', g: 1 }, kayitlar: [eski] });
  assert.deepEqual(duz(C.coz(v1).kayitlar[0]), kayit());
  const v = { ayar: ayar(), ...kume({ kayitlar: [kayit({ odemeler: [odeme(400, '2026-12-10', { aciklama: 'havale' })], onceki: { durum: 'banka', tarih: '' } })] }) };
  assert.deepEqual(duz(C.coz(C.paketle(v))), v);
  assert.equal(JSON.parse(C.paketle(v)).uygulama === 'cek-senet-takip', false); // ilk sürüm bu dosyayı açmamalı
  assert.throws(() => C.coz(JSON.stringify({ uygulama: 'cek-senet-takip-10', surum: 10, kayitlar: [] })), /daha yeni/);
  for (const o of [[odeme(-5)], [odeme(100001)], [odeme(1, '2026-13-01')], 'x', [null]])
    assert.throws(() => C.coz(C.paketle({ ...v, kayitlar: [kayit({ odemeler: o })] })), /1\. kayıt bozuk/, JSON.stringify(o));
});

test('Excel: kalan sütunu ve tahsilat sayfası', () => {
  const l = [kayit({ tutar: 100000, odemeler: [odeme(40000, '2026-12-10', { aciklama: 'nakit' })] }), kayit({ id: 'b', tur: 'verilen-cek', durum: 'bekliyor', verilen: 'Çınar', tutar: 5000, odemeler: [odeme(1500, '2026-12-08')] })];
  const b = { firma: 'Örnek', donem: 'Tüm aylar', olcut: 'vade', olcutMetni: 'vade tarihine göre', suzMetni: '', bugun: B };
  const x = C.excelYap(l, b);
  assert.ok(Buffer.from(x).toString('utf8').includes('Tahsilat ve Ödemeler'));
  assert.ok(!Buffer.from(C.excelYap([kayit()], b)).toString('utf8').includes('Tahsilat ve Ödemeler'));
  if (process.env.XLSX_KISMI) fs.writeFileSync(process.env.XLSX_KISMI, x);
});

test('ay şeridi: tam tutar ve kalan', () => {
  const l = [
    kayit({ id: '1', tutar: 1000, odemeler: [odeme(400)] }),
    kayit({ id: '2', tutar: 500, durum: 'tahsil' }),
    kayit({ id: '3', tutar: 200, durum: 'karsiliksiz', odemeler: [odeme(50)] }),
    kayit({ id: '4', tutar: 90, durum: 'ciro' }),
    kayit({ id: '5', tur: 'verilen-cek', durum: 'bekliyor', tutar: 70, vade: '2027-02-01' })
  ];
  assert.deepEqual(duz(C.ayToplamlari(l, 'vade')), {
    '2027-01': { alinan: { tutar: 1790, kalan: 750 }, verilen: { tutar: 0, kalan: 0 } },
    '2027-02': { alinan: { tutar: 0, kalan: 0 }, verilen: { tutar: 70, kalan: 70 } }
  });
  assert.deepEqual(Object.keys(C.ayToplamlari(l, 'verilme')), ['2026-12']);
});

const usd = (o = {}) => kayit({ id: 'u', tutar: 100000, doviz: 'USD', kur: 432500, ...o }); // 1.000,00 USD, kur 43,25

test('döviz: kur okuma, TL karşılığı, kur farkı', () => {
  for (const [s, b] of [['43,25', 432500], ['43.2515', 432515], ['43', 430000], ['0,05', 500], ['5 %', 50000]]) assert.equal(C.kurOku(s), b, s);
  for (const s of ['', '0', '-1', 'abc', '43,25155', '1.234,5']) assert.equal(C.kurOku(s), null, s);
  assert.deepEqual([432500, 432515, 430000, 500, 432510].map(C.kurYaz), ['43,25', '43,2515', '43,00', '0,05', '43,251']);
  const k = usd({ odemeler: [odeme(40000, '2026-12-10', { kur: 440000 })] });
  assert.equal(C.tlTutar(k), 4325000);
  assert.equal(C.tlKalan(k), 2595000); // 600 USD
  assert.equal(C.kurFarki(k, k.odemeler[0]), 30000); // 400 x 0,75
  assert.equal(C.kurFarki(usd({ tur: 'verilen-cek', durum: 'bekliyor' }), odeme(40000, '2026-12-10', { kur: 440000 })), -30000);
  assert.equal(C.kurFarki(k, odeme(100)), 0);
  assert.equal(C.dovizKalan([k, usd({ id: 'v' }), kayit()]), '1.600,00 USD');
  const t = duz(C.toplamla([k, kayit({ tutar: 500 })]));
  assert.deepEqual([t.alinan.tutar, t.alinan.kalan, t.alinan.acikTutar], [4325500, 2595500, 2595500]);
  assert.deepEqual(duz(C.taraf([k])), { adet: 1, tutar: 4325000, acik: 2595000, kapanan: 1730000, sorun: 0, iade: 0 });
  assert.deepEqual(duz(C.ayToplamlari([k], 'vade'))['2027-01'].alinan, { tutar: 4325000, kalan: 2595000 });
  // tamamı ödenince döviz tutarıyla kapanır
  assert.equal(C.odemeDenkle(usd({ odemeler: [odeme(100000, B, { kur: 450000 })] }), k, B).durum, 'tahsil');
  const v = { ayar: ayar(), ...kume({ kayitlar: [k] }) };
  assert.deepEqual(duz(C.coz(C.paketle(v))), v);
  for (const o of [{ kur: 0 }, { doviz: 'XYZ' }, { kur: 1.5 }]) assert.throws(() => C.coz(C.paketle({ ...v, kayitlar: [usd(o)] })), /1\. kayıt bozuk/, JSON.stringify(o));
});

test('vade farkı', () => {
  // 100.000 TL, aylık %3, 45 gün: 4.500; vergi %5: 225
  assert.deepEqual(duz(C.vadeFarki(10000000, 45, C.kurOku('3'), C.kurOku('5'))), { fark: 450000, vergi: 22500, toplam: 10472500 });
  assert.deepEqual(duz(C.vadeFarki(10000000, -30, C.kurOku('2,5'), 0)), { fark: -250000, vergi: 0, toplam: 9750000 });
  assert.deepEqual(duz(C.vadeFarki(10000000, 0, C.kurOku('3'), 0)), { fark: 0, vergi: 0, toplam: 10000000 });
});

test('avukattaki çek: açık sayılmaz, kalanı sorunlu sütununda durur', () => {
  const k = kayit({ durum: 'avukat', durumTarih: B, tutar: 1000, odemeler: [odeme(300)] });
  assert.equal(C.durumAdi(k), 'Avukatta');
  assert.equal(C.toplamla([k]).alinan.acikTutar, 0);
  assert.equal(C.taraf([k]).sorun, 700);
  assert.equal(C.odemeDenkle({ ...k, odemeler: [odeme(1000)] }, k, B).durum, 'tahsil');
});

test('nakit akışı: beklenen, vadesi geçen, gerçekleşen', () => {
  const l = [
    kayit({ id: '1', tutar: 1000, vade: '2026-12-20', odemeler: [odeme(400, '2026-11-30')] }), // geçmiş, 600 kaldı
    kayit({ id: '2', tutar: 5000, vade: '2027-02-10' }),
    kayit({ id: '3', tur: 'verilen-cek', durum: 'bekliyor', tutar: 7000, vade: '2027-02-11' }),
    kayit({ id: '4', tutar: 300, durum: 'tahsil', durumTarih: '2026-12-01' }),
    kayit({ id: '5', tur: 'verilen-senet', durum: 'odendi', durumTarih: '2026-12-05', tutar: 900, odemeler: [odeme(200, '2026-11-01'), odeme(700, '2026-12-05', { oto: true })] }),
    kayit({ id: '6', tutar: 50, durum: 'karsiliksiz' }), kayit({ id: '7', tutar: 80, durum: 'ciro' }), kayit({ id: '8', silindi: true })
  ];
  const n = duz(C.nakitAkisi(l, B, 2000));
  assert.deepEqual(n.gecen, { giris: 600, cikis: 0, adet: 1, bakiye: 2600 });
  assert.deepEqual(n.aylar.map(x => [x.ay, x.giris, x.cikis, x.bakiye]), [['2026-12', 0, 0, 2600], ['2027-01', 0, 0, 2600], ['2027-02', 5000, 7000, 600]]);
  assert.deepEqual(n.gerceklesen, [{ ay: '2026-12', giris: 300, cikis: 700, adet: 2 }, { ay: '2026-11', giris: 400, cikis: 200, adet: 2 }]);
  assert.deepEqual(n.disi, { giris: 50, cikis: 0, adet: 1 });
  // yanlış girilmiş çok uzak vade tabloyu boş aylarla doldurmaz, bakiyeye yine girer
  const u = duz(C.nakitAkisi([kayit({ tutar: 10, vade: '2098-05-01' })], B)).aylar;
  assert.equal(u.length, 25);
  assert.deepEqual([u.at(-1).ay, u.at(-1).bakiye], ['2098-05', 10]);
  if (process.env.XLSX_NAKIT) fs.writeFileSync(process.env.XLSX_NAKIT, C.excelNakit(C.nakitAkisi(l, B, 2000), { firma: 'Örnek', bugun: B }));
});

test('takvim dosyası', () => {
  const l = [kayit({ aciklama: 'ilk satır\nikinci; virgül, ters\\', g: 1798000000000, sahibi: 'Işık İnşaat Taahhüt Sanayi ve Ticaret Limited Şirketi, Ankara' }), kayit({ id: 'b', vade: '2026-12-20' }), kayit({ id: 'c', durum: 'tahsil' }), kayit({ id: 'd', vade: B })];
  const t = C.takvimYap(l, B);
  assert.equal(t.adet, 2);
  const s = t.metin.split('\r\n');
  assert.ok(s.every(x => Buffer.byteLength(x) <= 75) && !/[^\r]\n/.test(t.metin));
  const acik = t.metin.replace(/\r\n /g, '');
  assert.match(acik, /DTSTART;VALUE=DATE:20270115\r\nDTEND;VALUE=DATE:20270116/);
  assert.match(acik, /SUMMARY:Tahsil edilecek: 1\.000\\,00 TL\\, Işık İnşaat/);
  assert.match(acik, /ilk satır\\nikinci\\; virgül\\, ters\\\\/);
  assert.match(acik, /UID:a@cek-senet-takip\r\nDTSTAMP:\d{8}T\d{6}Z\r\nSEQUENCE:\d+/);
});

test('değişiklik geçmişi: farklar yazılır, iki kopyanın geçmişi birleşir', () => {
  const a = kayit({ tutar: 1000 });
  assert.deepEqual(duz(C.degisim(null, a)), ['Kayıt girildi']);
  assert.deepEqual(duz(C.degisim(a, a)), []);
  assert.deepEqual(duz(C.degisim(a, { ...a, tutar: 2000, banka: '', durum: 'banka' })), ['Banka: Türkiye İş Bankası → boş', 'Tutar: 10,00 TL → 20,00 TL', 'Durum: Portföyde → Bankada tahsilde']);
  assert.deepEqual(duz(C.degisim(a, { ...a, odemeler: [odeme(500)] })), ['Tahsilat eklendi: 5,00 TL, 10.12.2026']);
  assert.deepEqual(duz(C.degisim(a, { ...a, silindi: true })), ['Kayıt silindi']);
  const iz = (z, ne) => ({ z, kim: 'A', ne }), x = kayit({ g: 5, iz: [iz(1, 'ilk'), iz(5, 'x')] }), y = kayit({ g: 7, no: '9', iz: [iz(1, 'ilk'), iz(7, 'y')] }), V = k => ({ ayar: ayar(), kayitlar: [k], notlar: [] });
  for (const [p, r] of [[x, y], [y, x]]) {
    const b = duz(C.birlestir(V(p), V(r))).kayitlar[0];
    assert.equal(b.no, '9'); assert.deepEqual(b.iz.map(i => i.ne), ['ilk', 'x', 'y']);
  }
  assert.notEqual(C.imza(V(y)), C.imza(C.birlestir(V(x), V(y))));
});

test('notlar ve parola ayarı birleşir', () => {
  const n = (o = {}) => ({ id: 'n', tarih: B, metin: 'Bankayı ara', bitti: false, silindi: false, g: 1, ...o });
  const a = { ayar: { ...ayar('A', 9), sifre: { acik: false, g: 1 } }, kayitlar: [], notlar: [n()] }, b = { ayar: { ...ayar('B', 3), sifre: { acik: true, g: 4 } }, kayitlar: [], notlar: [n({ bitti: true, g: 2 }), n({ id: 'm' })] };
  const c = duz(C.birlestir(a, b));
  assert.equal(c.ayar.firma, 'A'); assert.deepEqual(c.ayar.sifre, { acik: true, g: 4 });
  assert.deepEqual(c.notlar.map(x => [x.id, x.bitti]), [['n', true], ['m', false]]);
  assert.deepEqual(duz(C.coz(C.paketle(c))), c);
  assert.throws(() => C.coz(C.paketle({ ...c, notlar: [n({ tarih: 'x' })] })), /1\. not bozuk/);
});

test('parola: doğru parola açar, yanlış açmaz, parola değişince eski anahtar geçer', async () => {
  const metin = C.paketle({ ayar: ayar('Şirket'), kayitlar: [kayit()], notlar: [] });
  const k = await C.kilitYap('gizli parola ğ', 5), z = await C.zarfla(metin, k);
  assert.ok(!z.includes('Şirket') && !z.includes('Işık'));
  assert.throws(() => C.coz(z), /parolalı/);
  assert.equal(C.zarfOku(metin), null);
  const zarf = C.zarfOku(z);
  assert.equal(await C.kilitCoz(zarf, 'gizli parola g'), null);
  const a = await C.kilitCoz(zarf, 'gizli parola ğ');
  assert.equal(await C.zarfAc(zarf, a), metin);
  const yeni = await C.kilitYap('ikinci parola', 6, k.anahtar), z2 = C.zarfOku(await C.zarfla(metin, yeni));
  assert.equal(await C.zarfAc(z2, a), metin); // açık oturum yeniden parola sormaz
  assert.equal(await C.kilitCoz(z2, 'gizli parola ğ'), null);
  assert.equal(await C.zarfAc(z2, await C.kilitYap('başka', 1)), null);
  const bozuk = { ...zarf, veri: zarf.veri.slice(0, -8) + 'AAAAAAA=' };
  assert.equal(await C.zarfAc(bozuk, a), null);
});

test('Excel: aylık özette kalan, dövizli listede ek sütunlar', () => {
  const b = { firma: 'Örnek', donem: 'Tüm aylar', olcut: 'vade', olcutMetni: 'vade tarihine göre', suzMetni: '', bugun: B };
  const l = [usd({ odemeler: [odeme(40000, '2026-12-10', { kur: 440000, aciklama: 'havale' })] }), kayit({ id: 'b', tur: 'verilen-cek', durum: 'bekliyor', verilen: 'Çınar', sahibi: 'Biz', tutar: 5000, vade: '2027-02-01', odemeler: [odeme(1500)] })];
  const x = C.excelYap(l, b), s = Buffer.from(x).toString('utf8');
  for (const m of ['Alınan Kalan', 'Kalan Farkı', 'Döviz Tutarı', 'Kur Farkı (TL)', '$A$4:$S$6', 'A4:S6']) assert.ok(s.includes(m), m);
  const y = Buffer.from(C.excelYap([kayit()], b)).toString('utf8');
  assert.ok(!y.includes('Döviz') && y.includes('A4:O5'));
  if (process.env.XLSX_DOVIZ) fs.writeFileSync(process.env.XLSX_DOVIZ, x);
});

/* ---- Cari hesap ve stok ---- */
const har = (tur, tutar, tarih, o = {}) => ({ id: tur + tarih + tutar, tur, firma: 'Çınar Yapı', tarih, vade: '', no: '', tutar, doviz: 'TL', kur: 0, hesap: null, kf: '', kasa: '', depo: '', tevkifat: 0, es: '', kalemler: [], aciklama: '', z: 1, iz: [], silindi: false, g: 1, ...o });
const kalem = (o = {}) => ({ urun: 'u1', ad: 'Çimento', birim: 'torba', miktar: 10000, fiyat: 1000000, iskonto: 0, kdv: 2000, ...o }); // 10 torba, 100 TL, %20
const urun = (o = {}) => ({ id: 'u1', ad: 'Çimento', kod: 'C-1', birim: 'torba', kdv: 2000, fiyat: 1500000, enAz: 0, aciklama: '', iz: [], silindi: false, g: 1, ...o });
const stok = (tur, miktar, tarih, o = {}) => ({ id: tur + tarih, urun: 'u1', tur, tarih, miktar, fiyat: 0, depo: '', hedef: '', aciklama: '', z: 1, iz: [], silindi: false, g: 1, ...o });
const cari = (o, ad = 'cinar yapi') => C.cariHesapla(kume(o), B).find(x => x.anahtar === ad);
const cinar = (o = {}) => kayit({ sahibi: 'ÇINAR YAPI', ...o });

test('miktar, birim fiyat ve yüzde okuma', () => {
  for (const [s, b] of [['1.250', 1250000], ['1250,5', 1250500], ['0,125', 125], ['0.125', 125], ['1.5', 1500], ['12', 12000], ['1,500', 1500]]) assert.equal(C.miktarOku(s), b, s);
  for (const s of ['', '-1', '1,2345', 'x', '1.25,5', '1234567890']) assert.equal(C.miktarOku(s), null, s);
  assert.deepEqual([1250500, 125, 12000, -5000].map(C.miktarYaz), ['1.250,5', '0,125', '12', '-5']);
  assert.equal(C.fiyatOku('1.250.000,1234'), 12500001234);
  assert.deepEqual([12500000, 12345, 0].map(C.fiyatYaz), ['1.250,00', '1,2345', '0,00']);
  assert.deepEqual(['20', '12,5', '%8', '100', '101', 'a'].map(C.yuzdeOku), [2000, 1250, 800, 10000, null, null]);
});

test('fatura: iskonto, KDV ve toplam satır satır yuvarlanır', () => {
  assert.deepEqual(duz(C.kalemHesap(kalem({ iskonto: 1000 }))), { brut: 100000, iskonto: 10000, net: 90000, kdv: 18000, toplam: 108000 });
  const h = duz(C.faturaHesap([kalem(), kalem({ kdv: 100 }), kalem({ miktar: 333, fiyat: 99999 })])); // 0,333 x 9,9999 = 3,33
  assert.deepEqual([h.net, h.kdv, h.toplam], [200333, 21067, 221400]);
  assert.deepEqual(h.oranlar, [{ oran: 100, tutar: 1000 }, { oran: 2000, tutar: 20067 }]);
});

test('cari: fatura, tahsilat ve çek aynı firmada toplanır', () => {
  const o = { kayitlar: [cinar({ tutar: 40000, verilme: '2026-12-05' })], hareketler: [har('satis', 120000, '2026-12-01', { vade: '2026-12-20' }), har('tahsilat', 30000, '2026-12-10', { firma: 'Çınar yapı.' })] };
  const x = cari(o);
  assert.deepEqual([x.borc, x.alacak, x.bakiye, x.gecen], [120000, 70000, 50000, 50000]);
  assert.deepEqual(duz(x.satirlar.map(s => s.islem)), ['Satış faturası', 'Alınan Çek', 'Tahsilat']);
  assert.equal(C.bakiyeYaz(x.bakiye), '500,00 B'); assert.equal(C.bakiyeYaz(-1), '0,01 A'); assert.equal(C.bakiyeYaz(0), '0,00');
  assert.deepEqual(duz(C.cariToplam(C.cariHesapla(kume(o), B))), { alacagimiz: 50000, borcumuz: 0, alacakDoviz: [], borcDoviz: [] });
  assert.equal(x.belgeYok, false);
  assert.equal(cari({ kayitlar: o.kayitlar }).belgeYok, true);
});

test('cari: karşılıksız, iade ve sonradan tahsil', () => {
  const H = [har('satis', 100000, '2026-12-01')], son = o => { const x = cari({ kayitlar: [cinar(o)], hareketler: H }); return [x.bakiye, x.gecen] };
  assert.deepEqual(son({}), [0, 0]);
  assert.deepEqual(son({ durum: 'karsiliksiz', durumTarih: '2026-12-15' }), [100000, 100000]);
  assert.deepEqual(son({ durum: 'iade', durumTarih: '2026-12-15' }), [100000, 100000]);
  // 300 önce, 200 karşılıksız çıktıktan sonra tahsil: geri yazılan 700, sonra 200 düşer
  const k = cinar({ durum: 'avukat', durumTarih: '2026-12-15', odemeler: [odeme(30000, '2026-12-10'), odeme(20000, '2026-12-20')] });
  const x = cari({ kayitlar: [k], hareketler: H });
  assert.deepEqual(duz(x.satirlar.map(s => [s.tarih, s.borc, s.alacak])), [['2026-12-01', 100000, 0], ['2026-12-01', 0, 100000], ['2026-12-15', 70000, 0], ['2026-12-20', 0, 20000]].sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1]));
  assert.equal(x.bakiye, C.kalanTutar(k));
  // karşılıksız çıktıktan sonra tamamı kapandı
  const kapali = C.odemeDenkle({ ...k, odemeler: [...k.odemeler, odeme(50000, '2026-12-22')] }, k, B);
  assert.equal(kapali.durum, 'tahsil'); assert.equal(cari({ kayitlar: [kapali], hareketler: H }).bakiye, 0);
  const elden = C.odemeDenkle(cinar({ durum: 'tahsil', durumTarih: '2026-12-23' }), cinar({ durum: 'karsiliksiz', durumTarih: '2026-12-15' }), B), y = cari({ kayitlar: [elden], hareketler: H });
  assert.deepEqual([y.bakiye, y.satirlar.length], [0, 4]);
  // dövizde parçalar kuruş farkı bırakmaz
  const usd2 = cinar({ tutar: 10001, doviz: 'USD', kur: 433333, durum: 'karsiliksiz', durumTarih: '2026-12-15', odemeler: [odeme(3333, '2026-12-16', { kur: 440000 }), odeme(3334, '2026-12-17', { kur: 440000 })] });
  assert.equal(cari({ kayitlar: [usd2] }).bakiye, C.kalanTutar(usd2) - usd2.tutar);
  assert.equal(cari({ kayitlar: [{ ...usd2, hesap: { doviz: 'TL', tutar: C.tlTutar(usd2), kur: 0 } }] }).bakiye, C.tlKalan(usd2) - C.tlTutar(usd2));
});

test('cari: ciro edilen çek iki firmayı da etkiler, ciro günü durum değişince kaybolmaz', () => {
  const p = cinar(), c = C.odemeDenkle({ ...p, durum: 'ciro', durumTarih: '2026-12-12', verilen: 'Demir AŞ' }, p, B);
  assert.equal(c.ciroTarih, '2026-12-12');
  let l = { kayitlar: [c] };
  assert.equal(cari(l).bakiye, -100000); assert.equal(cari(l, 'demir as').bakiye, 100000);
  const { ciroTarih, ...formdan } = c, b = C.odemeDenkle({ ...formdan, durum: 'karsiliksiz', durumTarih: '2026-12-20' }, c, B);
  assert.equal(b.ciroTarih, '2026-12-12');
  l = { kayitlar: [b] };
  assert.equal(cari(l).bakiye, 0); assert.equal(cari(l, 'demir as').bakiye, 0);
  assert.deepEqual(duz(cari(l, 'demir as').satirlar.map(s => s.tarih)), ['2026-12-12', '2026-12-20']);
});

test('cari: devir kendinden önceki hareketleri kapatır', () => {
  const o = { kayitlar: [cinar({ verilme: '2026-11-01', tutar: 99900, durum: 'karsiliksiz', durumTarih: '2026-12-22' })], hareketler: [har('satis', 500000, '2026-11-15'), har('devir-alacak', 1, '2026-10-01'), har('devir-borc', 200000, '2026-12-20'), har('satis', 10000, '2026-12-20', { z: 0, vade: '2027-01-20' })] };
  const x = cari(o);
  assert.deepEqual(duz(x.satirlar.map(s => [s.tarih, s.borc])), [['2026-12-20', 200000], ['2026-12-20', 10000], ['2026-12-22', 99900]]);
  assert.equal(x.oncesi, 2);
  assert.equal(x.bakiye, 309900); assert.equal(x.gecen, 299900);
  assert.equal(cari({ hareketler: [har('satis', 5, '2026-11-15'), har('devir-borc', 0, '2026-12-20')] }).bakiye, 0);
});

test('cari: vadesi geçen, eski belgeler önce kapanmış sayılarak bulunur', () => {
  const x = cari({ hareketler: [har('alis', 100000, '2026-11-01', { vade: '2026-12-01', no: 'A' }), har('alis', 50000, '2026-12-01', { vade: '2027-01-10', no: 'B' }), har('odeme', 70000, '2026-12-02')] });
  assert.deepEqual([x.bakiye, x.gecen], [-80000, 30000]);
  assert.deepEqual(duz(x.acik.map(a => [a.no, a.tutar])), [['A', 30000], ['B', 50000]]);
  // fazla ödeme avanstır, açık belge sayılmaz
  assert.deepEqual(duz(cari({ hareketler: [har('odeme', 70000, '2026-12-02')] }).acik), []);
});

test('ekstre: tarih aralığı ve devreden bakiye', () => {
  const x = cari({ hareketler: [har('satis', 1000, '2026-10-01'), har('tahsilat', 400, '2026-11-01'), har('satis', 300, '2026-12-01')] });
  const e = duz(C.cariEkstre(x, '2026-11-01', '2026-11-30'));
  assert.deepEqual([e.devreden, e.devredenVar, e.borc, e.alacak, e.bakiye, e.satirlar[0].bakiye], [1000, true, 0, 400, 600, 600]);
  assert.deepEqual(duz(C.cariEkstre(x, '', '').satirlar.map(s => s.bakiye)), [1000, 600, 900]);
});

test('nakit akışı: açık fatura ve elden ödemeler girer, çekle kapanan fatura iki kez sayılmaz', () => {
  const V = kume({ kayitlar: [cinar({ tutar: 60000, verilme: '2026-12-02', vade: '2027-02-01' })], hareketler: [har('satis', 100000, '2026-12-01', { vade: '2027-01-15' }), har('tahsilat', 10000, '2026-12-03'), har('alis', 5000, '2026-11-01', { firma: 'Demir', vade: '2026-12-01' })] });
  const n = duz(C.nakitAkisi(V.kayitlar, B, 0, C.nakitEk(V, B)));
  assert.deepEqual(n.aylar.map(a => [a.ay, a.giris]), [['2026-12', 0], ['2027-01', 30000], ['2027-02', 60000]]);
  assert.equal(n.gecen.cikis, 5000);
  assert.deepEqual(n.gerceklesen, [{ ay: '2026-12', giris: 10000, cikis: 0, adet: 1 }]);
  // yalnız çek girilen firmada fatura olmadığı için borç uydurulmaz
  const c = kume({ kayitlar: [cinar()] });
  assert.deepEqual(duz(C.nakitEk(c, B)), { bekleyen: [], gerceklesen: [] });
});

test('stok: alış, satış, iade, sayım ve ortalama maliyet', () => {
  const V = kume({ urunler: [urun({ enAz: 20000 })], hareketler: [har('alis', 1, '2026-12-01', { kalemler: [kalem({ miktar: 10000, fiyat: 1000000 })] }), har('alis', 2, '2026-12-05', { kalemler: [kalem({ miktar: 30000, fiyat: 2000000, iskonto: 1000 })] }), har('satis', 3, '2026-12-06', { kalemler: [kalem({ miktar: 5500, fiyat: 3000000 }), kalem({ urun: '', ad: 'Nakliye' })] }), har('satis-iade', 4, '2026-12-07', { kalemler: [kalem({ miktar: 500 })] }), har('alis', 9, '2026-12-08', { silindi: true, kalemler: [kalem({ miktar: 99000 })] })] });
  let [x] = C.stokHesapla(V);
  assert.equal(x.miktar, 35000); assert.equal(x.ort, 1600000); // (10x100 + 30x180) / 40
  assert.equal(x.deger, 560000); assert.equal(x.az, false);
  V.stoklar = [stok('sayim', 15000, '2026-12-08'), stok('cikis', 1000, '2026-12-09')];
  [x] = C.stokHesapla(V);
  assert.deepEqual([x.miktar, x.az, x.deger], [14000, true, 224000]);
  assert.deepEqual(duz(x.satirlar.at(-2)).cikis, 20000);
  // aynı gün: önce sayım girildiyse satış sayımdan düşer; sonra girildiyse sayım geçerlidir
  const g = z => C.stokHesapla(kume({ urunler: [urun()], stoklar: [stok('sayim', 100000, B, { z, fiyat: 500000 })], hareketler: [har('satis', 1, B, { z: 5, kalemler: [kalem()] })] }))[0].miktar;
  assert.deepEqual([g(1), g(9)], [90000, 100000]);
  const eksi = C.stokHesapla(kume({ urunler: [urun()], hareketler: [har('satis', 1, B, { kalemler: [kalem()] })] }))[0];
  assert.deepEqual([eksi.miktar, eksi.deger], [-10000, 0]);
});

test('ürün bulma ve son fiyat', () => {
  const U = [urun(), urun({ id: 'u2', ad: 'Demir Ø12', kod: 'D12' }), urun({ id: 'u3', ad: 'Eski', silindi: true })];
  assert.equal(C.urunBul(U, ' CIMENTO ')?.id, 'u1'); assert.equal(C.urunBul(U, 'd12')?.id, 'u2'); assert.equal(C.urunBul(U, 'eski'), null); assert.equal(C.urunBul(U, ''), null);
  const V = kume({ urunler: U, hareketler: [har('satis', 1, '2026-12-01', { kalemler: [kalem({ fiyat: 7 })] }), har('satis', 1, '2026-12-02', { kalemler: [kalem({ fiyat: 8 })] })] });
  assert.deepEqual([C.sonFiyat(V, U[0], 'satis'), C.sonFiyat(V, U[0], 'alis'), C.sonFiyat(V, U[1], 'satis')], [8, 0, 1500000]);
});

test('cari ve stok verisi: gidiş dönüş, bozuk kayıt, birleşme, geçmiş, üçüncü sürümün verisi', () => {
  const kart = { id: 'c1', ad: 'Çınar Yapı', telefon: '1', eposta: '', vergiDairesi: 'A', vergiNo: '2', adres: 'x', aciklama: '', iz: [{ z: 1, kim: 'B', ne: 'Kayıt girildi' }], silindi: false, g: 1 };
  const v = { ayar: ayar(), ...kume({ cariler: [kart], hareketler: [har('satis', 120000, B, { kalemler: [kalem()] }), har('devir-borc', 0, B)], urunler: [urun()], stoklar: [stok('sayim', 0, B)] }) };
  assert.deepEqual(duz(C.coz(C.paketle(v))), v);
  const bozuk = (k, o, m) => assert.throws(() => C.coz(C.paketle({ ...v, [k]: [{ ...v[k][0], ...o }] })), m, JSON.stringify(o));
  bozuk('cariler', { ad: ' ' }, /1\. firma kartı bozuk/);
  for (const o of [{ tur: 'toString' }, { tarih: '' }, { tutar: 0 }, { firma: '' }, { kalemler: [kalem({ miktar: 0 })] }, { kalemler: [kalem({ kdv: 10001 })] }, { kalemler: 'x' }]) bozuk('hareketler', o, /1\. cari hareket bozuk/);
  bozuk('urunler', { ad: '' }, /1\. ürün bozuk/); bozuk('stoklar', { miktar: -1 }, /1\. stok hareketi bozuk/);
  const b = duz(C.birlestir(v, { ...v, ...kume({ urunler: [urun({ ad: 'Çimento 42,5', g: 2 })], hareketler: [har('odeme', 5, B)] }) }));
  assert.deepEqual([b.urunler[0].ad, b.hareketler.length], ['Çimento 42,5', 3]); assert.notEqual(C.imza(b), C.imza(v));
  assert.deepEqual(duz(C.farklar('hareketler', null, {})), ['Kayıt girildi']);
  assert.deepEqual(duz(C.farklar('hareketler', v.hareketler[0], { ...v.hareketler[0], tutar: 5, kalemler: [] })), ['Tutar: 1.200,00 TL → 0,05 TL', 'Kalemler değişti: 1 → 0 kalem']);
  assert.deepEqual(duz(C.farklar('urunler', urun(), urun({ enAz: 5000, kdv: 1000 }))), ['KDV: %20 → %10', 'En az miktar: boş → 5']);
  const uc = C.coz(JSON.stringify({ uygulama: 'cek-senet-takip-3', surum: 3, ayar: ayar('X', 1), kayitlar: [kayit()], notlar: [] }));
  assert.deepEqual(duz([uc.kayitlar[0], uc.hareketler, uc.stoklar]), [kayit(), [], []]);
});

test('Excel: cari liste, ekstre, stok', () => {
  const V = kume({ urunler: [urun()], kayitlar: [cinar({ tutar: 40000 })], hareketler: [har('satis', 120000, '2026-12-01', { no: 'F1', kalemler: [kalem()] })], cariler: [{ id: 'c', ad: 'Çınar Yapı', telefon: '0312', vergiDairesi: '', vergiNo: '', adres: '', aciklama: '', silindi: false, g: 1 }] });
  const b = { firma: 'Örnek', bugun: B, donem: 'Tüm hareketler', suzMetni: '' }, l = C.cariHesapla(V, B), yaz = (ad, x) => { if (process.env[ad]) fs.writeFileSync(process.env[ad], x); return Buffer.from(x).toString('utf8') };
  assert.ok(yaz('XLSX_CARI', C.excelCariler(l, b)).includes('Bize borçlu'));
  const e = yaz('XLSX_EKSTRE', C.excelEkstre(l[0], C.cariEkstre(l[0], '', ''), b, V.hareketler));
  for (const m of ['Cari Ekstre', 'Fatura Kalemleri', 'Alınan Çek']) assert.ok(e.includes(m), m);
  assert.ok(yaz('XLSX_STOK', C.excelStok(C.stokHesapla(V), b)).includes('Stok Hareketleri'));
});

/* ---- Dövizli cari hesap ---- */
const D = (doviz, kur, o = {}) => ({ doviz, kur, ...o });
const hesaplar = (o, ad = 'cinar yapi') => Object.fromEntries(C.cariHesapla(kume(o), B).filter(x => x.anahtar === ad).map(x => [x.doviz, x]));

test('dövizli cari: her para birimi ayrı hesap, kapanan hesapta kalan TL kur farkıdır', () => {
  const o = { hareketler: [har('satis', 50000, '2026-12-01'), har('satis', 10000, '2026-12-02', { ...D('USD', 420000), vade: '2026-12-10' }), har('tahsilat', 10000, '2026-12-20', D('USD', 435000))] };
  const x = hesaplar(o);
  assert.deepEqual(Object.keys(x), ['TL', 'USD']);
  assert.equal(x.TL.bakiye, 50000); assert.equal(x.USD.id, 'cinar yapi|USD');
  assert.deepEqual([x.USD.bakiye, x.USD.tl, x.USD.gecen], [0, -15000, 0]);
  assert.equal(C.cariKurFarki(x.USD, { USD: { kur: 500000, tarih: B } }), 15000); // 100 x (43,50 - 42,00), lehimize
  const e = C.cariEkstre(x.USD, '', '');
  assert.deepEqual(duz(e.satirlar.map(s => [s.bakiye, s.tl, s.tlBakiye, s.kur])), [[10000, 420000, 420000, 420000], [0, -435000, -15000, 435000]]);
  assert.equal(C.bakiyeYaz(-10000, 'USD'), '100,00 USD A'); assert.equal(C.bakiyeYaz(5, 'TL'), '0,05 B');
});

test('dövizli cari: TL ödeme döviz hesabına, döviz ödeme TL hesabına işlenebilir', () => {
  const x = hesaplar({ hareketler: [har('alis', 100000, '2026-12-01', D('USD', 420000)), har('odeme', 2175000, '2026-12-05', { hesap: { doviz: 'USD', tutar: 50000, kur: 435000 }, aciklama: 'havale' }), har('alis', 5000000, '2026-12-01'), har('odeme', 10000, '2026-12-06', { ...D('EUR', 500000), hesap: { doviz: 'TL', tutar: 500000, kur: 0 } })] });
  assert.deepEqual(Object.keys(x), ['TL', 'USD']);
  assert.deepEqual([x.USD.bakiye, x.USD.tl], [-50000, -4200000 + 2175000]); assert.equal(x.TL.bakiye, -4500000);
  assert.equal(x.USD.satirlar[1].aciklama, '21.750,00 TL, kur 43,50. havale'); assert.equal(x.USD.satirlar[1].kur, 435000);
  assert.equal(x.TL.satirlar[1].aciklama, '100,00 EUR, kur 50,00');
  // borçluyken kur yükselirse fark aleyhimizedir: -500 x 45 - (-20250) = -2250
  assert.equal(C.cariKurFarki(x.USD, { USD: { kur: 450000, tarih: B } }), -225000);
});

test('dövizli çek: kendi hesabı, başka hesap, ciro edilen firmanın hesabı, karşılıksız', () => {
  const U = D('USD', 430000), k = cinar({ ...U, tutar: 100000 });
  assert.deepEqual([hesaplar({ kayitlar: [k] }).USD.bakiye, hesaplar({ kayitlar: [k] }).TL], [-100000, undefined]);
  // TL çek döviz hesabına, sonra karşılıksız; 3 parça tahsil kuruş bırakmaz
  const t = cinar({ tutar: 1000001, hesap: { doviz: 'USD', tutar: 23256, kur: 430000 }, durum: 'karsiliksiz', durumTarih: '2026-12-10', odemeler: [odeme(333333, '2026-12-11'), odeme(333334, '2026-12-12')] });
  let x = hesaplar({ kayitlar: [t] });
  assert.deepEqual(Object.keys(x), ['USD']);
  assert.equal(x.USD.bakiye, -Math.round(666667 * 23256 / 1000001)); assert.equal(x.USD.tl, -666667);
  const kapali = C.odemeDenkle({ ...t, odemeler: [...t.odemeler, odeme(333334, '2026-12-13')] }, t, B);
  x = hesaplar({ kayitlar: [kapali] }); assert.deepEqual([x.USD.bakiye, x.USD.tl], [-23256, -1000001]);
  // ciro: müşteride USD hesabı, tedarikçide TL hesabı
  const c = { kayitlar: [cinar({ ...U, tutar: 100000, durum: 'ciro', durumTarih: '2026-12-12', verilen: 'Demir AŞ', ciroHesap: { doviz: 'TL', tutar: 4300000, kur: 0 } })] };
  assert.equal(hesaplar(c).USD.bakiye, -100000); assert.equal(hesaplar(c, 'demir as').TL.bakiye, 4300000);
  c.kayitlar[0].durum = 'karsiliksiz'; c.kayitlar[0].ciroTarih = '2026-12-12'; c.kayitlar[0].durumTarih = '2026-12-20';
  assert.equal(hesaplar(c).USD.bakiye, 0); assert.equal(hesaplar(c).USD.gecen, 0); assert.equal(hesaplar(c, 'demir as').TL.bakiye, 0);
});

test('dövizli devir yalnız kendi hesabını kapatır', () => {
  const x = hesaplar({ hareketler: [har('satis', 777, '2026-11-01'), har('satis', 888, '2026-11-01', D('USD', 400000)), har('devir-borc', 5000, '2026-12-01', D('USD', 420000))] });
  assert.deepEqual([x.TL.bakiye, x.USD.bakiye, x.USD.oncesi, x.USD.tl], [777, 5000, 1, 210000]);
});

test('güncel kur: elle girilen ile kayıtlardakinden yeni olanı; toplam TL', () => {
  const V = { ...kume({ kayitlar: [cinar({ ...D('EUR', 480000), verilme: '2026-12-03', odemeler: [odeme(10, '2026-12-08', { kur: 490000 })] })], hareketler: [har('satis', 10000, '2026-12-05', D('USD', 430000)), har('odeme', 430000, '2026-12-09', { firma: 'Demir', hesap: { doviz: 'GBP', tutar: 8000, kur: 550000 } }), har('satis', 1, '2027-01-05', D('USD', 990000))] }), ayar: { ...ayar(), kurlar: { USD: { kur: 440000, tarih: '2026-12-05' }, EUR: { kur: 1, tarih: '2026-12-01' } } } };
  const g = duz(C.guncelKurlar(V, B));
  assert.deepEqual(g, { USD: { kur: 440000, tarih: '2026-12-05' }, EUR: { kur: 490000, tarih: '2026-12-08' }, GBP: { kur: 550000, tarih: '2026-12-09' } });
  const l = C.cariHesapla({ ...V, hareketler: V.hareketler.slice(0, 2) }, B), t = duz(C.cariToplam(l, g));
  assert.equal(t.alacagimiz, 10000 * 44 + 8000 * 55); assert.equal(t.borcumuz, 100000 * 49);
  assert.deepEqual(t.alacakDoviz, [{ doviz: 'USD', tutar: 10000 }, { doviz: 'GBP', tutar: 8000 }]);
  assert.equal(C.cariDeger(l.find(x => x.doviz === 'USD'), {}), 430000);
});

test('dövizli fatura: nakit akışı, stok maliyeti ve son fiyat', () => {
  const V = kume({ urunler: [urun()], hareketler: [har('alis', 120000, '2026-12-01', { ...D('USD', 400000), vade: '2027-01-15', kalemler: [kalem({ fiyat: 1000000 })] }), har('odeme', 20000, '2026-12-05', D('USD', 420000)), har('odeme', 840000, '2026-12-06', { hesap: { doviz: 'USD', tutar: 20000, kur: 420000 } })] });
  const n = duz(C.nakitEk(V, B));
  assert.deepEqual(n.bekleyen, [{ yon: 'verilen', vade: '2027-01-15', tutar: 80000 * 40 }]);
  assert.deepEqual(n.gerceklesen.map(x => x.tutar), [840000, 840000]);
  const [s] = C.stokHesapla(V); assert.equal(s.ort, 40000000); assert.equal(s.deger, 4000000); // 10 x 100 USD x 40
  assert.deepEqual([C.sonFiyat(V, urun(), 'alis'), C.sonFiyat(V, urun(), 'alis', 'USD'), C.sonFiyat(V, urun(), 'satis', 'USD')], [0, 1000000, 0]);
});

test('dördüncü sürümün verisi: carisi tutulan firmada dövizli çek TL hesabında kalır', () => {
  const eskiHal = o => { const { hesap, ciroHesap, ...e } = kayit(o); return e }, U = { ...D('USD', 430000), tutar: 100000 };
  const { doviz, kur, hesap, ...h } = har('satis', 5000000, '2026-12-01');
  const v = { uygulama: 'cek-senet-takip-4', surum: 4, ayar: { firma: '', eldeki: 0, g: 1 }, ...kume({ kayitlar: [eskiHal({ ...U, id: '1', sahibi: 'ÇINAR YAPI' }), eskiHal({ ...U, id: '2', sahibi: 'Işık' }), eskiHal({ ...U, id: '3', sahibi: 'Işık', verilen: 'Çınar Yapı', durum: 'ciro', durumTarih: '2026-12-05' }), eskiHal({ id: '4', sahibi: 'Çınar Yapı' })], hareketler: [h] }) };
  const y = C.coz(JSON.stringify(v)), tlH = { doviz: 'TL', tutar: 4300000, kur: 0 };
  assert.deepEqual(duz(y.kayitlar.map(k => [k.hesap, k.ciroHesap])), [[tlH, null], [null, null], [null, tlH], [null, null]]);
  assert.deepEqual(duz(y.hareketler[0]), har('satis', 5000000, '2026-12-01')); assert.deepEqual(duz(y.ayar.kurlar), {});
  assert.deepEqual(duz(C.coz(C.paketle(y))), duz(y)); // yeni biçimde yeniden okununca değişmez
  assert.equal(C.coz(C.paketle({ ...y, kayitlar: [{ ...y.kayitlar[0], hesap: null }] })).kayitlar[0].hesap, null);
});

test('dövizli cari verisi: gidiş dönüş, bozuk hesap, geçmiş', () => {
  const H = { doviz: 'USD', tutar: 1000, kur: 430000 };
  const v = { ayar: { ...ayar(), kurlar: { USD: { kur: 430000, tarih: B, kaynak: '', z: 0 } } }, ...kume({ kayitlar: [kayit({ hesap: H, ciroHesap: H })], hareketler: [har('tahsilat', 43000, B, { hesap: H }), har('satis', 100, B, D('EUR', 500000))] }) };
  assert.deepEqual(duz(C.coz(C.paketle(v))), v);
  const bozuk = (k, o) => assert.throws(() => C.coz(C.paketle({ ...v, [k]: [{ ...v[k][0], ...o }] })), /bozuk/, JSON.stringify(o));
  for (const hesap of [{ ...H, doviz: 'TL' }, { ...H, doviz: 'X' }, { ...H, tutar: 0 }, { ...H, kur: 0 }]) { bozuk('hareketler', { hesap }); bozuk('kayitlar', { hesap }); bozuk('kayitlar', { ciroHesap: hesap }) }
  bozuk('hareketler', { tur: 'satis' }); bozuk('hareketler', { hesap: null, doviz: 'USD', kur: 0 });
  assert.deepEqual(duz(C.farklar('hareketler', v.hareketler[0], { ...v.hareketler[0], hesap: null, ...D('USD', 430000) })), ['Para birimi: TL → USD', 'Kur: boş → 43,00', 'Cari hesap: USD hesabına 10,00 → boş']);
  assert.deepEqual(duz(C.degisim(v.kayitlar[0], { ...v.kayitlar[0], hesap: null })), ['Cari hesap: USD hesabına 10,00 → kendi para birimi']);
});

test('Excel: dövizli ekstre ve cari liste', () => {
  const V = kume({ hareketler: [har('satis', 120000, '2026-12-01', { ...D('USD', 420000), kalemler: [kalem()] }), har('tahsilat', 1290000, '2026-12-05', { hesap: { doviz: 'USD', tutar: 30000, kur: 430000 } })] });
  const kurlar = { USD: { kur: 440000, tarih: B } }, l = C.cariHesapla(V, B), x = l[0], b = { firma: 'Örnek', bugun: B, donem: 'Tüm hareketler', suzMetni: '', kurlar, kur: kurlar.USD, deger: C.cariDeger(x, kurlar), fark: C.cariKurFarki(x, kurlar) };
  const m = f => Buffer.from(f).toString('utf8');
  for (const s of ['1 USD = 44,00 TL (24.12.2026)', 'Bakiye (TL)']) assert.ok(m(C.excelCariler(l, b)).includes(s), s);
  const e = m(C.excelEkstre(x, C.cariEkstre(x, '', ''), b, V.hareketler));
  for (const s of ['Borç (USD)', 'Kur farkı', 'Birim Fiyat (USD)', '12.900,00 TL, kur 43,00']) assert.ok(e.includes(s), s);
});

/* ---- Kasa, gelir gider, belge, depo, raporlar ---- */
const kasa = (o = {}) => ({ id: 'k1', ad: 'Merkez kasa', tip: 'kasa', doviz: 'TL', acilis: 100000, tarih: '2026-12-01', iban: '', aciklama: '', iz: [], silindi: false, g: 1, ...o });
const islem = (tur, tutar, tarih, o = {}) => ({ id: tur + tarih + tutar, tur, tarih, tutar, doviz: 'TL', kur: 0, kasa: 'k1', hedef: '', hedefTutar: 0, kategori: '', kdv: 0, no: '', aciklama: '', duzenli: '', donem: '', es: '', z: 1, iz: [], silindi: false, g: 1, ...o });
const duzenli = (o = {}) => ({ id: 'd1', tur: 'gider', ad: 'Kira', kategori: 'Kira', tutar: 2000000, doviz: 'TL', ilk: '2026-10-31', aralik: 1, bitis: '', kasa: 'k1', atlanan: [], iz: [], silindi: false, g: 1, ...o });
const belge = (tur, o = {}) => ({ id: tur, tur, firma: 'Çınar Yapı', tarih: '2026-12-05', vade: '', no: '', tutar: 120000, doviz: 'TL', kur: 0, depo: '', tevkifat: 0, kalemler: [kalem()], durum: 'acik', fatura: '', aciklama: '', z: 1, iz: [], silindi: false, g: 1, ...o });
const V6 = (o = {}) => ({ ayar: ayar(), ...kume(o) });

test('altıncı biçim: gidiş dönüş, bozuk kayıt, beşinci sürümün verisi', () => {
  const v = V6({ kasalar: [kasa(), kasa({ id: 'k2', acilis: -500 })], islemler: [islem('gider', 1200, B, { kdv: 200 }), islem('virman', 100, B, { hedef: 'k2', hedefTutar: 100 })], duzenliler: [duzenli({ atlanan: ['2026-11-30'] })], belgeler: [belge('teklif', { tevkifat: 5 })], depolar: [{ id: 'd', ad: 'Şantiye', aciklama: '', iz: [], silindi: false, g: 1 }],
    stoklar: [stok('transfer', 1000, B, { hedef: 'd' })], hareketler: [har('kf-lehte', 500, B, { kf: 'USD' })], kayitlar: [kayit({ kasa: 'k1' })] });
  assert.deepEqual(duz(C.coz(C.paketle(v))), v);
  const boz = (k, o) => assert.throws(() => C.coz(C.paketle(V6({ [k]: [o] }))), /bozuk/, k);
  boz('kasalar', kasa({ doviz: 'CHF' })); boz('islemler', islem('virman', 100, B)); boz('islemler', islem('virman', 100, B, { hedef: 'k1', hedefTutar: 5 })); boz('duzenliler', duzenli({ aralik: 5 }));
  boz('hareketler', har('kf-lehte', 500, B)); boz('stoklar', stok('transfer', 1000, B)); boz('belgeler', belge('satis'));
  const eski = C.coz(JSON.stringify({ uygulama: 'cek-senet-takip-5', surum: 5, ayar: { firma: 'X', kurlar: { USD: { kur: 430000, tarih: B } }, g: 3 }, kayitlar: [], hareketler: [{ id: 'h', tur: 'satis', firma: 'A', tarih: B, tutar: 5, g: 1 }] }));
  assert.equal(eski.ayar.kurOto, true); assert.equal(eski.ayar.kurlar.USD.kur, 430000); assert.equal(eski.hareketler[0].tevkifat, 0); assert.equal(eski.kasalar.length, 0);
});

test('kurlar öbür ayarlardan ayrı birleşir', () => {
  const a = { ayar: { ...ayar('Yeni ad', 9), kurlar: { USD: { kur: 1, tarih: B, kaynak: '', z: 1 } } }, ...kume() }, b = { ayar: { ...ayar('Eski ad', 2), kurlar: { USD: { kur: 2, tarih: B, kaynak: 'TCMB', z: 5 }, EUR: { kur: 3, tarih: B, kaynak: '', z: 5 } } }, ...kume() };
  for (const r of [C.birlestir(a, b), C.birlestir(b, a)]) { assert.equal(r.ayar.firma, 'Yeni ad'); assert.equal(r.ayar.kurlar.USD.kur, 2); assert.equal(r.ayar.kurlar.EUR.kur, 3); }
  assert.notEqual(C.imza(a), C.imza(C.birlestir(a, b)));
});

test('kasa: açılış, çek, cari, gider, aktarım, döviz ve sıra', () => {
  const l = C.kasaHesapla(V6({
    kasalar: [kasa(), kasa({ id: 'b', ad: 'Ziraat', tip: 'banka', acilis: 0 }), kasa({ id: 'u', ad: 'Dolar', tip: 'banka', doviz: 'USD', acilis: 0 }), kasa({ id: 'x', silindi: true })],
    kayitlar: [kayit({ odemeler: [odeme(40000, '2026-12-10', { kasa: 'k1' }), odeme(60000, '2026-12-12', { id: 'oto', oto: true })], durum: 'tahsil', durumTarih: '2026-12-12', kasa: 'b' }), kayit({ id: 'v', tur: 'verilen-cek', verilen: 'Demir', durum: 'odendi', durumTarih: '2026-12-13', tutar: 5000, kasa: 'b' }), kayit({ id: 'us', ...D('USD', 430000), tutar: 1000, odemeler: [odeme(1000, '2026-12-14', { kur: 440000, kasa: 'b' })], durum: 'tahsil' })],
    hareketler: [har('tahsilat', 7000, '2026-12-03', { kasa: 'k1' }), har('odeme', 100, '2026-11-20', { kasa: 'k1' }), har('tahsilat', 900, '2026-12-03', { ...D('USD', 430000), kasa: 'u' }), har('tahsilat', 1, '2026-12-03', { kasa: 'u' })],
    islemler: [islem('gider', 3000, '2026-12-04'), islem('gelir', 500, '2026-12-05'), islem('virman', 200, '2026-12-06', { kasa: 'u', hedef: 'b', hedefTutar: 8800 }), islem('gider', 1, '2026-12-07', { silindi: true })],
  }));
  const b = Object.fromEntries(l.map(x => [x.kasa.id, x.bakiye]));
  assert.deepEqual(b, { k1: 100000 + 40000 + 7000 - 3000 + 500, b: 60000 - 5000 + 44000 + 8800, u: 900 - 200 });
  assert.equal(l[0].kasa.id, 'k1'); assert.equal(l.length, 3);
  assert.deepEqual([...l[0].satirlar.map(s => s.bakiye)], [107000, 104000, 104500, 144500]);
  assert.equal(C.kasaTl(l.find(x => x.kasa.id === 'u'), { USD: { kur: 440000 } }), 30800);
  assert.equal(C.eldekiPara({ ...V6(), ayar: { ...ayar(), eldeki: 77 } }, {}), 77);
  assert.equal(C.eldekiPara(V6({ kasalar: [kasa()] }), {}), 100000);
});

test('düzenli ödemeler: ay sonu, atlanan, ödenen, bitiş ve nakit akışı', () => {
  assert.equal(C.ayEkle('2026-10-31', 1), '2026-11-30'); assert.equal(C.ayEkle('2026-10-31', 4), '2027-02-28'); assert.equal(C.ayEkle('2026-12-15', 12), '2027-12-15');
  const v = V6({ duzenliler: [duzenli({ atlanan: ['2026-11-30'], bitis: '2027-01-31' })], islemler: [islem('gider', 2000000, '2026-11-02', { duzenli: 'd1', donem: '2026-10-31' })] });
  assert.deepEqual([...C.duzenliBekleyen(v, '2027-12-31').map(x => x.tarih)], ['2026-12-31', '2027-01-31']);
  const e = C.nakitEk(v, B);
  assert.deepEqual(duz(e.bekleyen.map(x => [x.yon, x.vade, x.tutar])), [['verilen', '2026-12-31', 2000000], ['verilen', '2027-01-31', 2000000]]);
  assert.deepEqual(duz(e.gerceklesen), [{ yon: 'verilen', tarih: '2026-11-02', tutar: 2000000 }]);
});

test('stok: depo, aktarım, depoda sayım, irsaliye faturalanınca yerini bırakır', () => {
  const v = { urunler: [urun()], belgeler: [belge('satis-irsaliye', { fatura: 'F' })], stoklar: [stok('giris', 50000, '2026-12-01', { fiyat: 1000000 }), stok('transfer', 20000, '2026-12-02', { hedef: 'S' }), stok('sayim', 15000, '2026-12-03', { depo: 'S' })] };
  let x = C.stokHesapla(V6(v))[0];
  assert.deepEqual(duz(x.depolar), { '': 20000, S: 15000 }); assert.equal(x.miktar, 35000);
  assert.equal(C.belgeDurumu(V6(v), v.belgeler[0]), 'Açık');
  const F = { ...v, hareketler: [har('satis', 120000, '2026-12-06', { id: 'F', kalemler: [kalem()] })] };
  x = C.stokHesapla(V6(F))[0]; assert.equal(x.miktar, 35000); assert.equal(C.belgeDurumu(V6(F), v.belgeler[0]), 'Faturalandı');
  assert.equal(C.stokHesapla(V6({ ...v, belgeler: [belge('satis-irsaliye', { durum: 'iptal' }), belge('teklif'), belge('alinan-siparis')] }))[0].miktar, 45000);
});

test('tevkifat ve KDV özeti: iade, gider, devreden', () => {
  const f = C.faturaHesap([kalem()], 5); assert.deepEqual([f.toplam, f.tevkifat, f.odenecek], [120000, 10000, 110000]);
  const l = C.kdvOzet(V6({
    hareketler: [har('alis', 240000, '2026-11-05', { kalemler: [kalem({ miktar: 20000 })] }), har('satis', 110000, '2026-12-05', { tevkifat: 5, kalemler: [kalem()] }), har('satis', 5000, '2026-12-06'), har('satis-iade', 12000, '2026-12-07', { kalemler: [kalem({ miktar: 1000 })] }), har('alis', 120, '2027-01-05', { kalemler: [kalem({ miktar: 10 })] })],
    islemler: [islem('gider', 12000, '2026-12-08', { kdv: 2000 })],
  }), '2026-01-01', '2026-12-31');
  assert.deepEqual(duz(l.map(a => [a.ay, a.hesaplanan, a.tevkif, a.indirilecek, a.devreden, a.odenecek, a.sonraki, a.kalemsiz])), [['2026-11', 0, 0, 40000, 0, 0, 40000, 0], ['2026-12', 20000, 10000, 4000, 40000, 0, 34000, 1]]);
});

test('gelir gider raporu, satış özeti ve yaşlandırma', () => {
  const v = V6({ urunler: [urun()], hareketler: [har('alis', 120000, '2026-12-01', { kalemler: [kalem({ fiyat: 500000, miktar: 20000 })] }), har('alis', 6000, '2026-12-02', { kalemler: [kalem({ urun: '', ad: 'Nakliye', miktar: 1000, fiyat: 500000 })] }), har('satis', 120000, '2026-12-05', { vade: '2026-12-10', kalemler: [kalem()] }), har('kf-aleyhte', 700, '2026-12-06', { kf: 'USD' }), har('tahsilat', 20000, '2026-12-11')], islemler: [islem('gider', 1200, '2026-12-08', { kdv: 200, kategori: 'Yakıt' }), islem('virman', 9, '2026-12-08', { hedef: 'x', hedefTutar: 9 })] });
  const r = C.karZarar(v, '', '');
  assert.equal(r.satis, 100000); assert.equal(r.maliyet, 50000);
  assert.deepEqual(duz(r.gider), [{ ad: 'Stok kartı olmayan alışlar', tutar: 5000 }, { ad: 'Yakıt', tutar: 1000 }, { ad: 'Kur farkı', tutar: 700 }]);
  assert.equal(r.net, 100000 - 50000 - 6700);
  const s = C.satisOzet(v, '', ''); assert.equal(s.firmalar[0].net, 100000); assert.deepEqual([s.urunler[0].miktar, s.urunler[0].net, s.urunler[0].maliyet], [10000, 100000, 50000]);
  const y = C.yaslandir(C.cariHesapla({ ...v, hareketler: [har('satis', 5000, '2026-10-01', { vade: '2026-10-01' }), har('satis', 3000, '2026-12-01', { vade: '2027-01-01' }), har('satis', 100, '2026-12-01', { firma: 'USDli', vade: '2026-12-20', ...D('USD', 430000) }), har('odeme', 700, '2026-12-02', { firma: 'Avans' })] }, B), { USD: { kur: 500000, tarih: B } }, B);
  const k = Object.fromEntries(y.map(x => [x.x.ad, [...x.kova]]));
  assert.deepEqual(k, { 'Çınar Yapı': [3000, 0, 0, 5000, 0, 0], USDli: [0, 5000, 0, 0, 0, 0], Avans: [0, 0, 0, 0, 0, 700] });
});

test('kur farkı kaydı yalnız TL karşılığını düzeltir', () => {
  const h = hesaplar({ hareketler: [har('satis', 10000, '2026-12-05', D('USD', 430000)), har('tahsilat', 10000, '2026-12-10', D('USD', 450000)), har('kf-lehte', 20000, '2026-12-10', { kf: 'USD' })] });
  assert.equal(h.USD.bakiye, 0); assert.equal(h.USD.tl, 0); assert.equal(h.TL, undefined);
});

test('yazıyla tutar ve sıradaki numara', () => {
  assert.equal(C.yaziyla(1250050), 'Yalnız onikibinbeşyüz Türk lirası elli kuruş');
  assert.equal(C.yaziyla(100000), 'Yalnız bin Türk lirası'); assert.equal(C.yaziyla(100100100, 'USD'), 'Yalnız birmilyonbinbir ABD doları'); assert.equal(C.yaziyla(5), 'Yalnız sıfır Türk lirası beş kuruş');
  assert.equal(C.sonrakiNo([belge('teklif', { no: 'T-0009' }), belge('teklif', { no: 'T-0010', silindi: true })]), 'T-0010'); assert.equal(C.sonrakiNo([], 'T-0001'), 'T-0001'); assert.equal(C.sonrakiNo([belge('teklif', { no: 'A99' })]), 'A100');
});

test('internetten kur: TCMB, Avrupa Merkez Bankası ile karşılaştırılır', () => {
  const t = { TCMB_AnlikKurBilgileri: [{ CurrencyName: 'US DOLLAR', ForexBuying: 51.4146, ForexSelling: 51.5072 }, { CurrencyName: 'EURO', ForexBuying: 5.49, ForexSelling: 5.5 }] }, e = { date: '2026-12-24', rates: { TRY: 55.19, USD: 1.0695, GBP: 0.8372 } };
  const T = C.tcmbOku(t, 'alis'), E = C.ecbOku(e);
  assert.deepEqual(duz(T), { USD: 514146, EUR: 54900 }); assert.equal(E.EUR, 551900); assert.equal(E.USD, 516036);
  const s = C.kurSec(T, E); assert.deepEqual(duz(s.USD), { kur: 514146, kaynak: 'TCMB' }); assert.equal(s.EUR.kur, 551900); assert.equal(s.EUR.kaynak, 'Avrupa Merkez Bankası'); assert.equal(s.GBP.kur, E.GBP);
  assert.match(C.kurSec(T, {}).USD.kaynak, /karşılaştırılamadı/); assert.deepEqual(duz(C.kurSec(C.tcmbOku({}, 'alis'), C.ecbOku({ rates: {} }))), {}); assert.equal(C.tcmbOku(t, 'satis').USD, 515072);
});

test('Excel ve CSV okuma, kendi yazdığımız dosyayla gidiş dönüş', async () => {
  const b = C.excelGenel([{ ad: 'Bir', sut: [['Ad', 'm'], ['Tutar', 't'], ['Gün', 'g']], sat: [['Çınar & "Yapı"', 125050, '2026-12-25'], ['Işık', -5, '']], top: ['Toplam', 125045, ''] }], { firma: 'X', bugun: B, baslik: 'Deneme', notlar: [] });
  const l = await C.xlsxOku(b);
  assert.deepEqual(duz(l[3]), ['Ad', 'Tutar', 'Gün']); assert.deepEqual(duz(l[4]), ['Çınar & "Yapı"', 1250.5, '2026-12-25']); assert.equal(l[5][1], -0.05);
  const { deflateRawSync } = await import('node:zlib'), veri = Buffer.from('sıkıştırılmış '.repeat(50)), s = deflateRawSync(veri), ad = Buffer.from('a.txt'), y = Buffer.alloc(30), m = Buffer.alloc(46), e = Buffer.alloc(22);
  y.writeUInt32LE(0x04034b50, 0); y.writeUInt16LE(ad.length, 26); m.writeUInt32LE(0x02014b50, 0); m.writeUInt16LE(8, 10); m.writeUInt32LE(s.length, 20); m.writeUInt32LE(veri.length, 24); m.writeUInt16LE(ad.length, 28); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(1, 10); e.writeUInt32LE(30 + ad.length + s.length, 16);
  const z = C.zipOku(new Uint8Array(Buffer.concat([y, ad, s, m, ad, e]))); assert.equal(Buffer.from(await z.al('a.txt')).toString(), veri.toString());
  assert.throws(() => C.zipOku(new Uint8Array(40)), /bozuk/);
  assert.deepEqual(duz(C.csvOku('\ufeffTarih;Açıklama;Tutar\r\n25.12.2026;"A; ""B""";-1.234,56\r\n')), [['Tarih', 'Açıklama', 'Tutar'], ['25.12.2026', 'A; "B"', '-1.234,56']]);
  assert.equal(C.metinCoz(new Uint8Array([0xde, 0x65, 0x6b, 0x65, 0x72])), 'Şeker');
  for (const [a, x] of [['25/12/26', '2026-12-25'], ['1.2.2027 14:30', '2027-02-01'], ['2026-12-25T10:00', '2026-12-25'], ['31.02.2026', ''], ['1.5', ''], [46381, '2026-12-25']]) assert.equal(C.tarihBul(a), x, String(a));
  for (const [a, x] of [['-1.234,56 TL', -123456], ['1.234,56-', -123456], ['(500,00)', -50000], ['+12.500', 1250000], [-3.1, -310], ['x', null], ['', null]]) assert.equal(C.tutarBul(a), x, String(a));
});

test('banka ekstresi: başlık bulma, tutar yönü, öneriler ve yinelenen satır', () => {
  const s = [['ZİRAAT BANKASI'], ['Müşteri', 'X'], ['İşlem Tarihi', 'Valör', 'Açıklama', 'Borç', 'Alacak', 'Bakiye'], ['10.12.2026', '', 'GELEN EFT ÇINAR YAPI İNŞ LTD', '', '1.500,00', '1.500,00'], ['11.12.2026', '', 'EFT MASRAFI', '12,50', '', '1.487,50'], ['11.12.2026', '', 'EFT MASRAFI', '12,50', '', '1.475,00'], ['12.12.2026', '', 'ÇEK TAKAS 7788', '', '1.000,00', ''], ['13.12.2026', '', 'BİLİNMEYEN', '5,00', '', ''], ['Toplam', '', '', '', '', '']];
  const b = C.baslikBul(s, C.EKSTRE_ALAN); assert.equal(b.satir, 2); assert.deepEqual(duz(b.sutun), { tarih: 0, aciklama: 2, giren: 4, cikan: 3, bakiye: 5 });
  const l = C.ekstreSatirlari(s, b.satir, b.sutun); assert.deepEqual([...l.map(x => x.tutar)], [150000, -1250, -1250, 100000, -500]); assert.notEqual(l[1].es, l[2].es);
  const k = kasa({ id: 'z', tip: 'banka', acilis: 0 }), V = V6({ kasalar: [k], hareketler: [har('satis', 150000, '2026-12-01', { firma: 'Çınar Yapı Ltd. Şti.' })], kayitlar: [kayit({ no: '7788', vade: '2026-12-11' })] });
  const o = C.ekstreOner(V, k, l); assert.deepEqual(duz(o.map(x => [x.is, x.firma, x.kategori, x.kayit])), [['tahsilat', 'Çınar Yapı Ltd. Şti.', '', ''], ['gider', '', 'Banka masrafı', ''], ['gider', '', 'Banka masrafı', ''], ['cek', 'Işık İnşaat', '', 'a'], ['atla', '', '', '']]);
  const V2 = { ...V, islemler: [islem('gider', 1250, '2026-12-11', { kasa: 'z', es: o[1].es })], hareketler: [...V.hareketler, har('tahsilat', 150000, '2026-12-09', { kasa: 'z' })] };
  assert.deepEqual([...C.ekstreOner(V2, k, l).map(x => !!x.eski)], [true, true, false, false, false]);
  const tek = [['Tarih', 'Açıklama', 'Tutar', 'B/A'], ['1.12.2026', 'a', '10,00', 'B'], ['1.12.2026', 'b', '10,00', 'A']], c = C.baslikBul(tek, C.EKSTRE_ALAN);
  assert.deepEqual([...C.ekstreSatirlari(tek, c.satir, c.sutun).map(x => x.tutar)], [-1000, 1000]);
});

test('e-fatura XML', () => {
  const P = (vkn, ad) => `<cac:Party><cac:PartyIdentification><cbc:ID schemeID="VKN">${vkn}</cbc:ID></cac:PartyIdentification><cac:PartyName><cbc:Name>${ad}</cbc:Name></cac:PartyName><cac:PostalAddress><cbc:CityName>Ankara</cbc:CityName></cac:PostalAddress><cac:PartyTaxScheme><cac:TaxScheme><cbc:Name>Çankaya</cbc:Name></cac:TaxScheme></cac:PartyTaxScheme></cac:Party>`;
  const S = (ad, mik, fiyat, net, kdv, ek = '') => `<cac:InvoiceLine><cbc:InvoicedQuantity unitCode="KGM">${mik}</cbc:InvoicedQuantity><cbc:LineExtensionAmount currencyID="TRY">${net}</cbc:LineExtensionAmount>${ek}<cac:TaxTotal><cac:TaxSubtotal><cbc:Percent>${kdv}</cbc:Percent><cac:TaxCategory><cac:TaxScheme><cbc:TaxTypeCode>0015</cbc:TaxTypeCode></cac:TaxScheme></cac:TaxCategory></cac:TaxSubtotal></cac:TaxTotal><cac:Item><cbc:Name>${ad}</cbc:Name></cac:Item><cac:Price><cbc:PriceAmount>${fiyat}</cbc:PriceAmount></cac:Price></cac:InvoiceLine>`;
  const F = (tutar, l, o = '') => `<?xml version="1.0"?><!-- x --><Invoice xmlns:cbc="a"><cbc:ID>ABC2026000000012</cbc:ID><cbc:IssueDate>2026-12-10</cbc:IssueDate><cbc:InvoiceTypeCode>SATIS</cbc:InvoiceTypeCode><cbc:DocumentCurrencyCode>TRY</cbc:DocumentCurrencyCode>${o}<cac:AccountingSupplierParty>${P('1111111111', 'Demir &amp; Oğulları A.Ş.')}</cac:AccountingSupplierParty><cac:AccountingCustomerParty>${P('2222222222', 'Biz')}</cac:AccountingCustomerParty><cac:LegalMonetaryTotal><cbc:PayableAmount>${tutar}</cbc:PayableAmount></cac:LegalMonetaryTotal>${l}</Invoice>`;
  const l = S('Demir', 100, 20, '1800.00', 20, '<cac:AllowanceCharge><cbc:ChargeIndicator>false</cbc:ChargeIndicator><cbc:MultiplierFactorNumeric>0.1</cbc:MultiplierFactorNumeric></cac:AllowanceCharge>') + S('Nakliye', 1, 100, '100.00', 10);
  const f = C.faturaXml(F('2270.00', l), '2222222222');
  assert.equal(f.yon, 'alis'); assert.equal(f.satici.ad, 'Demir & Oğulları A.Ş.'); assert.equal(f.satici.vergiDairesi, 'Çankaya'); assert.equal(f.no, 'ABC2026000000012'); assert.equal(f.tutar, 227000);
  assert.deepEqual(duz(f.kalemler), [{ urun: '', ad: 'Demir', birim: 'kg', miktar: 100000, fiyat: 200000, iskonto: 1000, kdv: 2000 }, { urun: '', ad: 'Nakliye', birim: 'kg', miktar: 1000, fiyat: 1000000, iskonto: 0, kdv: 1000 }]); assert.deepEqual(duz(f.uyari), []);
  assert.equal(C.faturaXml(F('2270.00', l), '1111111111').yon, 'satis'); assert.equal(C.faturaXml(F('2270.00', l), '').yon, '');
  const t = C.faturaXml(F('2085.00', l, '<cac:WithholdingTaxTotal><cbc:TaxAmount>185.00</cbc:TaxAmount></cac:WithholdingTaxTotal>'), ''); assert.equal(t.tevkifat, 5); assert.equal(t.uyari.length, 0);
  const o = C.faturaXml(F('2300.00', l), ''); assert.equal(o.kalemler.at(-1).ad, 'Diğer vergi ve masraflar'); assert.equal(C.faturaHesap(o.kalemler).toplam, 230000); assert.equal(C.faturaXml(F('100.00', l), '').kalemler.length, 0);
  assert.throws(() => C.faturaXml('<html></html>', ''), /e-fatura/); assert.equal(C.faturaTuru('alis', true), 'satis-iade'); assert.equal(C.faturaTuru('satis', false), 'satis');
});

test('toplu aktarma: firma, ürün, çek ve senet', () => {
  const dene = (tur, satirlar, v = V6()) => { const b = C.baslikBul([[...C.AKTAR[tur].baslik]], C.AKTAR[tur].alan); assert.equal(Object.keys(b.sutun).length, C.AKTAR[tur].baslik.length, tur); return satirlar.map(r => duz(C.aktarSatiri(tur, r, b.sutun, v, B))); };
  for (const t of Object.keys(C.AKTAR)) assert.equal(dene(t, [[...C.AKTAR[t].ornek]])[0].hata, undefined, t);
  const [c, c2] = dene('cariler', [['Çınar Yapı', '', '', '123', '', 'USD', '-1.500,00', ''], ['çınar yapı', '', '', '', '', '', '', '']], V6({ cariler: [] }));
  assert.deepEqual(c.ek, { bakiye: -150000, doviz: 'USD' }); assert.equal(c2.hata, undefined);
  assert.match(dene('cariler', [['ÇINAR YAPI.']], V6({ cariler: [{ id: 'x', ad: 'Çınar Yapı', silindi: false }] }))[0].hata, /kayıtlı/);
  const [u] = dene('urunler', [['Demir', '', '', 0.2, '1.250,5', '', 12.5, 900, '']]); assert.deepEqual([u.veri.kdv, u.veri.fiyat, u.veri.birim, u.ek.elde, u.ek.maliyet], [2000, 12505000, 'adet', 12500, 9000000]);
  const k = dene('kayitlar', [['Alınan Çek', '2026-12-01', '2027-01-15', '100', 'Ziraat', '', '', 'Işık', 1000, 'TL', '', ''], ['Verilen Senet', '', '15.02.2027', '', '', 'Demir', '', '', '500,25', '', '', ''], ['Çek', '', '15.02.2027', '', '', '', '', '', 5, '', '', ''], ['Alınan Çek', '', '15.02.2027', '', '', '', '', 'A', 5, 'USD', '', '']]);
  assert.equal(k[0].veri.tutar, 100000); assert.equal(k[1].veri.tur, 'verilen-senet'); assert.equal(k[1].veri.verilme, B); assert.match(k[2].hata, /Tür/); assert.match(k[3].hata, /Kur yok/);
});

test('güvenlik politikası güncel, yabancı betiğe ve adrese kapalı', async () => {
  const { politika, ETIKET } = await import('../csp.mjs');
  const html = fs.readFileSync(process.env.DOSYA || new URL('../Muhasebecim.html', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const p = html.match(ETIKET)[0].match(/content="([^"]*)"/)[1];
  assert.equal(p, politika(html), 'node csp.mjs çalıştırılmalı');
  assert.ok(html.indexOf('Content-Security-Policy') < html.indexOf('<script'));
  assert.match(p, /default-src 'none'/);
  assert.doesNotMatch(p.match(/script-src [^;]*/)[0], /unsafe|http|\*/);
  assert.equal(p.match(/connect-src [^;]*/)[0], 'connect-src blob: https://hasanadiguzel.com.tr https://api.frankfurter.dev');
  assert.doesNotMatch(html, /<[a-z][^>`]*\son[a-z]+=/i); // satır içi olay yok
});

test('dosyadan gelen kur kaynağı yalnız bilinen adlardan biri olabilir', () => {
  const oku = kaynak => C.coz(JSON.stringify({ uygulama: 'cek-senet-takip-6', surum: 6, ayar: { kurlar: { USD: { kur: 500000, tarih: '2026-12-25', kaynak, z: 1 } } }, kayitlar: [] })).ayar.kurlar.USD.kaynak;
  assert.equal(oku('TCMB'), 'TCMB');
  assert.equal(oku('<img src=x onerror=alert(1)>'), '');
});

test('özet kutuları metni bir kez süzer, satır sonunu korur', () => {
  const satir = ad => html.match(new RegExp('^const ' + ad + '=.*$', 'm'))[0];
  const kutular = new Function(satir('esc') + '\n' + satir('kutular') + '\nreturn kutular')();
  const k = kutular([['Alacak', 'A & B', 'Çek 1\nCari <2>', 'alinan'], ['Ürün', 0]]);
  assert.ok(k.includes('<small>Çek 1<br>Cari &#60;2&#62;</small>') && k.includes('>A &#38; B<') && k.includes('>0<'));
  assert.equal(/kutular\(\[.*(<br>|esc\()/.test(html), false); // çağıran yer HTML ya da süzülmüş metin vermez
});

const kisi = (id, ad, soyad, bolum, o = {}) => ({ id, ad, soyad, bolum, meslek: '', iban: '', maaslar: [], ayrilma: '', iz: [], silindi: false, g: 1, ...o });
const maas = (...l) => ({ maaslar: l.map(([ay, tutar]) => ({ ay, tutar })) });

test('IBAN denetimi', () => {
  assert.equal(C.ibanSade(' tr33 0006 1005 1978-6457.8413 26 '), 'TR330006100519786457841326');
  assert.equal(C.ibanSade('330006100519786457841326'), 'TR330006100519786457841326'); // TR yazılmamışsa eklenir
  assert.equal(C.ibanYaz('TR330006100519786457841326'), 'TR33 0006 1005 1978 6457 8413 26');
  assert.equal(C.ibanYaz(''), '');
  for (const s of ['TR330006100519786457841326', 'DE89370400440532013000', 'GB82WEST12345698765432']) assert.equal(C.ibanGecerli(s), true, s);
  for (const s of ['TR330006100519786457841327', 'TR330006100519786457841362', 'TR33000610051978645784132', 'TR3300061005197864578413266', 'TR33000610051978645784132A', '', 'Ziraat', '<b>'])
    assert.equal(C.ibanGecerli(s), false, s);
});

test('personel bölümlere ayrılır', () => {
  const l = [kisi('1', 'Zeki', 'Ak', 'Ofis', maas(['2026-11', 100])), kisi('2', 'Çetin', 'Ay', 'Şantiye', maas(['2026-10', 50], ['2026-12', 200])), kisi('3', 'Ali', 'Öz', 'SANTIYE', maas(['2026-12', 300], ['2027-01', 900])), kisi('4', 'Can', 'Su', 'Atölye'), kisi('5', 'Çiğdem', 'Er', 'Ofis')];
  assert.deepEqual(duz(C.personelGrupla(l, '2026-12')).map(g => [g.ad, g.maas, g.kisiler.map(p => p.id)]), [['Şantiye', 500, ['3', '2']], ['Ofis', 100, ['5', '1']], ['Atölye', 0, ['4']]]);
  assert.deepEqual(duz(C.personelGrupla([])), []);
  assert.deepEqual(duz(C.bolumAdlari(['Depo', 'ofis', 'Atölye', 'ŞANTİYE', ''])), ['Şantiye', 'Ofis', 'Atölye', 'Depo']);
  assert.deepEqual(duz(C.tekAdlar(['Sıvacı', 'Aşçı', 'SIVACI', ''])), ['Aşçı', 'Sıvacı']);
});

test('personel kaydı dosyada korunur, bozuğu reddedilir', () => {
  const p = kisi('1', 'Deneme', 'Kişi', 'Şantiye', { meslek: 'Kalıpçı', iban: 'TR330006100519786457841326', ...maas(['2026-12', 3250050]) });
  const v = C.coz(C.paketle({ ayar: ayar(), ...kume({ personeller: [p] }) }));
  assert.deepEqual(duz(v.personeller), [p]);
  for (const b of [{ ad: '' }, { bolum: ' ' }, { maaslar: 5 }, { maaslar: [null] }, maas(['2026-13', 5]), maas(['<b>', 5]), maas(['2026-12', -1]), maas(['2026-12', 1.5]), maas(['2026-12', 5], ['2026-12', 6]), maas(['2026-12', 5], ['2026-11', 6]), { maaslar: undefined }])
    assert.throws(() => C.coz(C.paketle({ ayar: ayar(), ...kume({ personeller: [{ ...p, ...b }] }) })), /personel bozuk/, JSON.stringify(b));
  const yeni = { ...p, ...maas(['2026-12', 3250050], ['2027-01', 4000000]), bolum: 'Ofis', g: 2 };
  assert.deepEqual(duz(C.birlestir(v, { ...v, personeller: [yeni] }).personeller), [yeni]);
  assert.deepEqual(duz(C.farklar('personeller', p, yeni)), ['Bölüm: Şantiye → Ofis', 'Aylık maaş: 32.500,50 (Aralık 2026) → 32.500,50 (Aralık 2026), 40.000,00 (Ocak 2027)']);
  assert.deepEqual(duz(C.farklar('personeller', p, { ...p, ayrilma: '2026-12-20' })), ['Ayrılma tarihi: boş → 20.12.2026']);
  assert.deepEqual(duz(C.farklar('personeller', p, { ...p, iban: '' })), ['IBAN: TR33 0006 1005 1978 6457 8413 26 → boş']);
});

test('personel girilene kadar dosya önceki biçimde kalır', async () => {
  const bos = { ayar: ayar(), ...kume() }, dolu = { ayar: ayar(), ...kume({ personeller: [kisi('1', 'A', 'B', 'Ofis')] }) }, kilit = await C.kilitYap('deneme', 1);
  for (const [v, n] of [[bos, 6], [dolu, 9], [{ ...dolu, personeller: [{ ...dolu.personeller[0], silindi: true }] }, 9]]) {
    const m = C.paketle(v), z = await C.zarfla(m, kilit);
    for (const x of [JSON.parse(m), JSON.parse(z)]) assert.deepEqual([x.surum, x.uygulama], [n, 'cek-senet-takip-' + n]);
    assert.equal(await C.zarfAc(C.zarfOku(z), kilit), m);
  }
});

test('ilk taslaktaki tek maaş, girildiği aydan başlar', () => {
  const { maaslar, ...p } = kisi('1', 'A', 'B', 'Ofis', { iz: [{ z: new Date(2026, 11, 25, 12).getTime(), kim: '', ne: 'Kayıt girildi' }], g: new Date(2027, 1, 3).getTime() });
  const oku = m => duz(C.coz(C.paketle({ ayar: ayar(), ...kume({ personeller: [{ ...p, maas: m }] }) })).personeller[0]);
  assert.deepEqual(oku(500).maaslar, [{ ay: '2026-12', tutar: 500 }]);
  assert.equal('maas' in oku(500), false);
  assert.deepEqual(oku(0).maaslar, []);
});

test('maaş değişikliği önceki ayları bozmaz', () => {
  const is = (l, ay, t) => duz(C.maasIsle(maas(...l).maaslar, ay, t)).map(m => [m.ay, m.tutar]), A = [['2026-10', 30], ['2026-12', 38]];
  assert.deepEqual(is([], '2026-12', 38), [['2026-12', 38]]);
  assert.deepEqual(is([], '2026-12', 0), []);
  assert.deepEqual(is(A, '2027-01', 45), [...A, ['2027-01', 45]]); // zam
  assert.deepEqual(is(A, '2026-12', 40), [['2026-10', 30], ['2026-12', 40]]); // aynı ayda düzeltme
  assert.deepEqual(is(A, '2026-12', 38), A); // değişiklik yok
  assert.deepEqual(is(A, '2026-11', 38), [['2026-10', 30], ['2026-11', 38]]); // yalnız ay değişti
  assert.deepEqual(is(A, '2027-02', 38), [['2026-10', 30], ['2027-02', 38]]);
  assert.deepEqual(is(A, '2026-09', 50), [['2026-09', 50]]);
  assert.deepEqual(is(A, '2027-01', 0), [...A, ['2027-01', 0]]); // maaş kesildi
  assert.deepEqual(is([['2026-12', 38]], '2026-12', 0), []);
  assert.deepEqual(['2026-09', '2026-10', '2026-11', '2026-12', '2027-05'].map(a => C.maasAyda(maas(...A), a)), [0, 30, 30, 38, 38]);
});

test('maaşlar aylara dağılır, girilmiş maaş gideri bir kez sayılır', () => {
  const gider = (tarih, tutar, o = {}) => ({ id: tarih + tutar, tur: 'gider', tarih, tutar, doviz: 'TL', kur: 0, kategori: 'Maaş', kasa: 'k', silindi: false, ...o });
  const l = [kisi('1', 'A', 'B', 'Ofis', maas(['2026-11', 100])), kisi('2', 'C', 'D', 'Şantiye', maas(['2026-12', 50], ['2027-02', 70])), kisi('3', 'E', 'F', 'Ofis'), kisi('4', 'G', 'H', 'Ofis', { ...maas(['2026-01', 999]), silindi: true })];
  const bak = (islemler, o, bugun = '2027-01-05') => duz(C.maasAylari({ personeller: l, islemler }, bugun, o)).map(x => [x.ay, x.kisi, x.maas, x.girilen, x.kalan]);
  assert.deepEqual(bak([]), [['2026-11', 1, 100, 0, 100], ['2026-12', 2, 150, 0, 150], ['2027-01', 2, 150, 0, 150]]);
  assert.deepEqual(bak([], {}, '2027-02-01').at(-1), ['2027-02', 2, 170, 0, 170]);
  // Aralık maaşı ocakta ödenirse aralığa sayılır; iki ödeme aynı aya düşse de toplam şaşmaz
  assert.deepEqual(bak([gider('2026-11-30', 100), gider('2027-01-05', 150)]).map(x => x[4]), [0, 0, 150]);
  assert.deepEqual(bak([gider('2027-01-05', 100), gider('2027-01-06', 180)]).map(x => x[4]), [0, 0, 120]);
  assert.deepEqual(bak([gider('2026-12-01', 5000)]).map(x => x[4]), [0, 0, 150]); // fazlası sonraki aya geçmez
  assert.deepEqual(bak([gider('2027-01-04', 60), gider('2026-11-30', 90)]).map(x => x[3]), [100, 50, 0]);
  // Sayılmayanlar: başka kategori, gelir, silinen, takipten önceki ödeme
  assert.deepEqual(bak([gider('2026-12-01', 100, { kategori: 'Kira' }), gider('2026-12-01', 100, { tur: 'gelir' }), gider('2026-12-01', 100, { silindi: true }), gider('2026-10-31', 100)]).map(x => x[4]), [100, 150, 150]);
  assert.deepEqual(bak([gider('2026-12-01', 100, { kasa: '' })], { kasali: true }).map(x => x[4]), [100, 150, 150]);
  assert.deepEqual(bak([gider('2026-11-01', 100)], { ilk: '2026-12' }).map(x => [x[0], x[4]]), [['2026-12', 150], ['2027-01', 150]]);
  assert.deepEqual(bak([], { ilk: '2025-01' }).length, 3);
  assert.deepEqual(duz(C.maasAylari({ personeller: [] }, '2027-01-05')), []);
  for (const [k, b] of [['Maaş', true], ['MAAŞLAR', true], ['Şantiye maaşı', true], ['Kira', false], ['', false], ['Yamaaş', false]]) assert.equal(C.maasMi(k), b, k);
});

test('ayrılan personel: eski maaşları kalır, sonrası sayılmaz', () => {
  const v = o => ({ personeller: [kisi('1', 'A', 'B', 'Şantiye', { ...maas(['2026-10', 100], ['2026-12', 120]), ...o }), kisi('2', 'C', 'D', 'Ofis', maas(['2026-11', 50]))], islemler: [] });
  const bak = o => duz(C.maasAylari(v(o), '2027-02-10')).map(x => [x.ay, x.kisi, x.maas]);
  assert.deepEqual(bak({ ayrilma: '2026-12-03' }), [['2026-10', 1, 100], ['2026-11', 2, 150], ['2026-12', 2, 170], ['2027-01', 1, 50], ['2027-02', 1, 50]]);
  assert.deepEqual(bak({ ayrilma: '2026-09-30' })[0], ['2026-11', 1, 50]);
  assert.equal(C.maasAyda(v({ ayrilma: '2026-12-03' }).personeller[0], '2027-01'), 0);
  const g = C.coz(C.paketle({ ayar: ayar(), ...kume(v({ ayrilma: '2026-12-03' })) })).personeller;
  assert.deepEqual(duz(g).map(p => p.ayrilma), ['2026-12-03', '']);
  assert.equal(C.coz(C.paketle({ ayar: ayar(), ...kume(v({ ayrilma: '<b>' })) })).personeller[0].ayrilma, '');
});

test('ayrılıp dönen personelin arada kalan ayları boş kalır', () => {
  const is = (l, a, d) => duz(C.maasAra(maas(...l).maaslar, a, d)).map(m => [m.ay, m.tutar]), A = [['2026-06', 30], ['2026-08', 38]];
  assert.deepEqual(is(A, '2026-09', '2026-12'), [...A, ['2026-10', 0], ['2026-12', 38]]);
  assert.deepEqual(is(A, '2026-09', '2026-10'), A); // hemen ertesi ay döndü
  assert.deepEqual(is(A, '2026-07', '2026-12'), [['2026-06', 30], ['2026-08', 0], ['2026-12', 38]]);
  assert.deepEqual(is([...A, ['2027-02', 50]], '2026-09', '2026-12'), [...A, ['2026-10', 0], ['2026-12', 38], ['2027-02', 50]]);
  assert.deepEqual(is(A, '2026-04', '2026-12'), [['2026-12', 38]]);
  assert.deepEqual(is([], '2026-09', '2026-12'), []);
  const l = C.maasAra(maas(...A).maaslar, '2026-09', '2026-12');
  assert.deepEqual(duz(C.maasIsle(l, '2026-12', 38)), duz(l)); // tutar değişmeden kaydedince boşluk korunur
  assert.deepEqual(duz(C.maasIsle(l, '2026-12', 45)).slice(-2), [{ ay: '2026-10', tutar: 0 }, { ay: '2026-12', tutar: 45 }]);
});

test('kalıcı silinen personel geri gelmez, bilgisi veride kalmaz', () => {
  const p = kisi('1', 'Ali', 'Kaya', 'Şantiye', { ...maas(['2026-10', 123456]), iban: 'TR330006100519786457841326', silindi: true, g: 5, iz: [{ z: 5, kim: 'Biri', ne: 'IBAN: boş → TR33' }] });
  const yok = { ...kisi('1', '', '', ''), silindi: true, yok: true, g: 6 }, v = (...l) => ({ ayar: ayar(), ...kume({ personeller: l }) });
  const sonrasi = { ...p, silindi: false, soyad: 'Kara', g: 99 };
  for (const [a, b] of [[p, yok], [yok, p], [sonrasi, yok], [yok, sonrasi]]) assert.deepEqual(duz(C.birlestir(v(a), v(b)).personeller), duz([yok]));
  assert.deepEqual(duz(C.birlestir(v(yok), v({ ...yok, g: 8 })).personeller).map(x => x.g), [8]);
  const metin = C.paketle(C.birlestir(v(p), v(yok)));
  assert.doesNotMatch(metin, /Ali|Kaya|TR33|123456|Biri/);
  assert.deepEqual(duz(C.coz(metin).personeller), duz([yok]));
  // işaretli kayda sonradan eklenmiş bilgi okunurken atılır
  assert.deepEqual(duz(C.coz(JSON.stringify({ ...JSON.parse(metin), personeller: [{ ...p, yok: true, g: 6 }] })).personeller), duz([yok]));
  assert.throws(() => C.coz(JSON.stringify({ ...JSON.parse(metin), personeller: [{ ...yok, yok: 1 }] })), /1\. personel bozuk/);
  assert.notEqual(C.imza(v(p)), C.imza(v(yok))); // değişiklik veri dosyasına yazılır
  assert.deepEqual(duz(C.maasAylari(v(yok), '2026-12-01')), []);
});
