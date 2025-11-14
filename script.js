
const PHRASES = ["9 meses a tu lado 💕", "Mi Jv D Veroos 🥰", "Gracias por tanto.", "Eres mi Galaxia.", "No te vayas Chavito.", "Te amo mi bb.", "14/02/2025", "Eres el hombre de mi vida.", "Churrroos.", "Antes muerta que sencilla."];

// approximate moon center in viewport coordinates (percentage)
const MOON_CENTER = { xPercent: 0.74, yPercent: 0.5 };

const container = document.getElementById('orbit-container');
const phraseNodes = [];
PHRASES.forEach((text, i) => {
  const el = document.createElement('div');
  el.className = 'phrase';
  el.textContent = text;
  container.appendChild(el);
  phraseNodes.push(el);
});

// compute positions and animate orbit
function placePhrases() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const cx = W * MOON_CENTER.xPercent;
  const cy = H * MOON_CENTER.yPercent;
  const radius = Math.min(W, H) * 0.38; // orbit radius tuned to moon size

  phraseNodes.forEach((el, idx) => {
    const angle = (performance.now()*0.00008) + (idx / phraseNodes.length) * Math.PI * 2;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius * 0.92;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    // rotate each phrase so it faces outward
    const deg = angle * 180 / Math.PI + 90;
    el.style.transform = 'translate(-50%,-50%) rotate(' + deg + 'deg)';
    el.style.opacity = 0.85 + 0.15*Math.sin(angle*2 + idx);
  });
  requestAnimationFrame(placePhrases);
}
placePhrases();

// STARS: gentle twinkle layer
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
addEventListener('resize', resize);
resize();

const stars = [];
for(let i=0;i<1600;i++){
  stars.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*1.6 + 0.3,
    phase: Math.random()*Math.PI*2,
    speed: 0.002 + Math.random()*0.006
  });
}

function drawStars(t) {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(const s of stars){
    const a = 0.5 + 0.5*Math.sin(s.phase + t*s.speed);
    ctx.globalAlpha = a;
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawStars);
}
requestAnimationFrame(drawStars);

// gentle parallax for background on mouse move (keeps original placement but adds subtle depth)
let mx = 0, my = 0;
addEventListener('mousemove', (e) => {
  mx = (e.clientX - window.innerWidth/2) / window.innerWidth;
  my = (e.clientY - window.innerHeight/2) / window.innerHeight;
});
function parallax(){
  const bg = document.getElementById('bg');
  const tx = mx * 8; // subtle
  const ty = my * 6;
  bg.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) scale(1.01)';
  requestAnimationFrame(parallax);
}
parallax();



// === ORBITA AGREGADA SIN MODIFICAR NADA DEL DISEÑO EXISTENTE ===
document.addEventListener("DOMContentLoaded", () => {
    const moon = document.getElementById("moon");
    const phrases = document.querySelectorAll(".phrase");

    let angle = 0;
    const speed = 0.4; // lento para que se vea bien
    const radiusExtra = -170; // distancia mínima alrededor de la luna

    function orbit() {
        if (!moon) return;

        const rect = moon.getBoundingClientRect();
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const radius = Math.max(rect.width, rect.height)/2 + radiusExtra;

        let i = 0;
        const total = phrases.length;

        phrases.forEach(p => {
            const a = angle + (i * (2 * Math.PI / total));
            const x = cx + Math.cos(a) * radius;
            const y = cy + Math.sin(a) * radius;

            p.style.position = "fixed";
            p.style.left = x + "px";
            p.style.top = y + "px";
            p.style.transform = "translate(-50%, -50%)";

            i++;
        });

        angle += speed * 0.01;
        requestAnimationFrame(orbit);
    }

    orbit();
});
