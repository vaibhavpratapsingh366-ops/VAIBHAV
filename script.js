// â”€â”€ Loader â”€â”€
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('hidden');
  }, 2200);
});

// â”€â”€ Custom Cursor â”€â”€
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, cx = 0, cy = 0, rx = 0, ry = 0;
if (cursor && ring) {
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animateCursor() {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    rx += (mx - rx) * 0.07;
    ry += (my - ry) * 0.07;
    cursor.style.transform = `translate(${cx - 6}px, ${cy - 6}px)`;
    ring.style.transform = `translate(${rx - 19}px, ${ry - 19}px)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.querySelectorAll('a, button, .project-card, .social-icon').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform += ' scale(1.6)';
      ring.style.transform += ' scale(1.5)';
      ring.style.borderColor = 'rgba(0,212,255,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.borderColor = 'rgba(0,212,255,0.5)';
    });
  });
}

// â”€â”€ Navbar scroll â”€â”€
const navbar = document.querySelector('.navbar-custom');
const navLinks = document.querySelectorAll('.nav-links a');
const pageLinks = {
  home: 'index.html',
  about: 'about.html',
  portfolio: 'portfolio.html',
  contact: 'contact.html'
};
function setActivePageLink() {
  const current = pageLinks[document.body.dataset.page];
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === current);
  });
}
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 50);
  setActivePageLink();
});

// â”€â”€ Mobile Menu â”€â”€
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

// â”€â”€ Scroll Reveal â”€â”€
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Animate skill bars
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// Also observe skill bars globally
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width + '%';
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.skill-fill').forEach(bar => skillObserver.observe(bar));

// â”€â”€ Counter Animation â”€â”€
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = +e.target.dataset.target;
      let cur = 0;
      const inc = target / 40;
      const update = () => {
        cur = Math.min(cur + inc, target);
        e.target.textContent = Math.ceil(cur);
        if (cur < target) requestAnimationFrame(update);
      };
      setTimeout(update, 400);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// â”€â”€ Filter Tabs â”€â”€
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    // Simple visual feedback â€” actual filtering would need data attributes
    document.querySelectorAll('.project-card').forEach(card => {
      card.style.opacity = '0.4';
      card.style.transform = 'scale(0.96)';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = '';
      }, 200);
    });
  });
});

// â”€â”€ Smooth scroll â”€â”€
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// â”€â”€ Lightbox â”€â”€
(function(){
  let ov  = document.getElementById('lb-overlay');
  if (!ov && document.querySelector('.project-thumb[data-lb-type]')) {
    ov = document.createElement('div');
    ov.id = 'lb-overlay';
    ov.innerHTML = '<button id="lb-close" type="button">x</button><div id="lb-inner"><img id="lb-img" alt=""><video id="lb-vid" controls playsinline></video></div><div id="lb-caption"></div>';
    document.body.appendChild(ov);
  }
  if (!ov) return;
  const img = document.getElementById('lb-img');
  const vid = document.getElementById('lb-vid');
  const cap = document.getElementById('lb-caption');
  const btn = document.getElementById('lb-close');
  const blobUrls = {};

  function base64ToBlobUrl(key) {
    if (blobUrls[key]) return blobUrls[key];
    const chunks = (window.__portfolioVideoParts && window.__portfolioVideoParts[key]) || [];
    const b64 = chunks.join('');
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    blobUrls[key] = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
    return blobUrls[key];
  }

  function open(type, src, caption){
    if (!img || !vid || !cap) return;
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    cap.textContent = caption || '';
    if(type==='image'){
      img.src = src; img.style.display = 'block';
      vid.style.display = 'none'; vid.src = '';
    } else {
      vid.src = src; vid.style.display = 'block';
      img.style.display = 'none'; img.src = '';
      vid.play().catch(()=>{});
    }
  }
  function close(){
    if (!img || !vid) return;
    ov.classList.remove('open');
    document.body.style.overflow = '';
    vid.pause(); vid.src = ''; img.src = '';
  }
  btn?.addEventListener('click', close);
  ov.addEventListener('click', e=>{ if(e.target===ov) close(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') close(); });

  document.querySelectorAll('.project-thumb[data-lb-type]').forEach(el=>{
    el.addEventListener('click', ()=>{
      const src = el.dataset.lbParts ? base64ToBlobUrl(el.dataset.lbParts) : el.dataset.lbSrc;
      open(el.dataset.lbType, src, el.dataset.lbCaption);
    });
  });
})();
// Static multi-page navigation support.
document.addEventListener('DOMContentLoaded', () => {
  setActivePageLink();
});
