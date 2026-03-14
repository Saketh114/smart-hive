/* shared.js — navbar scroll, mobile menu, reveal, active link */

// ── WhatsApp sticky button (auto-inject) ─────────────
(function(){
  // Replace with your actual WhatsApp number (country code + number, no + or spaces)
  const WA_NUMBER = '917569696037'; // 91 = India, then your 10-digit number
  const WA_MESSAGE = encodeURIComponent('Hi SmartHive! I have a question about your smart switches.');
  const btn = document.createElement('a');
  btn.className = 'wa-btn';
  btn.href = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';
  btn.setAttribute('aria-label','Chat on WhatsApp');
  btn.innerHTML = `
    <span class="wa-icon"><i class="fab fa-whatsapp"></i></span>
    <span class="wa-label">Chat with us</span>
  `;
  document.body.appendChild(btn);
})();

// ── Header scroll shadow ─────────────────────────────
window.addEventListener('scroll',()=>{
  document.querySelector('.sh-header')
    ?.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Mobile hamburger ─────────────────────────────────
function toggleMenu(){
  const nav = document.getElementById('mobileNav');
  const ham = document.querySelector('.hamburger');
  nav?.classList.toggle('open');
  ham?.classList.toggle('open');
}
function closeMenu(){
  document.getElementById('mobileNav')?.classList.remove('open');
  document.querySelector('.hamburger')?.classList.remove('open');
}

// ── Active nav link ───────────────────────────────────
(function(){
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sh-nav a, .mobile-nav a').forEach(a=>{
    const href = a.getAttribute('href')?.split('/').pop();
    if(href === page) a.classList.add('active');
  });
})();

// ── Scroll reveal ─────────────────────────────────────
(function(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}
    });
  },{threshold:0.1});
  document.querySelectorAll('.reveal').forEach((el,i)=>{
    if(el.dataset.delay) el.style.transitionDelay = el.dataset.delay;
    obs.observe(el);
  });
})();