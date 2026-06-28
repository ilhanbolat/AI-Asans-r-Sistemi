# AsansörTak 🛗

AsansörTak, asansör arıza ve bakım takibini tek bir merkezden yönetmeyi sağlayan web tabanlı bir sistemdir. Sahada hızlı arıza sorgulama, bakım planlaması ve anlık durum takibi özellikleriyle hem yöneticiler hem de saha teknisyenleri için özel olarak tasarlanmıştır.

## 🌟 Temel Özellikler 
* Anlık arıza kodu sorgulama: Sahada veya panelde arıza kodlarının anlamlarını (Örn: E55) saniyeler içinde öğrenin.
* Bakım geçmişi ve planlama: Tüm asansörlerin bakım geçmişini görüntüleyin ve gelecek bakımları kolayca planlayın.
* Teknisyen atama takibi: Hangi arızanın kime atandığını, çözüm adımlarını ve saha notlarını şeffaf bir şekilde izleyin.

## 👥 Kullanıcı Rolleri ve Modüller

### 1. Yönetim (Admin) Paneli
Yöneticiler, sistemdeki tüm asansör ağını ve teknisyen hareketlerini tek bir ekrandan kontrol edebilir.
* **Dashboard:** Özet istatistikler, teknisyen aktiviteleri ve son aktif arızalar tek ekranda sunulur.
* **Aktif Arızalar:** Atanan, incelenen veya açık durumdaki tüm arızalar detaylı bir tablo (arıza no, asansör, kod, teknisyen, durum) ile listelenir.
* **Asansörler:** Sistemdeki tüm asansörlerin bina, marka, model, kat ve seri numarası gibi donanım bilgileri barındırılır.
* **Bakım Kayıtları:** Geçmiş bakım verileri, asansör bazlı filtreleme imkanıyla sunulur ve teknisyenlerin girdiği yeni bakımlar anında yansır.

### 2. Teknisyen Paneli
Sahadaki teknisyenlerin işlerini hızlandırmak ve merkezle tam senkronize çalışmasını sağlamak için tasarlanmıştır.
* **Hızlı Arıza Sorgulama:** Teknisyenler karşılaştıkları hata kodlarını anında sorgulayabilir.
* **Atanan Arızalar:** Teknisyene atanan arızalar listelenir; durum güncellemeleri (Açık, İncelemede, Çözüldü) ve saha notları anında admin paneline iletilir.
* **Bakım Gir:** Yapılan işlemler, bakım türü (Aylık Rutin, Periyodik Kontrol vb.) ve bir sonraki bakım tarihi sisteme pratik şekilde kaydedilir.
* **Bakım Takvimi:** Yaklaşan, bu ay yapılacak ve gecikmiş bakımlar renk kodlarıyla takip edilir.

## 🛠️ Teknolojiler ve Altyapı
Sistem tamamen modern web standartları ile geliştirilmiş olup, arka planda veri yönetimi için özel JavaScript modülleri kullanır:
* **Arayüz & Tasarım:** HTML5, CSS3, Nunito Font Ailesi
* **Veri Yönetimi & Kimlik Doğrulama:** Vanilla JavaScript (`data.js`, `store.js`, `utils.js`, `auth.js`)

## 🚀 Kurulum ve Kullanım
1. Proje dosyalarını bir web sunucusuna (veya localhost'a) yükleyin.
2. Tarayıcınızda `index.html` dosyasını çalıştırın.
3. Aşağıdaki test hesapları ile rollere göre giriş yapabilirsiniz:
   * **Admin Hesabı** -> Kullanıcı Adı: `admin` | Şifre: `admin123`
   * **Teknisyen Hesabı** -> Kullanıcı Adı: `teknisyen` | Şifre: `tek123`
