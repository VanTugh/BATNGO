const msg =
  "Chào Hữu Ly, hôm nay là 8/3/2026. Anh muốn gửi đến Ly những lời chúc rạng rỡ nhất. Mong em luôn giữ được nụ cười tỏa nắng, và hãy nhớ rằng em là duy nhất, là tuyệt vời nhất. Chúc mừng ngày của Ly! ✨🌹";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const fwCanvas = document.getElementById("fireworksCanvas");
const fwCtx = fwCanvas.getContext("2d");

let particles = [];
let fireworks = [];

function initCanvases() {
  canvas.width = fwCanvas.width = window.innerWidth;
  canvas.height = fwCanvas.height = window.innerHeight;
}
window.addEventListener("resize", initCanvases);
initCanvases();

// --- HIỆU ỨNG TIM BAY THEO CHUỘT ---
window.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 1; i++) particles.push(new HeartParticle(e.x, e.y));
});

class HeartParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 12 + 5;
    this.speedX = Math.random() * 2 - 1;
    this.speedY = Math.random() * -2 - 1;
    this.opacity = 1;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.opacity -= 0.015;
  }
  draw() {
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = "#ff477e";
    ctx.font = `${this.size}px serif`;
    ctx.fillText("❤️", this.x, this.y);
  }
}

// --- HIỆU ỨNG PHÁO HOA ---
class Firework {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.particles = [];
    for (let i = 0; i < 35; i++)
      this.particles.push(new FireworkParticle(x, y, color));
  }
  update() {
    this.particles.forEach((p) => p.update());
  }
  draw() {
    this.particles.forEach((p) => p.draw());
  }
}

class FireworkParticle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.opacity = 1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.06;
    this.opacity -= 0.01;
  }
  draw() {
    fwCtx.globalAlpha = this.opacity;
    fwCtx.fillStyle = this.color;
    fwCtx.beginPath();
    fwCtx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
    fwCtx.fill();
  }
}

function handleAnimate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  particles = particles.filter((p) => p.opacity > 0);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  fireworks = fireworks.filter((f) => f.particles[0].opacity > 0);
  fireworks.forEach((f) => {
    f.update();
    f.draw();
  });
  requestAnimationFrame(handleAnimate);
}
handleAnimate();

// --- LOGIC TƯƠNG TÁC ---
const envelope = document.getElementById("envelope");
const intro = document.getElementById("intro-screen");
const main = document.getElementById("main-screen");
const music = document.getElementById("bgMusic");

// Modal Elements
const wishModal = document.getElementById("wish-modal");
const openWishBtn = document.getElementById("openWishBtn");
const closeWishBtn = document.getElementById("closeWishBtn");
const submitWishBtn = document.getElementById("submitWishBtn");
const wishInput = document.getElementById("wishInput");

envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  music.play().catch(() => {});
  setTimeout(() => {
    intro.classList.add("hidden");
    main.classList.remove("hidden");
    createPhotos();
    setTimeout(typeWriter, 1000);
  }, 1200);
});

function createPhotos() {
  const wall = document.getElementById("photoWall");
  for (let i = 1; i <= 4; i++) {
    const div = document.createElement("div");
    div.className = "pic";
    div.style.transitionDelay = `${i * 0.3}s`;
    const rot = Math.random() * 20 - 10;
    div.style.transform = `rotate(${rot}deg) translateY(0)`;
    div.innerHTML = `<img src="images/img${i}.jpg">`;
    wall.appendChild(div);
    setTimeout(() => (div.style.opacity = "1"), 100);
  }
}

let charIndex = 0;
function typeWriter() {
  if (charIndex < msg.length) {
    document.getElementById("typing-text").innerHTML += msg.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 40);
  }
}

// Xử lý Modal Điều ước
openWishBtn.addEventListener("click", () => {
  wishModal.classList.remove("hidden");
});

closeWishBtn.addEventListener("click", () => {
  wishModal.classList.add("hidden");
});

submitWishBtn.addEventListener("click", () => {
  const wish = wishInput.value;
  if (wish.trim() === "") {
    alert("Ly ơi, đừng để trống điều ước nhé!");
    return;
  }

  // Gửi email về cho bạn (Tác giả)
  // Thay 'email-cua-ban@gmail.com' bằng email thật của bạn
  const mailtoLink = `mailto:nguyenvanthanh0374946331@gmail.com?subject=Điều ước 8/3 từ Hữu Ly&body=${encodeURIComponent(wish)}`;
  window.location.href = mailtoLink;

  // Kích hoạt pháo hoa
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const x = Math.random() * fwCanvas.width;
      const y = Math.random() * fwCanvas.height * 0.5;
      fireworks.push(
        new Firework(x, y, `hsl(${Math.random() * 360}, 100%, 65%)`),
      );
    }, i * 200);
  }

  // Đóng form
  setTimeout(() => {
    wishModal.classList.add("hidden");
    wishInput.value = ""; // Clear form
  }, 500);
});

// Tạo hoa rơi
const flowerIcons = ["🌸", "🌹", "🌷", "🌺", "✨"];
for (let i = 0; i < 12; i++) {
  const div = document.createElement("div");
  div.className = "floating-icon";
  div.innerText = flowerIcons[Math.floor(Math.random() * flowerIcons.length)];
  div.style.left = Math.random() * 95 + "vw";
  div.style.top = Math.random() * 95 + "vh";
  div.style.fontSize = Math.random() * 15 + 15 + "px";
  div.style.opacity = "0.6";
  div.style.animationDelay = `${Math.random() * 5}s`;
  document.body.appendChild(div);
}
