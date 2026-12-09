// ==========================================
// 1. CONFIGURACIÓN PERSONALIZABLE
// ==========================================

const HER_NAME = "Hannita";
const herNameEl = document.getElementById("her-name");
if (herNameEl) {
  herNameEl.textContent = HER_NAME;
}

// Fecha en la que empezaron: 15/06/25 (en JS el mes 5 = junio)
const RELATIONSHIP_START = new Date(2025, 5, 15, 0, 0, 0);

// 12 Recuerdos Encantados
const PHOTOS_DATA = [
  { src: "assets/fotos/foto1.jpg", caption: "Nuestro inicio ✨", title: "Hechizo / Recuerdo #1", note: "Aquí empieza nuestra historia mágica." },
  { src: "assets/fotos/foto2.jpg", caption: "Poder Saiyan 🔥", title: "Recuerdo #2", note: "Contigo siempre recargo energía al 100%." },
  { src: "assets/fotos/foto3.jpg", caption: "Bolsillo de recuerdos 🔔", title: "Recuerdo #3", note: "Un momento guardado para siempre." },
  { src: "assets/fotos/foto4.jpg", caption: "Aventura en Hogwarts 🪄", title: "Recuerdo #4", note: "Un día digno de un recuerdo en el pensadero." },
  { src: "assets/fotos/foto5.jpg", caption: "Risas sin fin 😂", title: "Recuerdo #5", note: "La mejor magia es escucharte reír." },
  { src: "assets/fotos/foto6.jpg", caption: "Esfera de 4 estrellas ⭐", title: "Recuerdo #6", note: "De las más valiosas y especiales." },
  { src: "assets/fotos/foto7.jpg", caption: "Juntos a todas partes", title: "Recuerdo #7", note: "No hace falta un gorrocóptero cuando estamos juntos." },
  { src: "assets/fotos/foto8.jpg", caption: "Lumos en mi día 💡", title: "Recuerdo #8", note: "Iluminas incluso los días más pesados." },
  { src: "assets/fotos/foto9.jpg", caption: "Fusión perfecta ⚡", title: "Recuerdo #9", note: "Hacemos el mejor equipo." },
  { src: "assets/fotos/foto10.jpg", caption: "Un día épico 🌟", title: "Recuerdo #10", note: "Otro recuerdo que se queda en mi top." },
  { src: "assets/fotos/foto11.jpg", caption: "Mi deseo cumplido 🐉", title: "Recuerdo #11", note: "Ni Shenlong pudo haberme dado algo mejor." },
  { src: "assets/fotos/foto12.jpg", caption: "¡Feliz Cumpleaños! 🎂", title: "Recuerdo #12", note: "¡Por muchas aventuras más a tu lado!" }
];

// 8 Vales (Inventos, Esferas y Deseos)
const VOUCHERS_DATA = [
  { id: "vale-1", icon: "🍜", title: "Banquete de Shenlong", desc: "Vale por tu comida o cena favorita en el lugar que elijas." },
  { id: "vale-2", icon: "🪄", title: "Hechizo de Película", desc: "Tú eliges la maratón de películas o series y yo pongo las palomitas/snacks." },
  { id: "vale-3", icon: "🔔", title: "Invento: Masaje Exprés", desc: "Sacado del bolsillo mágico: 30 minutos de masaje relajante con final de lo que nos gusta." },
  { id: "vale-4", icon: "🍰", title: "Poción Dulce", desc: "Vale por un postre, helado o bebida dulce cuando se te antoje." },
  { id: "vale-5", icon: "⚡", title: "Modo Super Saiyan (Sí a Todo)", desc: "Por un día entero tú decides los planes y la música." },
  { id: "vale-6", icon: "🚪", title: "Puerta Mágica (Cita)", desc: "Una salida sorpresa planeada especialmente para ti." },
  { id: "vale-7", icon: "📸", title: "Retrato Encantado", desc: "Sesión de fotos hasta que quede la foto que más te guste." },
  { id: "vale-8", icon: "🐉", title: "Deseo Libre", desc: "Un deseo especial que quieras pedirme. ¡Tú mandas!" }
];

// ==========================================
// 2. INICIO, MÚSICA Y CONFETI
// ==========================================

const welcomeScreen = document.getElementById("welcome-screen");
const startBtn = document.getElementById("start-btn");
const mainContent = document.getElementById("main-content");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicStatus = document.getElementById("music-status");

startBtn.addEventListener("click", () => {
  bgMusic.volume = 0.6;
  bgMusic.play().catch(err => console.log("Audio pendiente de interacción:", err));

  welcomeScreen.style.opacity = "0";
  setTimeout(() => {
    welcomeScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    musicToggle.classList.remove("hidden");
    launchConfetti();
  }, 600);
});

musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicStatus.textContent = "Ki Activo";
  } else {
    bgMusic.pause();
    musicStatus.textContent = "Pausada";
  }
});

function launchConfetti() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 110,
      spread: 75,
      origin: { y: 0.6 }
    });
  }
}

// ==========================================
// 3. CONTADOR DE TIEMPO JUNTOS
// ==========================================

function updateCounter() {
  const now = new Date();
  const diff = now - RELATIONSHIP_START;

  if (diff > 0) {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
  }
}
setInterval(updateCounter, 1000);
updateCounter();

// ==========================================
// 4. GALERÍA DE 12 FOTOS (GIRO DE IDA Y VUELTA)
// ==========================================

const galleryContainer = document.getElementById("gallery-container");

PHOTOS_DATA.forEach(photo => {
  const card = document.createElement("div");
  card.className = "polaroid-card";

  // Primer clic/toque muestra el mensajito; segundo clic/toque regresa a la foto
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });

  card.innerHTML = `
    <div class="polaroid-inner">
      <div class="polaroid-front">
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
        <div class="polaroid-caption">${photo.caption}</div>
      </div>
      <div class="polaroid-back">
        <h4>${photo.title}</h4>
        <p>${photo.note}</p>
      </div>
    </div>
  `;
  galleryContainer.appendChild(card);
});

// ==========================================
// 5. CUPONERA DE 8 VALES (CON MODAL TEMATIZADO)
// ==========================================

const vouchersContainer = document.getElementById("vouchers-container");
const redeemedVouchers = JSON.parse(localStorage.getItem("redeemed_vouchers") || "[]");

const redeemModal = document.getElementById("redeem-modal");
const modalIcon = document.getElementById("modal-icon");
const modalText = document.getElementById("modal-text");
const modalCancel = document.getElementById("modal-cancel");
const modalConfirm = document.getElementById("modal-confirm");

let pendingVoucher = null;

function openRedeemModal(voucher, card, btn) {
  pendingVoucher = { voucher, card, btn };
  modalIcon.textContent = voucher.icon;
  modalText.innerHTML = `¿Segura que quieres activar <strong>"${voucher.title}"</strong>?<br><small style="color: var(--text-soft);">Una vez invocado quedará marcado como canjeado.</small>`;
  redeemModal.classList.remove("hidden");
}

function closeRedeemModal() {
  redeemModal.classList.add("hidden");
  pendingVoucher = null;
}

modalCancel.addEventListener("click", closeRedeemModal);

redeemModal.addEventListener("click", (e) => {
  if (e.target === redeemModal) closeRedeemModal();
});

modalConfirm.addEventListener("click", () => {
  if (!pendingVoucher) return;
  const { voucher, card, btn } = pendingVoucher;

  redeemedVouchers.push(voucher.id);
  localStorage.setItem("redeemed_vouchers", JSON.stringify(redeemedVouchers));
  card.classList.add("redeemed");
  btn.textContent = "✅ ¡Canjeado!";
  btn.disabled = true;

  closeRedeemModal();
  launchConfetti();
});

VOUCHERS_DATA.forEach(voucher => {
  const isRedeemed = redeemedVouchers.includes(voucher.id);
  const card = document.createElement("div");
  card.className = `voucher-card ${isRedeemed ? "redeemed" : ""}`;

  card.innerHTML = `
    <div>
      <div class="voucher-icon">${voucher.icon}</div>
      <h3>${voucher.title}</h3>
      <p>${voucher.desc}</p>
    </div>
    <button class="btn-redeem" ${isRedeemed ? "disabled" : ""}>
      ${isRedeemed ? "✅ ¡Canjeado!" : "Canjear Vale ✨"}
    </button>
  `;

  const btn = card.querySelector(".btn-redeem");
  btn.addEventListener("click", () => {
    if (redeemedVouchers.includes(voucher.id)) return;
    openRedeemModal(voucher, card, btn);
  });

  vouchersContainer.appendChild(card);
});

// ==========================================
// 6. PARTÍCULAS FLOTANTES TEMÁTICAS
// ==========================================

const particlesContainer = document.getElementById("particles-container");
const themeEmojis = ["✨", "⭐", "🔔", "⚡", "🪄", "❤️"];

function createFloatingParticle() {
  const item = document.createElement("span");
  item.className = "floating-particle";
  item.textContent = themeEmojis[Math.floor(Math.random() * themeEmojis.length)];
  item.style.left = Math.random() * 100 + "%";
  item.style.animationDuration = (Math.random() * 3 + 4) + "s";
  particlesContainer.appendChild(item);

  setTimeout(() => {
    item.remove();
  }, 7000);
}
setInterval(createFloatingParticle, 650);