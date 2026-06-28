// Sabit veri — tüm sayfalar bu dosyayı kullanır

const kullanicilar = {
  admin: { sifre: "admin123", rol: "admin", ad: "Sistem Yöneticisi" },
  teknisyen: { sifre: "tek123", rol: "teknisyen", ad: "Murat Demir" }
};

const varsayilanAsansorler = [
  { id: "A01", bina: "Merkez Plaza - A Blok", kat: 15, marka: "Otis", model: "Gen2", seriNo: "OT-2019-4421", durum: "aktif" },
  { id: "A02", bina: "Merkez Plaza - B Blok", kat: 15, marka: "Otis", model: "Gen2", seriNo: "OT-2019-4422", durum: "arizali" },
  { id: "B01", bina: "Güneş Rezidans", kat: 22, marka: "Schindler", model: "5500", seriNo: "SC-2020-8871", durum: "aktif" },
  { id: "C01", bina: "Yıldız AVM", kat: 5, marka: "Kone", model: "MonoSpace", seriNo: "KN-2018-3310", durum: "bakimda" },
  { id: "C02", bina: "Yıldız AVM", kat: 5, marka: "Kone", model: "MonoSpace", seriNo: "KN-2018-3311", durum: "aktif" },
];

const arizaKodlari = {
  E01: { ad: "Kapı açık kalma hatası", aciklama: "Kapı sensörü kapının kapalı olduğunu algılayamıyor. Sensör kirliliği veya arızası olabilir.", oncelik: "yuksek", adimlar: ["Kapı raylarını kontrol et", "Sensörü temizle", "Gerekirse sensörü değiştir"] },
  E05: { ad: "Aşırı yük algılandı", aciklama: "Kabin kapasitesi aşılmış veya yük sensörü yanlış değer okuyor.", oncelik: "orta", adimlar: ["Yolcuları kabin dışına al", "Yük hücresi kalibrasyonunu kontrol et"] },
  E12: { ad: "Motor aşırı ısınma", aciklama: "Motor sıcaklığı kritik seviyenin üzerine çıktı. Soğutma sistemi yetersiz olabilir.", oncelik: "kritik", adimlar: ["Asansörü durdur", "Makine dairesini havalandır", "Motoru soğumaya bırak", "Soğutma fanını kontrol et"] },
  E15: { ad: "Emniyet devresi açık", aciklama: "Emniyet zincirindeki bir veya birden fazla bileşen devreyi kesiyor.", oncelik: "kritik", adimlar: ["Tüm kapı kilitlerini kontrol et", "Tampon anahtarlarını kontrol et", "Pit anahtarını kontrol et", "Emniyet pabuçlarını kontrol et"] },
  E22: { ad: "Kat hizalama hatası", aciklama: "Kabin kat pozisyonunu doğru tespit edemiyor. Enkoder veya mıknatıs arızası.", oncelik: "orta", adimlar: ["Şaft mıknatıslarını kontrol et", "Enkoderi kontrol et", "Pozisyon sensörünü kalibre et"] },
  E30: { ad: "İletişim hatası (CAN bus)", aciklama: "Kumanda kartı ile frekans konvertörü arasında iletişim kesildi.", oncelik: "yuksek", adimlar: ["Kablo bağlantılarını kontrol et", "Frekans konvertörünü resetle", "CAN hattı terminasyonunu kontrol et"] },
  E44: { ad: "Pil yedek güç hatası", aciklama: "Yedek güç bataryası şarj olmuyor veya kapasitesi düştü.", oncelik: "dusuk", adimlar: ["Batarya voltajını ölç", "Şarj kartını kontrol et", "Bataryayı değiştir"] },
  E55: { ad: "Frekans konvertörü arızası", aciklama: "Sürücü ünitesi hata verdi. Aşırı akım, gerilim dalgalanması veya iç bileşen arızası olabilir.", oncelik: "kritik", adimlar: ["Asansörü durdur", "Konvertör hata kodunu oku (LCD ekrandan)", "Giriş gerilimini ölç (380V olmalı)", "Konvertörü resetle ve test et", "Sorun devam ederse konvertörü değiştir"] },
  E61: { ad: "Makina dairesi aydınlatma arızası", aciklama: "Makine dairesi aydınlatması çalışmıyor.", oncelik: "dusuk", adimlar: ["Ampulü kontrol et", "Sigortayı kontrol et"] },
  E77: { ad: "Tampon kontrol arızası", aciklama: "Pit tamponları doğru konumda değil veya tampon anahtarı çalışmıyor.", oncelik: "yuksek", adimlar: ["Pit'e in", "Tamponların konumunu kontrol et", "Tampon anahtarını test et"] },
};

const varsayilanAktifArizalar = [
  { id: "ARZ001", asansorId: "A02", kod: "E55", tarih: "2025-06-20 09:14", teknisyen: "Murat Demir", durum: "acik", notlar: "Konvertör resetlendi, tekrar verdi." },
  { id: "ARZ002", asansorId: "C01", kod: "E22", tarih: "2025-06-22 14:30", teknisyen: "Ali Kaya", durum: "incelemede", notlar: "Şaft mıknatısı kontrol edildi, enkoder şüpheli." },
  { id: "ARZ003", asansorId: "B01", kod: "E44", tarih: "2025-06-24 11:05", teknisyen: "Murat Demir", durum: "acik", notlar: "" },
];

const varsayilanBakimlar = [
  { id: "BAK001", asansorId: "A01", tarih: "2025-05-10", tur: "Aylık Rutin", teknisyen: "Ali Kaya", yapilan: "Makara yağlama, kapı rayları temizlendi, emniyet testi yapıldı.", sonraki: "2025-06-10" },
  { id: "BAK002", asansorId: "A01", tarih: "2025-04-08", tur: "Aylık Rutin", teknisyen: "Ali Kaya", yapilan: "Genel kontrol, motor sıcaklık ölçümü normal.", sonraki: "2025-05-08" },
  { id: "BAK003", asansorId: "A02", tarih: "2025-05-15", tur: "Aylık Rutin", teknisyen: "Murat Demir", yapilan: "Kapı sensörü temizlendi, yağlama yapıldı.", sonraki: "2025-06-15" },
  { id: "BAK004", asansorId: "B01", tarih: "2025-06-01", tur: "Üç Aylık Kapsamlı", teknisyen: "Murat Demir", yapilan: "Halatlar ölçüldü, frenler ayarlandı, yük testi yapıldı.", sonraki: "2025-09-01" },
  { id: "BAK005", asansorId: "C01", tarih: "2025-05-20", tur: "Aylık Rutin", teknisyen: "Ali Kaya", yapilan: "Pit kontrolü, yağlama, emniyet devresi testi.", sonraki: "2025-06-20" },
  { id: "BAK006", asansorId: "C02", tarih: "2025-06-05", tur: "Aylık Rutin", teknisyen: "Ali Kaya", yapilan: "Genel kontrol normal, temizlik yapıldı.", sonraki: "2025-07-05" },
  { id: "BAK007", asansorId: "A01", tarih: "2025-06-12", tur: "Aylık Rutin", teknisyen: "Murat Demir", yapilan: "Kapı kalibrasyonu, yağlama, sinyalizasyon kontrolü.", sonraki: "2025-07-12" },
];
