// Oturum yönetimi — sayfalar arası geçiş için sessionStorage

function girisYap() {
  const adInput = document.getElementById("kullaniciAdi");
  const sifreInput = document.getElementById("sifre");
  const hataEl = document.getElementById("hataMesaji");

  const ad = adInput.value.trim().toLowerCase();
  const sifre = sifreInput.value;

  const kullanici = kullanicilar[ad];

  if (!kullanici || kullanici.sifre !== sifre) {
    hataEl.textContent = "Kullanıcı adı veya şifre hatalı.";
    hataEl.classList.add("goster");
    return;
  }

  sessionStorage.setItem("oturum", JSON.stringify({
    kullaniciAdi: ad,
    rol: kullanici.rol,
    ad: kullanici.ad
  }));

  if (kullanici.rol === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "teknisyen.html";
  }
}

function cikisYap() {
  sessionStorage.removeItem("oturum");
  window.location.href = "index.html";
}

function oturumAl() {
  try {
    return JSON.parse(sessionStorage.getItem("oturum"));
  } catch {
    return null;
  }
}

function oturumKontrol(rol) {
  const oturum = oturumAl();
  if (!oturum || oturum.rol !== rol) {
    window.location.href = "index.html";
    return null;
  }
  return oturum;
}

function sidebarDoldur(aktifSayfa, rol) {
  const oturum = oturumAl();
  if (!oturum) return;

  const kullaniciEl = document.getElementById("sidebarKullanici");
  if (kullaniciEl) kullaniciEl.textContent = oturum.ad;

  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.dataset.sayfa === aktifSayfa) link.classList.add("aktif");
  });
}
