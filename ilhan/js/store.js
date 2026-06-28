// Admin ↔ Teknisyen senkronizasyonu (localStorage)

const STORE_KEY = "asansortak_sync";

let asansorler = [];
let aktifArizalar = [];
let bakimlar = [];
let aktiviteler = [];

function storeOku() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch {
    return {};
  }
}

function storeKaydet(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

function veriYukle() {
  const kayit = storeOku();

  asansorler = varsayilanAsansorler.map(a => ({
    ...a,
    ...(kayit.asansorGuncellemeler?.[a.id] || {}),
  }));

  aktifArizalar = varsayilanAktifArizalar.map(a => ({
    ...a,
    ...(kayit.arizaGuncellemeler?.[a.id] || {}),
  }));

  bakimlar = [
    ...varsayilanBakimlar,
    ...(kayit.ekBakimlar || []),
  ];

  aktiviteler = kayit.aktiviteler || [];
}

function acikArizalar() {
  return aktifArizalar.filter(a => a.durum !== "cozuldu");
}

function sonrakiBakimHesapla(tarih, tur) {
  const d = new Date(tarih);
  if (tur.includes("Üç Aylık")) d.setMonth(d.getMonth() + 3);
  else d.setMonth(d.getMonth() + 1);
  return d.toISOString().slice(0, 10);
}

function yeniBakimId() {
  const nums = bakimlar.map(b => parseInt(b.id.replace("BAK", ""), 10) || 0);
  const max = nums.length ? Math.max(...nums) : 0;
  return "BAK" + String(max + 1).padStart(3, "0");
}

function aktiviteEkle(tip, mesaj, teknisyen, hedefId) {
  const simdi = new Date();
  aktiviteler.unshift({
    id: "AKT" + Date.now(),
    tarih: simdi.toLocaleString("tr-TR"),
    tip,
    mesaj,
    teknisyen,
    hedefId,
  });
  if (aktiviteler.length > 50) aktiviteler.length = 50;
}

function bakimEkle(form) {
  const kayit = storeOku();
  kayit.ekBakimlar = kayit.ekBakimlar || [];

  const yeniKayit = {
    id: yeniBakimId(),
    asansorId: form.asansorId,
    tarih: form.tarih,
    tur: form.tur,
    teknisyen: form.teknisyen,
    yapilan: form.yapilan,
    sonraki: form.sonraki || sonrakiBakimHesapla(form.tarih, form.tur),
    yeni: true,
    eklenme: new Date().toISOString(),
  };

  kayit.ekBakimlar.push(yeniKayit);

  // Bakım yapılan asansör bakımda/arızalıysa aktife al
  const asansor = asansorler.find(a => a.id === form.asansorId);
  if (asansor && (asansor.durum === "bakimda" || asansor.durum === "arizali")) {
    kayit.asansorGuncellemeler = kayit.asansorGuncellemeler || {};
    kayit.asansorGuncellemeler[form.asansorId] = {
      ...kayit.asansorGuncellemeler[form.asansorId],
      durum: "aktif",
    };
    aktiviteEkle("asansor", `${form.asansorId} durumu "Aktif" olarak güncellendi (bakım sonrası)`, form.teknisyen, form.asansorId);
  }

  aktiviteEkle("bakim", `${form.asansorId} için bakım kaydı girildi: ${form.tur}`, form.teknisyen, yeniKayit.id);

  kayit.aktiviteler = aktiviteler;
  storeKaydet(kayit);
  veriYukle();
  return yeniKayit;
}

function arizaGuncelle(arizaId, guncelleme, teknisyenAd) {
  const kayit = storeOku();
  kayit.arizaGuncellemeler = kayit.arizaGuncellemeler || {};
  const mevcut = kayit.arizaGuncellemeler[arizaId] || {};
  kayit.arizaGuncellemeler[arizaId] = { ...mevcut, ...guncelleme };

  const ariza = aktifArizalar.find(a => a.id === arizaId);
  const asansorId = ariza?.asansorId;

  if (guncelleme.durum === "cozuldu" && asansorId) {
    kayit.asansorGuncellemeler = kayit.asansorGuncellemeler || {};
    kayit.asansorGuncellemeler[asansorId] = {
      ...kayit.asansorGuncellemeler[asansorId],
      durum: "aktif",
    };
    aktiviteEkle("ariza", `${arizaId} çözüldü — ${asansorId} aktife alındı`, teknisyenAd, arizaId);
  } else if (guncelleme.durum === "incelemede") {
    aktiviteEkle("ariza", `${arizaId} "İncelemede" olarak güncellendi`, teknisyenAd, arizaId);
  } else if (guncelleme.notlar) {
    aktiviteEkle("ariza", `${arizaId} notu güncellendi`, teknisyenAd, arizaId);
  }

  kayit.aktiviteler = aktiviteler;
  storeKaydet(kayit);
  veriYukle();
}

function asansorDurumGuncelle(asansorId, durum, teknisyenAd) {
  const kayit = storeOku();
  kayit.asansorGuncellemeler = kayit.asansorGuncellemeler || {};
  kayit.asansorGuncellemeler[asansorId] = {
    ...kayit.asansorGuncellemeler[asansorId],
    durum,
  };
  aktiviteEkle("asansor", `${asansorId} durumu "${durum}" olarak güncellendi`, teknisyenAd, asansorId);
  kayit.aktiviteler = aktiviteler;
  storeKaydet(kayit);
  veriYukle();
}

veriYukle();
