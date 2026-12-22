/* =========================================================
   İLK AY HEDİYESİ — KİŞİSELLEŞTİRME ALANI
   1) Buluşma tarihini YYYY-AA-GG şeklinde gir.
   2) Fotoğrafları assets/photos klasörüne ekle ve aşağıdaki
      galleryPhotos listesine dosya adlarını yaz.
   3) Müziği assets/music.mp3 adıyla ekle.
   ========================================================= */

const CONFIG = {
  // Örnek: "2027-02-14T18:00:00". Henüz tarih belli değilse boş bırak.
  meetingDate: "2027-01-05T12:00:00",
  // Örnek: ["foto1.jpg", "foto2.jpg", "foto3.jpg"]
  galleryPhotos: [
    "01-yanyana.webp",
    "02-gulusun.webp",
    "03-biz-ve-minikler.webp",
    "04-okey-masasi.webp",
    "05-okey-selfie.webp",
    "06-aile-kare.webp",
    "07-kalp-pozu.webp"
  ],
  // İstersen son sürpriz mesajını buradan değiştir.
  surpriseMessage: ""
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function createStars() {
  const layer = $("#starLayer");
  if (!layer) return;
  for (let i = 0; i < 75; i++) {
    const star = document.createElement("i");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${2 + Math.random() * 4}s`;
    if (Math.random() > .8) {
      star.style.width = "3px";
      star.style.height = "3px";
    }
    layer.appendChild(star);
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("visible");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  const close = $(".modal-close", modal);
  if (close) close.focus();
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("visible");
  modal.setAttribute("aria-hidden", "true");
  if (!$(".modal.visible")) document.body.classList.remove("modal-open");
}

function setupLetter() {
  const button = $("#openLetter");
  button?.addEventListener("click", () => {
    button.classList.add("opening");
    window.setTimeout(() => openModal("letterModal"), 450);
  });
}

function setupModals() {
  $$("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
      const which = button.dataset.close;
      const modalId = which === "letter" ? "letterModal" : which === "future" ? "futureModal" : "surpriseModal";
      closeModal(modalId);
    });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal("letterModal");
      closeModal("surpriseModal");
      closeModal("futureModal");
      closeLightbox();
    }
  });
}

function setupSurprise() {
  $("#secretButton")?.addEventListener("click", () => {
    if (CONFIG.surpriseMessage.trim()) {
      const p = $(".surprise-paper p");
      if (p) p.textContent = CONFIG.surpriseMessage;
    }
    openModal("surpriseModal");
  });
}

function setupMusic() {
  const audio = $("#backgroundMusic");
  const toggle = $("#musicToggle");
  const label = $("#musicLabel");
  if (!audio || !toggle) return;
  toggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        toggle.setAttribute("aria-pressed", "true");
        label.textContent = "Müzik çalıyor";
      } catch {
        showToast("Önce assets klasörüne music.mp3 dosyası eklemelisin.");
      }
    } else {
      audio.pause();
      toggle.setAttribute("aria-pressed", "false");
      label.textContent = "Müziği başlat";
    }
  });
}

function setupCountdown() {
  const note = $("#countdownNote");
  if (!CONFIG.meetingDate) return;
  const target = new Date(CONFIG.meetingDate);
  if (Number.isNaN(target.getTime())) {
    note.textContent = "Tarih biçimini kontrol et: YYYY-AA-GGTHH:DD:SS";
    return;
  }
  note.textContent = `Buluşma gününüz: ${target.toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "short" })}`;
  const update = () => {
    let diff = target.getTime() - Date.now();
    if (diff <= 0) {
      $("#countdownDisplay").innerHTML = '<div class="time-box reunion"><strong>♥</strong><span>BUGÜNÜNÜZ</span></div>';
      note.textContent = "Beklediğiniz gün geldi. Birbirinize sımsıkı sarılın! ♥";
      return;
    }
    const units = [
      ["days", 86400000], ["hours", 3600000], ["minutes", 60000], ["seconds", 1000]
    ];
    units.forEach(([id, size]) => {
      const value = Math.floor(diff / size);
      const el = document.getElementById(id);
      if (el) el.textContent = String(id === "days" ? value : value % (id === "hours" ? 24 : 60)).padStart(2, "0");
      diff -= value * size;
    });
  };
  update();
  window.setInterval(update, 1000);
}

let activeLightbox = null;
function closeLightbox() {
  const lightbox = $("#lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("visible");
  lightbox.setAttribute("aria-hidden", "true");
  activeLightbox = null;
}

function setupImmersiveFeatures() {
  const intro = $("#introScreen");
  $("#enterOurWorld")?.addEventListener("click", () => {
    intro?.classList.add("leaving");
    document.body.classList.remove("intro-locked");
    window.setTimeout(() => intro?.remove(), 1100);
    showToast("Hoş geldin, aşkım. Burası bizim küçük evrenimiz. ♥");
  });

  $$(".constellation-star").forEach(star => {
    star.addEventListener("click", () => {
      $$(".constellation-star").forEach(item => item.classList.remove("active"));
      star.classList.add("active");
      const message = $("#constellationMessage");
      if (message) {
        message.classList.remove("message-pop");
        message.textContent = star.dataset.note;
        void message.offsetWidth;
        message.classList.add("message-pop");
      }
    });
  });

  $("#openFutureNote")?.addEventListener("click", () => openModal("futureModal"));
}

function setupHeart() {
  const button = $("#sendHeart");
  const message = $("#heartMessage");
  if (!button) return;
  let taps = 0;
  button.addEventListener("click", () => {
    taps++;
    const rect = button.getBoundingClientRect();
    for (let i = 0; i < 9; i++) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = i % 3 === 0 ? "♥" : "♡";
      heart.style.left = `${rect.left + rect.width / 2 + (Math.random() - .5) * 90}px`;
      heart.style.top = `${rect.top + rect.height / 2}px`;
      heart.style.animationDelay = `${Math.random() * .35}s`;
      document.body.appendChild(heart);
      window.setTimeout(() => heart.remove(), 2900);
    }
    if (message) {
      message.textContent = taps === 1 ? "kalbim sana ulaştı mı? ♥" : `${taps} küçük kalp… hepsi sana, aşkım`;
    }
    button.animate([{transform:"scale(1)"},{transform:"scale(1.22)"},{transform:"scale(1)"}],{duration:420});
  });
}

function setupGallery() {
  const grid = $("#galleryGrid");
  if (!grid) return;
  if (CONFIG.galleryPhotos.length) {
    grid.innerHTML = "";
    CONFIG.galleryPhotos.forEach((filename, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `photo-card ${index === 0 ? "tall" : ""}`;
      const img = document.createElement("img");
      img.src = `assets/photos/${filename}`;
      img.alt = `Birlikte bir anınız ${index + 1}`;
      img.loading = "lazy";
      img.onerror = () => {
        button.classList.add("photo-placeholder");
        button.innerHTML = `<span>♡</span><small>${filename} BULUNAMADI</small>`;
      };
      button.appendChild(img);
      button.addEventListener("click", () => {
        const lightbox = $("#lightbox");
        const lightboxImage = $("#lightboxImage");
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        lightbox.classList.add("visible");
        lightbox.setAttribute("aria-hidden", "false");
        activeLightbox = button;
      });
      grid.appendChild(button);
    });
  } else {
    $$("[data-placeholder]", grid).forEach(button => {
      button.addEventListener("click", () => showToast("Fotoğraflarını assets/photos klasörüne ekleyebilirsin. ♥"));
    });
  }
  $("#lightboxClose")?.addEventListener("click", closeLightbox);
  $("#lightbox")?.addEventListener("click", event => {
    if (event.target.id === "lightbox") closeLightbox();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createStars();
  setupLetter();
  setupModals();
  setupSurprise();
  setupMusic();
  setupCountdown();
  setupGallery();
  setupHeart();
  setupImmersiveFeatures();
});