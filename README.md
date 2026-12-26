# Muhasebecim

Muhasebecim, küçük şirketlerin çek ve senetlerini, cari hesaplarını, faturalarını, stoklarını, kasasını ve personelini takip ettiği bir ön muhasebe programıdır. Tek bir HTML dosyasından ibarettir. Uygulama kurulmaz, üyelik açılmaz. Dosyaya çift tıklayınca tarayıcıda açılır ve internet yokken de çalışır.

[Muhasebecim 1.3.0'ı indir (Muhasebecim.html)](https://github.com/lburak58/Muhasebecim/releases/download/v1.3.0/Muhasebecim.html)

Sürüm notları [1.3.0 sayfasında](https://github.com/lburak58/Muhasebecim/releases/tag/v1.3.0).

![Genel bakış sayfası](gorseller/genel-bakis.png)

Bu sayfadaki görüntülerde yer alan firmalar, kişiler, tutarlar ve hesap numaraları uydurmadır.

## Kurulum

1. `Muhasebecim.html` dosyasını indirip bilgisayarınızda kalıcı bir klasöre koyun.
2. Dosyayı Chrome ya da Edge ile açın.
3. "Ayarlar ve yedek" penceresinde şirket bilgilerinizi yazın.
4. Aynı pencerenin "Veri ve yedek" bölümünde "Yeni veri dosyası oluştur" düğmesine basıp kayıtların yazılacağı dosyayı seçin.

Program Chrome ve Edge için yapıldı, Firefox ve Safari'de denenmedi. Bu iki tarayıcı bilgisayardaki bir dosyaya kendiliğinden yazamadığı için orada kayıtları "Yedek indir" ile saklamanız gerekir.

## Veriler, yedekleme ve geri yükleme

Kayıtlar tarayıcınızın içinde durur, hiçbir sunucuya gönderilmez. Veri dosyası seçtiyseniz her değişiklik o dosyaya da yazılır. Dosyayı OneDrive gibi ortak bir klasöre koyarsanız aynı dosyayı açan ikinci bilgisayarın kayıtları da birleşir.

"Yedek indir" bütün kayıtları tek dosyaya koyar, fotoğrafların ve personel dosyalarının içeriğini koymaz. Bunlardan eklediyseniz "Fotoğraf ve dosyalarla yedek indir" düğmesini kullanın. "Yedekten yükle" bu dosyayı geri okur. Yükleme eldeki kayıtları silmez; aynı kaydın iki hali varsa son değiştirilen kalır. Bilgisayar değiştirirken yedeği indirip yeni bilgisayarda yüklemeniz yeterlidir.

Silinen kayıtlar "Silinen kayıtlar" bölümünden geri alınır. Silinen personelin bilgileri, ödemeleri, izinleri ve dosyaları aynı yerdeki "Kalıcı sil" düğmesiyle veriden tamamen çıkarılır; önceden indirdiğiniz yedeklerde kalır. İsterseniz parola koyabilirsiniz: kayıtlar, veri dosyası, yeni yedekler, fotoğraflar ve personel dosyaları AES-GCM ile şifrelenir. Parolayı unutursanız kayıtlar açılamaz.

![Veri dosyası, fotoğraf klasörü ve yedek ayarları](gorseller/yedek.png)

### Eski sürümden geçmek

Yeni dosyayı eskisini açtığınız tarayıcıda açın, kayıtlar kendiliğinden gelir. Başka bir bilgisayarda ya da tarayıcıda eski sürümden yedek indirip yenisinde "Yedekten yükle" düğmesini kullanın. Parola koyduysanız aynı parola geçerlidir.

İlk personeli girene kadar 1.0 ve 1.1 sürümleri de aynı kayıtları açar. Personel girildikten sonra bu sürümler uyarı verir ve kayıtlara dokunmaz. Maaş ödemesi, izin, dosya, telefon gibi 1.3.0 ile gelen alanlardan biri kullanılınca 1.2.0 da aynı uyarıyı verir. Veri dosyasını birkaç bilgisayarda kullanıyorsanız hepsinde yeni sürüme geçin.

### Bütün verileri silmek

Kayıtlar tarayıcıda durduğu için HTML dosyasını silmek onları silmez. Aynı bilgisayarda yeniden indirdiğiniz dosya eski kayıtlarla açılır, sürüm güncellemesi de bu sayede kayıt kaybettirmez.

Programı boş haline döndürmek için "Ayarlar ve yedek" penceresinin "Veri ve yedek" bölümünde "Bütün verileri sil" düğmesine basın. Pencere önce yedek almayı önerir, silmek için kutuya SİL yazmanız gerekir. Kayıtlar, fotoğraflar, parola ve ayarlar tarayıcıdan silinir, açık olan öbür sekmeler de boşalır. Bağlı veri dosyası ve indirdiğiniz yedekler bilgisayarınızda kalır, onları istemiyorsanız klasöründen siz silersiniz.

Parolayı unuttuysanız açılış ekranındaki "Parolayı unuttum" düğmesi aynı pencereyi açar. Kayıtları kurtarmaz, programı sıfırlar.

![Bütün verileri silme penceresi](gorseller/veri-sil.png)

## Gizlilik ve güvenlik

Programın sunucusu, üyeliği ve kullanım takibi yoktur. İndirdiğiniz dosyanın içinde kayıt yoktur. Yazdıklarınız kendi bilgisayarınızda kalır, programı yapan ya da indiren başka biri onları göremez.

Program kendi başına yalnız iki kur adresine bağlanır ve onlara kayıt göndermez. Geçmiş tarihli bir kur istendiğinde o gün adrese yazılır. Dosyanın içindeki güvenlik politikası tarayıcıya başka adreslere veri göndermeyi ve yabancı kod çalıştırmayı yasaklar. "WhatsApp'ta aç" ya da "E-posta yaz" düğmesine basarsanız hatırlatma metni ve alıcı o uygulamaya geçer.

Parola koymadığınız sürece aynı Windows hesabını kullanan kişiler kayıtları, personel girdiyseniz IBAN'ları, maaşları ve eklediğiniz kimlik, sağlık raporu gibi dosyaları da açabilir. Aynı tarayıcıda açılan başka bir yerel HTML dosyası da onları okuyabilir. Bilgisayarı paylaşıyorsanız ya da veri dosyasını ortak klasörde tutuyorsanız "Ayarlar ve yedek" altından parola koyun.

GitHub'da soru ya da hata yazarken veri dosyanızı, yedeğinizi ve gerçek kayıtların görüntüsünü eklemeyin. Orada yazılanları herkes görür.

## Çek ve senet

Alınan çek, verilen çek, alınan senet ve verilen senet ayrı türlerdir. Her kayıtta verilme tarihi, çek numarası, banka, çek sahibi, verilen firma, tutar ve vade bulunur. Vadeye kalan gün kendiliğinden hesaplanır, hafta sonuna denk gelen vadeler gösterilir.

Yılın ayları bir şerit halinde durur. Bir ya da birkaç ay seçip yalnız o ayların listesini PDF veya Excel olarak alabilirsiniz. Her ayın altında toplam tutarla birlikte henüz tahsil edilmemiş ya da ödenmemiş kısım yazar.

![Çek ve senet sayfasında toplamlar ve ay şeridi](gorseller/cek-senet.png)

Bir çek portföyde, bankada tahsilde, tahsil edildi, ciro edildi, karşılıksız, avukatta veya iade edildi durumunda olabilir. Kısmi tahsilat girince kalan tutar güncellenir, tutar tamamlanınca kayıt kapanır.

![Aylara göre gruplanmış çek listesi](gorseller/cek-liste.png)

Vade için 30, 60, 90 ve 120 gün düğmeleri vardır. Adet alanına sayı yazınca birer ay arayla, numarası artan bir çek serisi tek seferde girilir. Kayda çekin fotoğrafı eklenebilir. Vadeler takvim dosyası (.ics) olarak dışarı alınır, bankaya ya da firmaya verilecek çekler için bordro basılır.

![Yeni çek kaydı penceresi](gorseller/cek-formu.png)

## Firma dökümü

Firma seçince o firmadan alınan ve o firmaya verilen bütün çek ve senetler tek sayfada çıkar. Toplam, açık kalan, kapanan, karşılıksız ve iade tutarları üstteki tabloda durur.

![Bir firmanın çek ve senet dökümü](gorseller/firma-dokumu.png)

## Cari hesaplar

Her firmanın borcu, alacağı, bakiyesi ve bugün itibarıyla vadesi geçen tutarı görünür. Faturalar, tahsilatlar, ödemeler ve iadeler ekstreye işler. Çek ve senetler cariye kendi kayıtlarından geçer, ikinci kez girilmez. Ödemeler en eski belgeden düşülür.

Bir firmanın TL, USD, EUR ve GBP hesapları ayrı tutulur. Ekstrede kur, TL karşılığı ve kur farkı yer alır. Firma sayfasından mutabakat mektubu basılır, ödeme hatırlatması WhatsApp'ta ya da e-posta programında hazır metinle açılır.

![Cari hesap ekstresi](gorseller/cari-ekstre.png)

## Fatura, teklif, sipariş ve irsaliye

Satış ve alış faturaları kalemli ya da yalnız toplam tutarla girilir. İskonto, KDV ve KDV tevkifatı hesaplanır. Teklif, sipariş ve irsaliye tek düğmeyle faturaya çevrilir. Listede her faturanın kalan tutarı ve durumu yazar.

![Satış faturaları listesi](gorseller/faturalar.png)

Belgelerin yazdırılabilir çıktısı vardır. Bu çıktı bilgi içindir, resmî fatura yerine geçmez.

![Satış faturası çıktısı](gorseller/fatura.png)

## Stok

Faturadaki kalemler stoğu kendiliğinden artırır ya da azaltır. Sayım, giriş, çıkış ve depolar arası aktarım ayrıca girilir. Her ürünün eldeki miktarı, ortalama maliyeti ve stok değeri hesaplanır. En az miktarın altına düşen ürünler menüde sayıyla gösterilir.

![Stok listesi](gorseller/stok.png)

## Kasa ve banka

Nakit kasa, banka, POS ve kredi kartı hesapları TL ya da döviz olarak açılır. Tahsilat, ödeme, gelir ve giderler seçilen hesaba işler. Hesaplar arasında para aktarılabilir. "Maaşları dahil et" kutusu işaretlenince personel maaşları genel toplamdan düşer, hesapların bakiyesi değişmez.

![Kasa ve banka hesapları](gorseller/kasa.png)

## Gelir ve gider

Kira, maaş, akaryakıt gibi giderler kategoriyle girilir. Her ay tekrarlayan ödemeler bir kez tanımlanır, günü gelince listede bekler ve "Ödendi" düğmesiyle kayda geçer.

![Gelir gider sayfası ve bekleyen düzenli ödemeler](gorseller/gelir-gider.png)

"Maaşları dahil et" kutusu Personel sayfasındaki maaşları gidere ekler. Kutu kapalı gelir ve kayıt yazmaz, işareti kaldırınca toplamlar eski haline döner. Kategorisi Maaş olan bir gider girdiyseniz o tutar düşülür, aynı maaş iki kez sayılmaz.

![Maaşlar dahil edilince ay ay gösterilen tablo](gorseller/maas-dahil.png)

## Nakit akışı

Açık çek, senet ve faturalar ile düzenli ödemeler vade aylarına dağıtılır. Bugün eldeki paradan başlanarak her ayın sonunda ne kalacağı hesaplanır. "Maaşları dahil et" kutusu gelecek ayların maaşlarını seçtiğiniz maaş gününe göre ekler.

![Aylara göre nakit akışı](gorseller/nakit-akisi.png)

## Personel

Çalışanların adı, bölümü, mesleği, telefonu, IBAN'ı, işe giriş tarihi ve aylık net maaşı tutulur. Bölüm adını kendiniz yazarsınız. Bölümün yanında o bölümün adını taşıyan bir kutu açılır: bölüme Şantiye yazarsanız kişinin hangi şantiyede çalıştığını, Ofis yazarsanız hangi ofiste olduğunu oradan seçer ya da yeni kayıt girersiniz. İkisi de listede satırın üstünden değiştirilebilir. Bölüm başlığındaki "Kişi ekle" düğmesi formu o bölüm yazılı olarak açar.

![Bölümlere ayrılmış personel listesi](gorseller/personel.png)

IBAN'ın denetim rakamları kontrol edilir, yanlış yazılan numara kaydedilmez. Maaşın geçerli olduğu ay seçilir, zam yapıldığında önceki aylar eski tutarda kalır. "Toplu zam" listedeki kişilere aynı oranı uygular.

Kişinin adına basınca kendi sayfası açılır. İSG eğitim belgesi, sağlık raporu, sözleşme gibi dosyalar burada durur; geçerlilik tarihi girilen belgede bitime 30 gün kala uyarı çıkar. Dosya bu sayfadan ya da personel formundan eklenir. PDF, resim, Word ve Excel kabul edilir, bir dosya en çok 15 MB olabilir.

![Kişinin dosyaları, maaş durumu ve hareketleri](gorseller/personel-kisi.png)

"Maaş ödemeleri" sekmesi seçilen ayda kime ne kadar ödendiğini ve ne kaldığını gösterir. Avans, prim, fazla mesai ve kesinti girilir, ödeme listesi IBAN'larla birlikte yazdırılır. Kasa ya da banka seçilirse ödeme o hesaptan düşer.

![Bir ayın maaş ödemeleri](gorseller/personel-odeme.png)

"İzinler" sekmesinde yıllık izin hakkı, kullanılan ve kalan gün, rapor ve ücretsiz izin durur.

İşten ayrılan kişiye ayrılma tarihi girilir. Kişi listeden ve sayıdan çıkar, "Ayrılanlar" sekmesine geçer. İşe giriş tarihi yazılmışsa giriş ve ayrılış ayının maaşı çalışılan güne göre hesaplanır, yazılmamışsa ayrıldığı ay tam sayılır.

Program bordro, SGK ve vergi hesabı yapmaz.

## Döviz kurları

USD, EUR ve GBP kurları açılışta ve dört saatte bir internetten alınır. Merkez Bankası kurları bir aktarıcı siteden okunur ve Avrupa Merkez Bankası kuruyla karşılaştırılır. Kur elle de yazılabilir, otomatik alma kapatılabilir. Programın internete tek başına bağlandığı yer burasıdır ve kayıtlarınızdan hiçbir bilgi göndermez.

![Kurlar penceresi](gorseller/kurlar.png)

## Raporlar

KDV özeti, gelir ve gider, alacak, borç, firmalara satış ve ürün satışları raporları vardır. Alacak ve borç raporları tutarları gecikme gününe göre ayırır. Hepsi Excel'e aktarılır ve PDF olarak yazdırılır.

![KDV özeti raporu](gorseller/raporlar.png)

## İçe aktarma

Bankanın Excel ya da CSV ekstresi yüklenince her satır için bir öneri çıkar: firmadan tahsilat, firmaya ödeme, bekleyen bir çek veya gider. Onaylanan satırlar kayda geçer, daha önce aktarılanlar atlanır. e-Fatura XML ve ZIP dosyaları okunur. Firma, ürün ve çek listeleri Excel'den alınır, boş şablonlar programın içindedir.

![Banka ekstresinden gelen öneriler](gorseller/ice-aktar.png)

## Arama ve görünüm

Ctrl+K her sayfada aramayı açar. Firma, çek numarası, belge ve işlemler aynı listede bulunur.

![Arama penceresi](gorseller/arama.png)

Açık ve koyu tema seçilebilir. Açılış sayfası her bilgisayarda ayrı ayarlanır. Vade farkı hesabı ve tarihli notlar sol menünün altındadır.

![Koyu tema](gorseller/koyu.png)

## iPhone sürümü

Aynı dosyadan, iPhone'da ana ekrana eklenen bir sürüm üretilebilir. Tablolar dar ekranda karta döner, sayfalar alttaki çubuktan açılır. Bilgisayarla eşitleme veri dosyasını seçip geri kaydederek elle yapılır.

```
node telefon/derle.mjs
```

Çıktı `telefon/yayin` klasörüne yazılır ve kayıt içermez. Telefona kurmak için bu klasörün bir https adresinde yayımlanması gerekir. iOS 16.4 veya üstü ister. Bu sürüm bilgisayarda iPhone boyutunda denendi, gerçek telefonda henüz denenmedi.

![Telefon ekranında genel bakış, çek listesi ve eşitleme](gorseller/telefon.png)

## Yapmadıkları

Program resmî defter tutmaz, e-Fatura ya da beyanname göndermez ve bankaya canlı bağlanmaz. KDV özeti ile kâr hesabı ön bilgi içindir, mali müşavirinizin kayıtlarıyla karşılaştırın.

## Geliştirme

Programın tamamı `Muhasebecim.html` içindedir, dışarıdan kütüphane yüklemez. Betiği değiştirince önce güvenlik politikasını yenileyin, sonra testleri çalıştırın:

```
node csp.mjs
node --test test/cekirdek.test.mjs
```

## Lisans

[MIT lisansı](LICENSE) ile dağıtılır. Kullanabilir, değiştirebilir ve dağıtabilirsiniz, lisans metni kopyalarda kalmalıdır.
