# Muhasebecim

Muhasebecim, küçük şirketlerin çek ve senetlerini, cari hesaplarını, faturalarını, stoklarını, kasasını ve personelini takip ettiği bir ön muhasebe programıdır. Windows'ta çalışır, tek bir dosyadır. Kurulum ve üyelik istemez, kayıtlar bilgisayarınızda kalır.

### [Muhasebecim'i indir (Windows, 22 MB)](https://github.com/lburak58/Muhasebecim-Windows/releases/latest/download/Muhasebecim.exe)

Sürüm notları ve önceki sürümler [sürümler sayfasında](https://github.com/lburak58/Muhasebecim-Windows/releases).

![Genel bakış sayfası](gorseller/genel-bakis.png)

Bu sayfadaki görüntülerde yer alan firmalar, kişiler, tutarlar ve hesap numaraları uydurmadır.

## Başlarken

1. `Muhasebecim.exe` dosyasını indirip kalıcı bir klasöre koyun.
2. Dosyayı açın. Windows "Bilgisayarınız korundu" uyarısı verirse "Ek bilgi", ardından "Yine de çalıştır" düğmesine basın. Programda ücretli bir yayıncı sertifikası olmadığı için bu uyarı çıkabilir.
3. Ayarlar sayfasında şirket bilgilerinizi yazın. Aynı yerden masaüstü kısayolu oluşturabilirsiniz.

Kayıtlar Belgeler içindeki `Muhasebecim` klasöründe durur. Klasör Ayarlar'dan değiştirilir. Program 64 bit Windows 11'de denendi.

## Çek ve senet

Alınan ve verilen çekler ile senetler vade ya da verilme tarihine göre aylara ayrılır. Durum satırdan değiştirilir, kısmi tahsilat ve ödeme girilir, evrakın fotoğrafı eklenir. Seçilen çekler için bordro PDF'i hazırlanır, vadeler takvim dosyasına aktarılır.

![Çek ve senet listesi](gorseller/cek-senet.png)

## Cari hesaplar

Her firmanın borcu, alacağı ve bakiyesi hesap ekstresinde görünür. Tahsilat ya da ödeme seçilen faturalara dağıtılır, artan tutar avans olarak tutulabilir. Dövizli hesaplar kendi para biriminde izlenir. Mutabakat mektubu ve ödeme hatırlatması aynı sayfadan hazırlanır.

![Bir firmanın hesap ekstresi](gorseller/cari-ekstre.png)

## Fatura, teklif ve stok

Satış ve alış faturaları, iadeler, teklifler, siparişler ve irsaliyeler kalemleriyle girilir. Stok bu kalemlerden hesaplanır, depolar arası aktarım ve sayım yapılır. Program e-Fatura kesmez; elinizdeki e-Fatura dosyasını okuyup kayda çevirir.

![Satış faturaları](gorseller/faturalar.png)

## Kasa, banka ve nakit akışı

Kasa, banka hesabı ve kredi kartı bakiyeleri tek listede durur. Banka ekstresi Excel ya da CSV dosyasından okunur ve ekstre bakiyesiyle karşılaştırılır. Nakit akışı, açık çek, senet ve faturaları vade ayına göre toplayıp her ay sonunda ne kalacağını gösterir.

![Nakit akışı](gorseller/nakit-akisi.png)

## Personel

Çalışanlar bölümlerine göre listelenir. Maaş ödemeleri, avanslar, izinler ve kişiye ait dosyalar tutulur. Program bordro, SGK ve vergi hesabı yapmaz.

![Personel listesi](gorseller/personel.png)

## Notlar

Notlara tarih ve etiket eklenir, etikete göre aranır. Açık ve koyu görünüm vardır.

![Koyu görünümde notlar](gorseller/notlar-koyu.png)

## Raporlar ve çıktılar

KDV özeti, gelir ve gider, firmalara satış ve ürün satışları raporları PDF ya da Excel olarak kaydedilir. KDV özeti ön bilgidir, beyanname yerine geçmez.

## Kayıtlarınızın güvenliği

- Kayıtlar hiçbir sunucuya gönderilmez. Program internete yalnız döviz kuru almak için bağlanır; otomatik kur güncellemesi kapalı gelir. WhatsApp hatırlatması seçerseniz mesaj tarayıcınızda açılır, göndermek size kalır.
- Parola koyarsanız kayıtlar AES-256 ile şifrelenir. Unutulan parola kurtarılamaz.
- "Çıkış yap" düğmesi kayıtları kapatır ve parola ekranına döner.
- Program her gün otomatik yedek alır. Fotoğraf ve dosyaları da içeren tam yedek Ayarlar'dan alınır. Yedeğin bir kopyasını başka bir diskte saklayın.
- Program açılırken kendi dosyasının imzasını denetler, değiştirilmiş bir kopya açılmaz.

## Tarayıcı sürümünden ya da eski sürümden geçiş

Tarayıcı sürümünden aldığınız yedeği "Yedekten yükle" ile açın. 0.3.2 veri dosyasını ilk kayıtta yeni biçime çevirir ve eski sürümler bu dosyayı açamaz. Geçmeden önce eski sürümde tam yedek alın.

## Lisans

Telif hakkı (c) 2026 lburak58. Kullanım koşulları [LICENSE](LICENSE) dosyasındadır. Programdaki açık kaynak kitaplıkların lisansları her sürümün yanındaki `UCUNCU-TARAF-LISANSLARI.txt` dosyasında yazılıdır.

<a href="https://slint.dev"><img src="https://raw.githubusercontent.com/slint-ui/slint/master/logo/MadeWithSlint-logo-whitebg.png" alt="Made with Slint" height="60"></a>
