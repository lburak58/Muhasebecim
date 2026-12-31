<h1><img src="gorseller/logo.png" alt="Muhasebecim logosu" width="52" align="center"> Muhasebecim</h1>

Muhasebecim, küçük şirketlerin çek ve senetlerini, cari hesaplarını, faturalarını, stoklarını, kasasını, projelerini ve personelini takip ettiği bir ön muhasebe programıdır. Rust ile yazılmış bir Windows programıdır ve tek dosyadan oluşur. Kurulum ve üyelik istemez, kayıtlar bilgisayarınızda kalır.

### [Muhasebecim'i indir (Windows, 27 MB)](../../releases/latest/download/Muhasebecim.exe)

Sürüm notları ve önceki sürümler [sürümler sayfasında](../../releases).

<a href="#iphone-sürümü"><img src="gorseller/app-store-yakinda.png" alt="iPhone sürümü yakında App Store'da" width="260"></a>

![Genel bakış sayfası](gorseller/genel-bakis.png)

Bu sayfadaki görüntülerde yer alan firmalar, kişiler, tutarlar ve hesap numaraları uydurmadır.

[Başlarken](#başlarken) · [Hız ve kaynak kullanımı](#hız-ve-kaynak-kullanımı) · [Testler](#testler) · [iPhone sürümü](#iphone-sürümü) · [Özellikler](#özellikler) · [Yedek](#yedek)

## Başlarken

1. `Muhasebecim.exe` dosyasını indirip kalıcı bir klasöre koyun.
2. Dosyayı açın. Windows "Bilgisayarınız korundu" uyarısı verirse "Ek bilgi", ardından "Yine de çalıştır" düğmesine basın. Programda ücretli bir yayıncı sertifikası olmadığı için bu uyarı çıkabilir.
3. Ayarlar sayfasında şirket bilgilerinizi yazın. Aynı yerden masaüstü kısayolu oluşturabilirsiniz.

Kayıtlar Belgeler içindeki `Muhasebecim` klasöründe durur. Klasör Ayarlar'dan değiştirilir. Program 64 bit Windows 11'de denendi.

## iPhone sürümü

Muhasebecim'in iPhone uygulaması hazırlanıyor. App Store sürümü, tam sürüm çıktığında yayımlanacak. Uygulama yalnız App Store'dan dağıtılacak, bu depoda telefon için kurulum dosyası bulunmaz.

<img src="gorseller/iphone-genel.png" alt="iPhone'da Genel Bakış" width="24%"> <img src="gorseller/iphone-cek.png" alt="iPhone'da çek ve senet listesi" width="24%"> <img src="gorseller/iphone-cari.png" alt="iPhone'da bir firmanın hesabı" width="24%"> <img src="gorseller/iphone-fatura-ve-teklif.png" alt="iPhone'da faturalar ve teklifler" width="24%">

Telefon ve bilgisayar aynı şirketi birlikte kullanır. İki cihazda da aynı bulut klasörünü, örneğin iCloud Drive'daki bir klasörü seçersiniz. Telefonda girilen çek, tahsilat ya da gider bilgisayarda, bilgisayarda girilen kayıt telefonda görünür. İki tarafta ayrı ayrı girilen kayıtlar birleştirilir. Fotoğraf ve dosyalar da aynı klasörden geçer.

Telefon tek başına da kullanılır, şirket doğrudan telefonda kurulabilir. İnternet yalnız eşitleme ve kur güncelleme için gerekir.

<img src="gorseller/iphone-nakit-akisi.png" alt="iPhone'da nakit akışı" width="24%"> <img src="gorseller/iphone-personel.png" alt="iPhone'da personel ve maaşlar" width="24%"> <img src="gorseller/iphone-stok.png" alt="iPhone'da stok listesi" width="24%">

Çek, cari hesap, fatura, stok, kasa, personel, proje ve rapor bölümleri telefonda da vardır. Barkod ve fiş telefonun kamerasıyla okunur. PDF ve Excel dosyaları telefondan paylaşılır.

Bilgisayar tarafı 0.14.0 ile hazırdır. Ayarlar, Veri ve yedek bölümündeki "iPhone ve öbür cihazlar" kısmından klasör seçilir. Aynı yolla iki bilgisayar da eşitlenir. Şirketin parolası olmalıdır.

![iPhone ve öbür cihazlar ayarı](gorseller/esitleme.png)

Eşitleme iPhone simülatöründe ve otomatik testlerde çalıştı. Gerçek bir iPhone'da ve gerçek bir bulut klasöründe henüz denenmedi.

[Gizlilik politikası](https://lburak58.github.io/Muhasebecim/gizlilik/) · [Destek](https://lburak58.github.io/Muhasebecim/destek/)

## Hız ve kaynak kullanımı

Program Rust ile derlenmiş makine kodudur. İçinde tarayıcı çalıştırmaz, ekran kartına ihtiyaç duymaz. Boşta dururken işlemci kullanmaz.

Aşağıdaki değerler 31.12.2026'da 0.14.0 ile, AMD Ryzen 5 9600X işlemcili bir Windows 11 bilgisayarda ölçüldü. Büyük kayıt sütununda 10.000 çek, 5.000 cari hareket, 2.000 fatura, 1.000 not ve 100 personel vardır.

| Ölçüm | Yeni başlayan, boş kayıt | Büyük kayıt |
|---|---|---|
| Kullanılan bellek | 9,8 MB | 22,6 MB |
| Boşta 12 saniyede harcanan işlemci süresi | 0 ms | 0 ms |
| Pencerenin açılması (3 denemenin ortancası) | 141 ms | 221 ms |
| Sayfalar arasında geçiş, en uzun | | 16 ms |
| 10.000 çekte arama | | ortalama 5 ms, en uzun 10 ms |
| Eşitleme açıkken değişiklik olup olmadığına bakma, 30 saniyede bir | | 8 ms |

İndirilen dosya 27 MB'tır, yanında başka bir çalışma ortamı kurulmaz.

Bellek uzun kullanımda bir miktar artar. Büyük kayıtta, program kapatılmadan 1.000 kez kayıt ekleme, arama, sayfa değiştirme ve silme yapıldığında bellek 43 MB oldu.

## Testler

Aynı kaynak kod üzerinde 31.12.2026'da 0.14.0 için yapılan son denetimin sonuçları:

| Test | Kapsam | Sonuç |
|---|---|---|
| Birim testleri | Para ve KDV hesabı, tahsilat dağıtımı, banka ekstresi okuma, cihazlar arası eşitleme, çıktı şablonları, işlem geçmişi, proje dağıtımı, yedek ve veri biçimi | 294 test geçti, kalan yok |
| Arayüz senaryosu | Program açılır, formlar doldurulur, kayıtlar eklenir, değiştirilir, silinir ve geri alınır; ekrandaki sonuç denetlenir | 676 kontrol geçti, kalan yok |
| Fiş okuma ölçümü | Bilgisayarda hazırlanmış 624 uydurma fişte toplam ve KDV, 1.248 tutar | 679 doğru, 569 boş, yanlış okunan yok |
| Kod çözümlemesi | Rust'ın clippy aracı | Uyarı yok |
| Eski veriden geçiş | Önceki biçimdeki kayıt dosyasının açılması, ilk kayıtta çevrilmesi, geçiş yedeğinin eskisiyle karşılaştırılması | Geçti |

Süre ölçen ya da özel ortam isteyen 7 test bu sayıya girmez. İnternetten kur alma ayrıca gerçek sitelerle denendi ve çalıştı. Gerçek bir telefonla eşitleme, gerçek fiş fotoğrafı ve bankadan indirilmiş gerçek bir ekstre henüz denenmedi.

## Özellikler

### Çek ve Senet

Alınan ve verilen çekler ile senetler vade ya da verilme tarihine göre aylara ayrılır. Durum satırdan değiştirilir, kısmi tahsilat ve ödeme girilir.

![Çek ve senet listesi](gorseller/cek-senet.png)

Kayıt formunda birer ay arayla birden çok çek girilebilir, evrakın ön ve arka yüzünün fotoğrafı eklenir. Müşteriden alınan ya da bankaya verilen çekler için bordro PDF'i hazırlanır. Vadeler takvim dosyasına aktarılır.

<img src="gorseller/cek-formu.png" alt="Çek kaydı formu" width="49%"> <img src="gorseller/bordro.png" alt="Çek bordrosu hazırlama" width="49%">

Firma dökümü, her firmanın alınan ve verilen çeklerini, açık kalan tutarı ve aradaki farkı gösterir.

![Firma dökümü](gorseller/firma-dokumu.png)

### Cari Hesaplar

Her firmanın borcu, alacağı ve bakiyesi hesap ekstresinde görünür. Dövizli hesaplar kendi para biriminde izlenir. Ödeme hatırlatması aynı sayfadan hazırlanır.

![Bir firmanın hesap ekstresi](gorseller/cari-ekstre.png)

Tahsilat ya da ödeme en eski vadeden başlayarak ya da sizin seçtiğiniz faturalara dağıtılır. Artan tutar avans olarak tutulabilir.

![Tahsilatın faturalara dağıtılması](gorseller/fatura-dagitimi.png)

Firmaya bir risk limiti konabilir. Risk, açık alacak ile bekleyen çek, senet ve siparişlerin toplamıdır. Hangilerinin sayılacağı firma başına seçilir, limiti aşan firmalar listede işaretlenir.

![Firma risk limitleri](gorseller/risk.png)

Mutabakat mektubu PDF olarak hazırlanır. Firmanın yanıtı, bildirdiği bakiye ve fark aynı listede izlenir.

![Cari mutabakat takibi](gorseller/mutabakat.png)

### Fatura ve Teklif

Satış ve alış faturaları, iadeler, teklifler, siparişler ve irsaliyeler kalemleriyle girilir. KDV, iskonto ve tevkifat hesaplanır.

![Satış faturaları](gorseller/faturalar.png)

Fatura formu kalemlerden toplamı hesaplar ve eldeki stoku gösterir. Belge PDF olarak kaydedilir. Program e-Fatura kesmez, PDF çıktısı resmî fatura yerine geçmez.

<img src="gorseller/fatura-formu.png" alt="Fatura formu" width="49%"> <img src="gorseller/fatura-ciktisi.png" alt="Faturanın PDF çıktısı" width="49%">

### Stok

Stok miktarı ve ortalama maliyet, fatura kalemlerinden ve stok hareketlerinden hesaplanır. Sayım girilir, depolar arası aktarım yapılır, en az miktarın altına düşen ürünler uyarı verir.

![Stok listesi](gorseller/stok.png)

![Stok sayımı](gorseller/stok-hareketi.png)

### Kasa, banka, gelir ve gider

Nakit kasa, banka hesabı, POS ve kredi kartı bakiyeleri tek listede durur.

![Kasa ve banka hesapları](gorseller/kasa-banka.png)

Kira ve abonelik gibi düzenli ödemeler günü gelince listede bekler. Personel maaşları istenirse gidere katılır.

![Maaşların dahil edildiği gelir gider sayfası](gorseller/gelir-gider.png)

### Nakit Akışı

Açık çek, senet ve faturalar ile düzenli ödemeler vade ayına göre toplanır ve her ay sonunda ne kalacağı görünür.

![Nakit akışı](gorseller/nakit-akisi.png)

### Personel

Çalışanlar bölümlerine göre listelenir, istenirse kart görünümüne geçilir. Toplu zam yapılabilir.

![Personel listesi](gorseller/personel.png)

![Personel kartları](gorseller/personel-kart.png)

Kişinin sayfasında maaş durumu, avansları, izinleri ve dosyaları vardır. İSG eğitim belgesi ya da sağlık raporu gibi dosyalar kişiye eklenir. Program bordro, SGK ve vergi hesabı yapmaz.

<img src="gorseller/personel-kisi.png" alt="Kişinin dosyaları ve maaş durumu" width="49%"> <img src="gorseller/maas-odemeleri.png" alt="Bir ayın maaş ödemeleri" width="49%">

### Proje ve Maliyet

Fatura satırları, giderler, stok çıkışları ve maaş ödemeleri projelere yüzde ya da tutar olarak dağıtılır. Sayfa her projenin bütçesini, gelirini, maliyetini ve kârını gösterir.

![Projelerin bütçe ve kâr tablosu](gorseller/projeler.png)

Sözleşme kalemleri için aylık dönem kaydı açılır, kesinti ve teminat düşülür, kayıt ilgili faturaya bağlanır. Projeden vazgeçilirse silinir, gelir gider ve fatura kayıtları durur. Yakıt, bakım ve kira gibi araç giderleri Araçlar sekmesinden girilir, kilometre ya da saat yazılırsa projelere buna göre bölünür. Kredi taksitlerinde anapara, faiz ve masraf ayrı tutulur; ödenen taksit banka hareketiyle eşleştirilir.

<img src="gorseller/sozlesmeler.png" alt="Sözleşmelerin dönem kayıtları" width="49%"> <img src="gorseller/krediler.png" alt="Kredi taksit planı" width="49%">

![Araç giderleri](gorseller/araclar.png)

Barkod okuyucuyla sayım, depolar arası aktarım ve iade yapılır. Koli gibi birimlere çarpan verilir, etiket Code 39 olarak kaydedilir.

![Barkod listesi ve tarama](gorseller/barkod.png)

Fiş fotoğrafındaki firma, tarih, tutar ve KDV, Windows'un kendi metin tanıma özelliğiyle bilgisayarınızda okunur. Okunan değerler taslaktır. Emin olunmayan tutar boş kalır; ₺ simgesi rakama bitişikse ya da yazı çok küçükse elle yazmanız gerekir. Siz onaylamadan gider kaydı oluşmaz.

![Fişten hazırlanan gider taslağı](gorseller/fis.png)

### İçe aktarma

Banka ekstresi Excel ya da CSV dosyasından okunur. Program her satır için işlem ve firma önerir, daha önce girilmiş benzer hareketleri işaretler, açılış ve kapanış bakiyesini karşılaştırır. e-Fatura dosyaları ve hazır Excel listeleri de aynı sayfadan alınır.

![Banka ekstresinden gelen öneriler](gorseller/banka-ekstresi.png)

### Raporlar

KDV özeti, gelir ve gider, alacak, borç, firmalara satış, ürün satışları, maaş ve kalemsiz belgeler raporları PDF ya da Excel olarak kaydedilir. KDV özeti ön bilgidir, beyanname yerine geçmez.

<img src="gorseller/rapor-kdv.png" alt="KDV özeti raporu" width="49%"> <img src="gorseller/rapor-urun.png" alt="Ürün satışları raporu" width="49%">

### Çıktı şablonları

PDF ve Excel dosyalarının düzenini Ayarlar'daki "Çıktı şablonları" bölümünde siz belirlersiniz. Dosya adına başlık, şirket, dönem, tarih ve saat konabilir. Şirket adresi, telefon, vergi bilgisi, IBAN, sayfa numarası, imza yerleri ve sayfa altı yazısı tek tek açılıp kapatılır. Sağdaki önizleme yaptığınız değişikliği gösterir.

![Çıktı şablonunu düzenleme](gorseller/sablon.png)

Her sayfanın çıktısında yer alacak bölümler, Excel sekmeleri ve sütunlar ayrı ayrı seçilir.

![Şablonda bölüm ve sütun seçimi](gorseller/sablon-sutunlar.png)

Birden çok şablon saklanır, PDF ve Excel için farklı şablon kullanılabilir. Aşağıdaki belge yukarıdaki şablonla alındı. Şablon seçmezseniz çıktılar programın kendi düzeniyle hazırlanır.

![Şablonla hazırlanan PDF](gorseller/sablon-ciktisi.png)

### Dönem kilidi, müşavir paketi ve işlem geçmişi

Kapatılan ayın kayıtları düzenlenemez ve silinemez. Ayı yeniden açmak için gerekçe yazılır. Seçilen ayın belgeleri, banka hareketleri ve eksik listesi, mali müşavire verilmek üzere iki Excel dosyası ve bir PDF özetle tek ZIP dosyasında toplanır. Program bu dosyayı kendiliğinden göndermez.

İşlem geçmişi, hangi kaydın ne zaman ve kim tarafından eklendiğini, değiştirildiğini ya da silindiğini tutar ve içinde arama yapılır.

![Dönem kilidi, müşavir paketi ve işlem geçmişi](gorseller/donem-gecmis.png)

### Arama ve notlar

Ctrl+K ile açılan pencere firmaları, çekleri, ürünleri, hesapları ve personeli birlikte arar.

![Arama penceresi](gorseller/arama.png)

Notlara tarih ve etiket eklenir, etikete göre aranır. Günü gelen not Genel Bakış sayfasında görünür.

![Notlar ve etiketler](gorseller/notlar.png)

### Kurlar

Kur elle yazılır ya da düğmeyle güncellenir. Dört saatte bir kendiliğinden güncelleme isteğe bağlıdır.

![Kurlar](gorseller/kurlar.png)

### Ayarlar ve görünüm

Şirket bilgileri, açılışta görünecek logo, masaüstü kısayolu, yedek ve kayıt seçenekleri Ayarlar'dadır. Performans bölümü programın o anda kullandığı belleği gösterir.

<img src="gorseller/ayarlar.png" alt="Şirket ayarları" width="49%"> <img src="gorseller/performans.png" alt="Performans bölümü" width="49%">

Açık ve koyu görünüm vardır.

<img src="gorseller/koyu-gorunum.png" alt="Koyu görünümde Genel bakış" width="49%"> <img src="gorseller/notlar-koyu.png" alt="Koyu görünümde notlar" width="49%">

### Ekip ve İşlemler (deneme)

Bu bölüm deneme aşamasındadır, gerçek muhasebe işinde kullanmayın. Üyelere kendi paketleri verilir, üyelerin önerileri siz onaylayınca kayda geçer. e-Belge kuyruğu yalnız bilgisayarınızda çalışır: entegratöre ya da Gelir İdaresi'ne bağlanmaz, resmî belge üretmez.

![e-Belge kuyruğu denemesi](gorseller/deneme-kuyruk.png)

Kart tahsilatı, pazaryeri siparişi, defter, sabit kıymet, bordro ve üretim sekmeleri yalnız uydurma kayıtlı örnek şirkette açılır. Bunları görmek için [sürüm sayfasındaki](../../releases/latest) `Ornek-Sirket.zip` dosyasını indirin, içindekileri `Muhasebecim.exe` ile aynı klasöre çıkarın ve `Ornek-Sirket.cmd` dosyasını açın. Örnek şirketin parolası `denemesahibi2026`.

![Üretim denemesi](gorseller/deneme-uretim.png)

## Yedek

Program her gün otomatik yedek alır. Fotoğraf ve dosyaları da içeren tam yedek Ayarlar'dan alınır. Yedeğin bir kopyasını başka bir diskte saklayın.

![Veri klasörü ve yedek ayarları](gorseller/yedek.png)

## Tarayıcı sürümünden ya da eski sürümden geçiş

Tarayıcı sürümünden aldığınız yedeği "Yedekten yükle" ile açın. 0.14.0, veri dosyasını ilk kayıtta yeni biçime çevirir ve değiştirmeden önce eski dosyanın bir kopyasını aynı klasöre bırakır. 0.10.5 ve önceki sürümler yeni dosyayı açamaz. Geçmeden önce eski sürümde tam yedek alın.

## Lisans

Telif hakkı (c) 2026 lburak58. Kullanım koşulları [LICENSE](LICENSE) dosyasındadır. Programdaki açık kaynak kitaplıkların lisansları her sürümün yanındaki `UCUNCU-TARAF-LISANSLARI.txt` dosyasında yazılıdır.

<a href="https://slint.dev"><img src="https://raw.githubusercontent.com/slint-ui/slint/master/logo/MadeWithSlint-logo-whitebg.png" alt="Made with Slint" height="60"></a>
