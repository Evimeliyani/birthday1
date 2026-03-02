// =====================
// UBAH BAGIAN INI AJA ✅
// =====================
const nama = "Biyan"; // ganti nama
const pesan = `Selamat ulang tahun, ${nama}! 🎉
Semoga hari ini penuh senyum, doa baik, dan hal-hal yang bikin kamu bahagia.
Sehat terus, makin sukses, dan semua yang kamu mau pelan-pelan tercapai ya 🤍.
Semoga di umur yang baru ini kamu makin bahagia, makin kuat,
dan makin deket sama semua hal yang kamu impikan.
Aku bangga banget sama kamu sayang, dan aku seneng bisa ada di samping kamu biyan.`;

const pesanTerakhir = `Terima kasih ya udah jadi versi terbaik dari dirimu.
Semoga tahun ini kamu lebih bahagia dari sebelumnya✨.
Dan semoga aku tetap jadi bagian dari cerita kamu ke depannya. Aamiin✨
Simpel ya web-nya, tapi codingannya ngga simpel huhuuuu`;

const noWA = "6285224884686"; // pakai 62 tanpa +
const templateBalasan = "Makasih yaa cantiknya Biyan! Biyan seneng banget 🥰";
// =====================

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const btnOpen = document.getElementById("btnOpen");
const btnNext = document.getElementById("btnNext");
const btnReplay = document.getElementById("btnReplay");
const btnMusic = document.getElementById("btnMusic");
const btnWA = document.getElementById("btnWA");

const typingEl = document.getElementById("typing");
const finalMsgEl = document.getElementById("finalMsg");
const audio = document.getElementById("audio");

btnWA.href = `https://wa.me/${noWA}?text=${encodeURIComponent(templateBalasan)}`;
finalMsgEl.textContent = pesanTerakhir;

let typingTimer = null;

// Set body class for sticker visibility
setStepClass("step1");

// Start floating balloons (continuous)
startBalloonLoop();

btnOpen.addEventListener("click", () => {
  show(step2);
  setStepClass("step2");
  startTyping(pesan, typingEl, 18);
  confetti(90);
  hearts(22);
});

btnNext.addEventListener("click", () => {
  show(step3);
  setStepClass("step3");
  confetti(70);
  hearts(18);
});

btnReplay.addEventListener("click", () => {
  stopTyping();
  typingEl.textContent = "";
  audio.pause();
  audio.currentTime = 0;
  btnMusic.textContent = "Putar Musik";
  show(step1);
  setStepClass("step1");
});

btnMusic.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      btnMusic.textContent = "Pause Musik";
    } catch (e) {
      alert("Musiknya belum bisa diputar. Coba klik lagi ya.");
    }
  } else {
    audio.pause();
    btnMusic.textContent = "Putar Musik";
  }
});

function show(target){
  [step1, step2, step3].forEach(el => el.classList.add("hidden"));
  target.classList.remove("hidden");
}

function stopTyping(){
  if (typingTimer) clearInterval(typingTimer);
  typingTimer = null;
}

function startTyping(text, el, speed=20){
  stopTyping();
  el.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    el.textContent += text[i] ?? "";
    i++;
    if (i >= text.length) stopTyping();
  }, speed);
}

function confetti(count=60){
  for(let i=0;i<count;i++){
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random()*100 + "vw";
    c.style.background = `hsl(${Math.random()*360}, 90%, 60%)`;
    c.style.animationDuration = (2 + Math.random()*2) + "s";
    c.style.setProperty("--x", (Math.random()*260-130) + "px");
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4500);
  }
}

function hearts(count = 16){
  const emojis = ["💗","💖","💘","💕","💞","✨"];
  for(let i=0;i<count;i++){
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    h.style.left = Math.random()*100 + "vw";
    h.style.fontSize = (14 + Math.random()*14) + "px";
    h.style.animationDuration = (2.2 + Math.random()*2.2) + "s";
    h.style.setProperty("--x", (Math.random()*260 - 130) + "px");
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 5000);
  }
}

/* =========================
   BALLOON RANDOM LOOP
========================= */
function spawnBalloon(){
  const b = document.createElement("div");
  b.className = "balloonFloat";
  b.textContent = "🎈";

  b.style.left = Math.random() * 100 + "vw";
  b.style.fontSize = (22 + Math.random()*22) + "px";

  const dur = 4.5 + Math.random()*4.5;
  b.style.animationDuration = dur + "s";
  b.style.opacity = (0.55 + Math.random()*0.4).toFixed(2);

  // Slight sideways drift
  const drift = (Math.random()*220 - 110) + "px";
  b.style.setProperty("--x", drift);

  document.body.appendChild(b);
  setTimeout(() => b.remove(), (dur + 0.2) * 1000);
}

function startBalloonLoop(){
  // spawn initial balloons
  for(let i=0;i<6;i++){
    setTimeout(spawnBalloon, i*350);
  }
  // continuous spawn
  setInterval(() => {
    // spawn more in step2 & step3, less in step1
    const cls = document.body.className;
    const n = cls.includes("step1") ? 1 : 2;
    for(let i=0;i<n;i++) spawnBalloon();
  }, 900);
}

/* Sticker visibility by step */
function setStepClass(step){
  document.body.classList.remove("step1","step2","step3");
  document.body.classList.add(step);
}