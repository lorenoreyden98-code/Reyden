/* Background animated bubbles + subtle parallax */
const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
let W = canvas.width = innerWidth;
let H = canvas.height = innerHeight;
const particles = [];
const COUNT = Math.floor(Math.max(30, W/30));

function rand(min, max){ return Math.random()*(max-min)+min }

for(let i=0;i<COUNT;i++){
  particles.push({
    x: rand(0, W),
    y: rand(0, H),
    r: rand(1.5, 4.5),
    vx: rand(-0.3, 0.3),
    vy: rand(-0.2, 0.2),
    alpha: rand(0.08, 0.26)
  });
}

function draw(){
  ctx.clearRect(0,0,W,H);
  // subtle gradient overlay
  const g = ctx.createLinearGradient(0,0,W,H);
  g.addColorStop(0, 'rgba(2,20,25,0.12)');
  g.addColorStop(1, 'rgba(44,83,100,0.06)');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,W,H);

  particles.forEach(p=>{
    p.x += p.vx; p.y += p.vy;
    if(p.x < -10) p.x = W + 10;
    if(p.x > W + 10) p.x = -10;
    if(p.y < -10) p.y = H + 10;
    if(p.y > H + 10) p.y = -10;

    ctx.beginPath();
    ctx.fillStyle = `rgba(0,240,224,${p.alpha})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fill();
  });

  requestAnimationFrame(draw);
}
draw();

window.addEventListener('resize', ()=>{
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
});

/* Scroll reveal for elements with .animate */
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('show');
  });
},{threshold: 0.15});

document.querySelectorAll('.animate, h2, .skill, .profile-img').forEach(el=>{
  obs.observe(el);
});

/* Mobile menu toggle (simple) */
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-header nav');
menuToggle && menuToggle.addEventListener('click', ()=>{
  if(!nav) return;
  if(nav.style.display === 'flex') nav.style.display = 'none';
  else nav.style.display = 'flex';
  nav.style.flexDirection = 'column';
  nav.style.position = 'absolute';
  nav.style.right = '20px';
  nav.style.top = '68px';
  nav.style.background = 'rgba(0,0,0,0.35)';
  nav.style.padding = '12px';
  nav.style.borderRadius = '8px';
});

/* Contact form handling (local demo) */
const form = document.getElementById('contactForm');
form && form.addEventListener('submit', (e)=>{
  e.preventDefault();
  // lightweight demo — open user's default mail client
  const data = new FormData(form);
  const name = encodeURIComponent(data.get('name'));
  const email = encodeURIComponent(data.get('email'));
  const message = encodeURIComponent(data.get('message'));
  const subject = encodeURIComponent(`Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0A%0A${message}`);
  window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
});

/* Replace social link text placeholders with user-friendly text - (optional) */
document.getElementById('fbLink').href = '#'; // replace with your Facebook URL
document.getElementById('igLink').href = '#'; // replace with your Instagram URL