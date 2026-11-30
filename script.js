// ---------- Yardımcı fonksiyonlar ----------

// "3:45" -> 225 saniye
function saniyeyeCevir(sure) {
  const parca = sure.split(":");
  return Number(parca[0]) * 60 + Number(parca[1]);
}

// 225 saniye -> "3:45"
function sureYaz(saniye) {
  const dk = Math.floor(saniye / 60);
  const sn = saniye % 60;
  return dk + ":" + (sn < 10 ? "0" + sn : sn);
}

// Bir albümün toplam süresi
function toplamSure(album) {
  let toplam = 0;
  album.sarkilar.forEach(function (s) {
    toplam += saniyeyeCevir(s.sure);
  });
  return sureYaz(toplam);
}

// Albüm kapağı (resim yerine renkli kutu)
function kapakHTML(album) {
  return '<div class="kapak" style="background:' + album.renk + '">' + album.ad + "</div>";
}


// ---------- 1) LİSTE SAYFASI (index.html) ----------
const albumListesi = document.getElementById("albumListesi");

if (albumListesi) {
  const arama = document.getElementById("arama");

  function albumleriGoster(filtre) {
    albumListesi.innerHTML = "";
    const aranan = filtre.toLowerCase();

    albumler.forEach(function (album) {
      const eslesti =
        album.ad.toLowerCase().includes(aranan) ||
        album.sanatci.toLowerCase().includes(aranan);

      if (eslesti) {
        // Albüm id'si URL ile detay sayfasına taşınır
        albumListesi.innerHTML +=
          '<a class="kart" href="album.html?id=' + album.id + '">' +
          kapakHTML(album) +
          "<h3>" + album.ad + "</h3>" +
          "<p>" + album.sanatci + " · " + album.yil + "</p>" +
          "</a>";
      }
    });

    if (albumListesi.innerHTML === "") {
      albumListesi.innerHTML = '<p class="bos">Sonuç bulunamadı.</p>';
    }
  }

  albumleriGoster("");
  arama.addEventListener("input", function () {
    albumleriGoster(arama.value);
  });
}


// ---------- 2) DETAY SAYFASI (album.html) ----------
const albumDetay = document.getElementById("albumDetay");

if (albumDetay) {
  // URL'den id'yi al: album.html?id=3
  const parametreler = new URLSearchParams(window.location.search);
  const id = Number(parametreler.get("id"));
  const album = albumler.find(function (a) { return a.id === id; });

  if (!album) {
    albumDetay.innerHTML = '<p class="bos">Albüm bulunamadı. <a href="index.html">Listeye dön</a></p>';
  } else {
    document.title = album.ad + " - Müzik Arşivi";

    let satirlar = "";
    album.sarkilar.forEach(function (s, i) {
      satirlar +=
        '<tr id="satir' + i + '">' +
        '<td><button class="cal" data-sira="' + i + '">▶</button></td>' +
        "<td>" + (i + 1) + "</td><td>" + s.ad + "</td><td>" + s.sure + "</td></tr>";
    });

    albumDetay.innerHTML =
      '<div class="detay-ust">' +
        kapakHTML(album) +
        "<div>" +
          "<h1>" + album.ad + "</h1>" +
          '<p class="sanatci">' + album.sanatci + "</p>" +
          "<p><b>Yıl:</b> " + album.yil + "</p>" +
          "<p><b>Tür:</b> " + album.tur + "</p>" +
          "<p><b>Şarkı sayısı:</b> " + album.sarkilar.length + "</p>" +
          "<p><b>Toplam süre:</b> " + toplamSure(album) + "</p>" +
          "<p>" + album.aciklama + "</p>" +
          // Albüm adı form sayfasına URL ile taşınır
          '<a class="buton" href="oner.html?benzer=' + encodeURIComponent(album.ad) + '">Buna benzer albüm öner</a>' +
        "</div>" +
      "</div>" +
      "<h2>Şarkılar</h2>" +
      // Müzik çalar: YouTube videosu <iframe> içinde açılır
      '<div class="oynatici">' +
        '<p id="calan">Dinlemek için bir şarkının ▶ butonuna basın.</p>' +
        '<iframe id="video" allow="autoplay; encrypted-media" allowfullscreen></iframe>' +
      "</div>" +
      "<table><thead><tr><th>Dinle</th><th>#</th><th>Şarkı</th><th>Süre</th></tr></thead>" +
      "<tbody>" + satirlar + "</tbody></table>";

    const video = document.getElementById("video");
    const calan = document.getElementById("calan");
    let calanSira = -1;

    function sarkiCal(sira) {
      // Önceki satırın vurgusunu kaldır, yenisini vurgula
      if (calanSira >= 0) document.getElementById("satir" + calanSira).classList.remove("caliyor");
      calanSira = sira;
      document.getElementById("satir" + sira).classList.add("caliyor");

      // Şarkının YouTube videosunu otomatik başlat
      video.src = "https://www.youtube.com/embed/" + album.sarkilar[sira].youtube + "?autoplay=1";
      video.style.display = "block";
      calan.textContent = "Şimdi çalıyor: " + album.sarkilar[sira].ad + " - " + album.sanatci;
    }

    // ▶ butonlarına tıklanınca o şarkıyı çal
    document.querySelectorAll(".cal").forEach(function (buton) {
      buton.addEventListener("click", function () {
        sarkiCal(Number(buton.dataset.sira));
      });
    });
  }
}


