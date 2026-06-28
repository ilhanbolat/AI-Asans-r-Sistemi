// Ortak yardımcı fonksiyonlar

function asansorBul(id) {
  return asansorler.find(a => a.id === id);
}

function oncelikBadge(oncelik) {
  const etiketler = { kritik: "Kritik", yuksek: "Yüksek", orta: "Orta", dusuk: "Düşük" };
  return `<span class="badge badge-${oncelik}">${etiketler[oncelik] || oncelik}</span>`;
}

function durumBadge(durum) {
  const etiketler = {
    acik: "Açık", incelemede: "İncelemede", cozuldu: "Çözüldü",
    aktif: "Aktif", arizali: "Arızalı", bakimda: "Bakımda"
  };
  return `<span class="badge badge-${durum}">${etiketler[durum] || durum}</span>`;
}

function yeniBadge() {
  return `<span class="badge badge-yeni">Yeni</span>`;
}

function aktiviteIkon(tip) {
  return { bakim: "🔧", ariza: "🚨", asansor: "🛗" }[tip] || "📌";
}

function aktiviteListesiHTML(limit = 8) {
  if (!aktiviteler.length) {
    return `<div class="bos-mesaj">Henüz teknisyen aktivitesi yok.</div>`;
  }
  return aktiviteler.slice(0, limit).map(a => `
    <div class="aktivite-item">
      <div class="aktivite-ikon">${aktiviteIkon(a.tip)}</div>
      <div class="aktivite-metin">
        <div>${a.mesaj}</div>
        <div class="aktivite-alt">${a.teknisyen} · ${a.tarih}</div>
      </div>
    </div>`).join("");
}

function basariMesaji(elId, mesaj) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = `<div class="basari-kutu">${mesaj}</div>`;
  setTimeout(() => { el.innerHTML = ""; }, 4000);
}

function arizaSonucHTML(kod, bilgi) {
  const adimlar = bilgi.adimlar.map((a, i) => `<li>${i + 1}. ${a}</li>`).join("");
  return `
    <div class="sonuc-kart">
      <div class="sonuc-kod">${kod}</div>
      <div class="sonuc-ad">${bilgi.ad}</div>
      <p class="sonuc-aciklama">${bilgi.aciklama}</p>
      ${oncelikBadge(bilgi.oncelik)}
      <h4 style="margin-top:16px;font-size:.9rem;">Çözüm Adımları</h4>
      <ol class="adim-listesi">${adimlar}</ol>
    </div>`;
}

function tarihRengi(tarih) {
  const bugun = new Date();
  bugun.setHours(0, 0, 0, 0);
  const hedef = new Date(tarih);
  hedef.setHours(0, 0, 0, 0);

  if (hedef < bugun) return "gecikti";

  const buAy = bugun.getMonth();
  const buYil = bugun.getFullYear();
  if (hedef.getMonth() === buAy && hedef.getFullYear() === buYil) return "bu-ay";

  return "normal";
}

function sonrakiBakimHTML(tarih) {
  if (tarihRengi(tarih) === "gecikti") {
    return `<span class="tarih-gecikti">${tarih}</span> <span class="badge badge-gecikti">Gecikmiş!</span>`;
  }
  return tarih;
}

function arizaSorgula(inputId, sonucId) {
  const kod = document.getElementById(inputId).value.trim().toUpperCase();
  const el = document.getElementById(sonucId);
  if (!kod) { el.innerHTML = ""; return; }

  const bilgi = arizaKodlari[kod];
  el.innerHTML = bilgi
    ? arizaSonucHTML(kod, bilgi)
    : `<div class="uyari-kutu">Bu kod sistemde tanımlı değil.</div>`;
}

function toggleSidebar() {
  document.querySelector(".sidebar")?.classList.toggle("acik");
}

function ozetSayilari() {
  return {
    toplam: asansorler.length,
    aktif: asansorler.filter(a => a.durum === "aktif").length,
    arizali: asansorler.filter(a => a.durum === "arizali").length,
    bakimda: asansorler.filter(a => a.durum === "bakimda").length,
  };
}

function ozetGridHTML() {
  const s = ozetSayilari();
  return `
    <div class="ozet-kart">
      <div class="ozet-ikon ikon-mavi">🛗</div>
      <div><div class="ozet-sayi sayi-mavi">${s.toplam}</div><div class="ozet-etiket">Toplam Asansör</div></div>
    </div>
    <div class="ozet-kart">
      <div class="ozet-ikon ikon-yesil">✅</div>
      <div><div class="ozet-sayi sayi-yesil">${s.aktif}</div><div class="ozet-etiket">Aktif</div></div>
    </div>
    <div class="ozet-kart">
      <div class="ozet-ikon ikon-kirmizi">🔴</div>
      <div><div class="ozet-sayi sayi-kirmizi">${s.arizali}</div><div class="ozet-etiket">Arızalı</div></div>
    </div>
    <div class="ozet-kart">
      <div class="ozet-ikon ikon-sari">🔧</div>
      <div><div class="ozet-sayi sayi-sari">${s.bakimda}</div><div class="ozet-etiket">Bakımda</div></div>
    </div>`;
}