// ---------- 3) FORM SAYFASI (oner.html) ----------
const oneriFormu = document.getElementById("oneriFormu");

if (oneriFormu) {
  // Detay sayfasından gelen albüm adını göster
  const benzer = new URLSearchParams(window.location.search).get("benzer");
  if (benzer) {
    document.getElementById("benzerBilgi").textContent =
      '"' + benzer + '" albümüne benzer bir albüm öneriyorsunuz.';
  }

  // Bir alanın altına hata mesajı yazar
  function hataGoster(alanId, mesaj) {
    document.getElementById(alanId + "Hata").textContent = mesaj;
    document.getElementById(alanId).classList.toggle("hatali", mesaj !== "");
  }

  oneriFormu.addEventListener("submit", function (olay) {
    olay.preventDefault(); // sayfanın yenilenmesini engelle

    const adSoyad = document.getElementById("adSoyad").value.trim();
    const eposta = document.getElementById("eposta").value.trim();
    const albumAdi = document.getElementById("albumAdi").value.trim();
    const sanatci = document.getElementById("sanatci").value.trim();
    const yil = document.getElementById("yil").value.trim();
    const tur = document.getElementById("tur").value;
    const onay = document.getElementById("onay").checked;

    let gecerli = true;

    // Ad soyad: en az 3 karakter
    if (adSoyad.length < 3) {
      hataGoster("adSoyad", "Ad soyad en az 3 karakter olmalı.");
      gecerli = false;
    } else hataGoster("adSoyad", "");

    // E-posta: basit format kontrolü
    const epostaKalibi = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!epostaKalibi.test(eposta)) {
      hataGoster("eposta", "Geçerli bir e-posta adresi girin.");
      gecerli = false;
    } else hataGoster("eposta", "");

    // Albüm adı ve sanatçı boş olamaz
    if (albumAdi === "") {
      hataGoster("albumAdi", "Albüm adı boş bırakılamaz.");
      gecerli = false;
    } else hataGoster("albumAdi", "");

    if (sanatci === "") {
      hataGoster("sanatci", "Sanatçı adı boş bırakılamaz.");
      gecerli = false;
    } else hataGoster("sanatci", "");

    // Yıl: 1900 ile bu yıl arasında
    const buYil = new Date().getFullYear();
    if (yil === "" || Number(yil) < 1900 || Number(yil) > buYil) {
      hataGoster("yil", "Yıl 1900 ile " + buYil + " arasında olmalı.");
      gecerli = false;
    } else hataGoster("yil", "");

    // Tür seçilmeli
    if (tur === "") {
      hataGoster("tur", "Lütfen bir tür seçin.");
      gecerli = false;
    } else hataGoster("tur", "");

    // Onay kutusu işaretlenmeli
    if (!onay) {
      hataGoster("onay", "Devam etmek için onay vermelisiniz.");
      gecerli = false;
    } else hataGoster("onay", "");

    const sonuc = document.getElementById("sonuc");

    if (gecerli) {
      sonuc.className = "sonuc basarili";
      sonuc.innerHTML =
        "Teşekkürler <b>" + adSoyad + "</b>! <b>" + albumAdi + "</b> (" + sanatci + ", " + yil +
        ") önerin alındı.";
      oneriFormu.reset();
    } else {
      sonuc.className = "sonuc hata";
      sonuc.textContent = "Lütfen işaretli alanları düzeltin.";
    }
  });
}


// ---------- 4) TABLO SAYFASI (sarkilar.html) ----------
const sarkiTablosu = document.getElementById("sarkiTablosu");

if (sarkiTablosu) {
  const albumSecimi = document.getElementById("albumSecimi");
  const ozet = document.getElementById("ozet");

  // Açılır listeye albümleri ekle
  albumler.forEach(function (album) {
    albumSecimi.innerHTML += '<option value="' + album.id + '">' + album.ad + "</option>";
  });

  function tabloyuDoldur(secilenId) {
    let satirlar = "";
    let sira = 0;
    let toplam = 0;

    albumler.forEach(function (album) {
      if (secilenId !== "hepsi" && album.id !== Number(secilenId)) return;

      album.sarkilar.forEach(function (s) {
        sira++;
        toplam += saniyeyeCevir(s.sure);
        satirlar +=
          "<tr>" +
          "<td>" + sira + "</td>" +
          "<td>" + s.ad + "</td>" +
          '<td><a href="album.html?id=' + album.id + '">' + album.ad + "</a></td>" +
          "<td>" + album.sanatci + "</td>" +
          "<td>" + album.yil + "</td>" +
          "<td>" + s.sure + "</td>" +
          "</tr>";
      });
    });

    sarkiTablosu.innerHTML = satirlar;
    ozet.textContent = sira + " şarkı · Toplam süre: " + sureYaz(toplam);
  }

  tabloyuDoldur("hepsi");
  albumSecimi.addEventListener("change", function () {
    tabloyuDoldur(albumSecimi.value);
  });
}
