// Header shrink on scroll
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal on scroll with stagger
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => io.observe(el));

// Staggered reveal for children
document.querySelectorAll('.reveal-stagger').forEach(parent => {
  Array.from(parent.children).forEach((child, i) => {
    child.style.setProperty('--i', i);
  });
});

// Copy email
const copyBtn = document.getElementById('copyEmail');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      const original = copyBtn.textContent;
      copyBtn.textContent = 'E-mail copiado!';
      setTimeout(() => { copyBtn.textContent = original; }, 2000);
    } catch (e) {
      window.location.href = 'mailto:' + email;
    }
  });
}

// ---------- Magnetic Button Effect ----------
document.querySelectorAll('.btn, .magnetic').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
});

// ---------- Tilt effect for cards ----------
function initTiltCards() {
  const cards = document.querySelectorAll('.cred-card, .ig-card, .brand-card');
  cards.forEach(card => {
    card.classList.add('tilt-card');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const tiltX = (y - 0.5) * 6;
      const tiltY = (x - 0.5) * -6;
      card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ---------- Smooth parallax on scroll ----------
function initParallax() {
  const hero = document.querySelector('.hero-photo img');
  if (!hero) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
          hero.style.transform = `translateY(${scrollY * 0.08}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ---------- Counter animation for stats ----------
function animateCounters() {
  const stats = document.querySelectorAll('.ig-stats span');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach((stat, i) => {
    stat.style.opacity = '0';
    stat.style.transform = 'translateY(8px)';
    stat.style.transition = `opacity 0.4s ease ${i * 50}ms, transform 0.4s ease ${i * 50}ms`;
    observer.observe(stat);
  });
}

// ---------- Navbar active link highlight ----------
function updateActiveNav() {
  const hash = window.location.hash || '#top';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const isActive = link.getAttribute('href') === hash ||
      (hash === '#top' && link.getAttribute('href') === '#top');
    link.style.color = isActive ? 'var(--teal-deep)' : '';
  });
}

window.addEventListener('hashchange', updateActiveNav);

// ---------- Init all micro-interactions ----------
document.addEventListener('DOMContentLoaded', () => {
  initTiltCards();
  initParallax();
  animateCounters();
  updateActiveNav();
});

// ---------- SPA-style routing (single-file site) ----------
const AREA_ROUTES = ['jornalismo', 'fotografia', 'social-media', 'assessoria'];

function applyRoute(){
  const raw = window.location.hash.replace('#', '');
  let target = 'home';
  let scrollId = null;

  if (AREA_ROUTES.includes(raw)) {
    target = raw;
  } else {
    target = 'home';
    scrollId = raw || 'top';
  }

  document.querySelectorAll('.route').forEach(el => {
    el.hidden = (el.id !== 'route-' + target);
  });

  if (target !== 'home' || !scrollId || scrollId === 'top') {
    window.scrollTo(0, 0);
  } else {
    const el = document.getElementById(scrollId);
    if (el) {
      requestAnimationFrame(() => el.scrollIntoView({ behavior: 'auto' }));
    } else {
      window.scrollTo(0, 0);
    }
  }

  // Re-init tilt cards after route change
  setTimeout(initTiltCards, 100);
}

window.addEventListener('hashchange', applyRoute);
window.addEventListener('DOMContentLoaded', applyRoute);

// ---------- Instagram Feed (Social Media) ----------
const INSTAGRAM_FEED = [
  { url: 'https://www.instagram.com/reel/DY21EcrPjhv/',       likes: '1.234', views: '8.7K'  },
  { url: 'https://www.instagram.com/p/DaS00tnlrk3/',          likes: '567',   views: null },
  { url: 'https://www.instagram.com/p/DVtU0o8kbVS/',          likes: '892',   views: null },
  { url: 'https://www.instagram.com/reel/DZ-h4WyO-4-/',       likes: '2.1K',  views: '15K'  },
  { url: 'https://www.instagram.com/p/DZXo_mgj78V/',          likes: '456',   views: null },
  { url: 'https://www.instagram.com/reel/DZvMWeXpU4R/',       likes: '956',   views: '6.2K' },
  { url: 'https://www.instagram.com/reel/DZhvIIgtdz6/',       likes: '1.5K',  views: '11K'  },
  { url: 'https://www.instagram.com/reel/DU0rLUIEao2/',       likes: '2.8K',  views: '22K'  },
  { url: 'https://www.instagram.com/p/DYm9-uigAy7/',          likes: '634',   views: null },
  { url: 'https://www.instagram.com/reel/DUizec9kfDJ/',       likes: '4.2K',  views: '35K'  },
  { url: 'https://www.instagram.com/reel/DKhVwyhOzQj/',       likes: '1.1K',  views: '9.3K' },
  { url: 'https://www.instagram.com/p/DU8ZaghEeyo/',          likes: '789',   views: null },
  { url: 'https://www.instagram.com/reel/DT0SxlikUxW/',       likes: '6.1K',  views: '48K'  },
  { url: 'https://www.instagram.com/reel/DRvEzegEZsC/',       likes: '5.3K',  views: '41K'  }
];

function formatCount(n) {
  if (n === null || n === undefined) return null;
  return n;
}

function renderInstagramGrid() {
  const grid = document.getElementById('instagramGrid');
  if (!grid || grid.dataset.rendered) return;
  grid.dataset.rendered = 'true';

  const seen = new Set();

  INSTAGRAM_FEED.forEach(item => {
    const match = item.url.match(/\/(p|reel|reels)\/([^/?]+)/);
    if (!match) return;
    const shortcode = match[2];
    if (seen.has(shortcode)) return;
    seen.add(shortcode);

    const rawType = match[1];
    const isReel = rawType === 'reel' || rawType === 'reels';
    const embedType = isReel ? 'reel' : 'p';
    const dotClass = isReel ? 'blue' : 'teal';

    const card = document.createElement('div');
    card.className = 'ig-card';

    const frame = document.createElement('div');
    frame.className = 'ig-frame' + (isReel ? ' is-reel' : '');

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.instagram.com/${embedType}/${shortcode}/embed/`;
    iframe.loading = 'lazy';
    iframe.allow = 'fullscreen';
    frame.appendChild(iframe);

    const statsHtml = [];
    if (item.likes != null) statsHtml.push(`<span>❤️ ${item.likes}</span>`);
    if (isReel && item.views != null) statsHtml.push(`<span>▶️ ${item.views}</span>`);

    const meta = document.createElement('div');
    meta.className = 'ig-meta';
    meta.innerHTML = `
      <div class="ig-stats">${statsHtml.join('')}</div>
      <a class="ig-link" href="${item.url}" target="_blank" rel="noopener">Abrir no Instagram ↗</a>`;

    card.appendChild(frame);
    card.appendChild(meta);
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', renderInstagramGrid);

// ---------- Jornalismo: Instagram (vídeos verticais) ----------
const JORNALISMO_INSTAGRAM_FEED = [
  'https://www.instagram.com/reels/DMQsgQQRDb_/',
  'https://www.instagram.com/reel/DbgIecPDAK5/',
  'https://www.instagram.com/reel/DPEwedfDlaG/',
  'https://www.instagram.com/p/DPSOsSqDggX/',
  'https://www.instagram.com/reel/DWEV1yOgdnD/?igsi=amRwdzM3OG1mbWYw',
  'https://www.instagram.com/reel/DWHpk6NAdSX/?igsi=MXNnaW1qcXY4YzRkNQ==',
  'https://www.instagram.com/reel/DWXJ2ZpkqS6/?igsi=MTR4cGoyaGlqMHd5aw==',
  'https://www.instagram.com/reel/DVrON4aAWOL/?igsi=MXZ5aG52bnoxbWdleQ==',
  'https://www.instagram.com/reel/DWCQc9RgeB5/?igsi=MXZoeXVpZDBpMXl2aA=='
];

function renderJornalismoInstagramGrid() {
  const grid = document.getElementById('jornalismoInstagramGrid');
  if (!grid || grid.dataset.rendered) return;
  grid.dataset.rendered = 'true';

  JORNALISMO_INSTAGRAM_FEED.forEach(url => {
    const match = url.match(/\/(p|reel|reels)\/([^/?]+)/);
    if (!match) return;
    const shortcode = match[2];
    const rawType = match[1];
    const embedType = (rawType === 'reel' || rawType === 'reels') ? 'reel' : 'p';

    const card = document.createElement('div');
    card.className = 'ig-card';

    const frame = document.createElement('div');
    frame.className = 'ig-frame is-reel'; // vídeos verticais (9:16)

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.instagram.com/${embedType}/${shortcode}/embed/`;
    iframe.loading = 'lazy';
    iframe.allow = 'fullscreen';
    frame.appendChild(iframe);

    const meta = document.createElement('div');
    meta.className = 'ig-meta solo';
    meta.innerHTML = `<a class="ig-link" href="${url}" target="_blank" rel="noopener">Abrir no Instagram ↗</a>`;

    card.appendChild(frame);
    card.appendChild(meta);
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', renderJornalismoInstagramGrid);

// ---------- Brands (Marcas) ----------
const BRANDS = [
  { url: 'https://www.instagram.com/drgabrielbarbosafue/', img: 'data:image/jpeg;base64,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' },
  { url: 'https://www.instagram.com/dramariliacamargo_otorrino/', img: 'data:image/jpeg;base64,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' },
  { url: 'https://www.instagram.com/amaronegastronomia/', img: 'data:image/jpeg;base64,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' },
  { url: 'https://www.instagram.com/megaprotec.epi/', img: 'data:image/jpeg;base64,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' },
  { url: 'https://www.instagram.com/grupo_scalabrin/', img: 'data:image/jpeg;base64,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' },
  { url: 'https://www.instagram.com/motel.luminni/', img: 'data:image/jpeg;base64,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' },
  { url: 'https://www.instagram.com/odontotopguarapuava/', img: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFiMTAxMDAwMDJmMDMwMDAwODYwNDAwMDBjNzA1MDAwMDdhMDcwMDAwZTQwODAwMDAyMjBiMDAwMDdiMGIwMDAwOGMwYzAwMDA5ZDBkMDAwMDcwMTAwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAlgCWAwEiAAIRAQMRAf/EAHwAAQADAQEBAQAAAAAAAAAAAAAEBQYDAgEHEAABAgIGCAMFBwMFAAAAAAABAgMAEQQQEiAhMRMiMDJBUWFxgZGhBRRCscEjM0BScpLRFeHwNFNiovERAAECAwcFAQEBAAAAAAAAAAEAESExQRAgUWFxgfAwkaGxwdHh8f/aAAwDAQACAAMAAAABxw0WZAPs3x6g+7vnH61vqX5IfK07FGvarp4jjvzAbHHbExwHtecOnmJC5ePQSuIAHq2p3L3cVEufw60j78mR2xx2xMcTfH2fUTK7h1CVxAAAAToLx9tKu7qOHXnscdsZXHHXlLbRe9OJXAejy1nmln0NtylR+uYaqV28ZHl3j3EAOnnvOqruJ3pNjjtjL4ZSdClxe1aJXFcU82L22GC3WdztpT/bOzvq6j21Dq48j87ilrXh9+LmmuY3an2GP2Enjk7Crt4vanEri+/BsZeF/TIc2vrVp49YTewM9241okxgFzTXUbtS7HHbGTxx1xT9uPvn5tqn6Dr4aXNPPqx6VQ22JPn0PfgCb9m0sXt82OO2MrjjgWceJaxe1UmwpHIPXwAABauETtyjEnk2OO2Pr5jgAT5FR6j9e0ex7fPtQtn35Urd8RZkKJ8+yIxI5B6+NjjtiY5sRjmxGObEY5sRjmxGObEY5sRjmxGObEY7Yh//2gAIAQEAAQUCvyiwY0ZiwYltUNExYSiNOkR7yY95VHvJjSoVBZCoUgjYgTgNhAW+TfBlCX5w4zfAnGDQUoq2TbtiHGwRdbAQFKtHZtOWYeblcaTMvrmdq0baVCVbeom800XIpVGsVoRaNbarJpCZGBD2CawJxRKKFQt9gwaKFwujOOFKqO3FJo4AVdVrIhGdIzroibS2P9PWGjGhXoLercR93CM6RvVsWrSKa2RoW4stCGmlLhbqW4fNmhXWtyE50i7R3G6Qqks0ajqoy0KPtBLgKE2j7YXK8nBupzFFwGUUxHvbNIRoGaKPeaP7KYmukvaZy67qpqZM4IldoVONGikPl9dFpJYXTPaelTdZTNTqpmpJlDyZ7b7tNxpcON2do0iULXavIchxqzskNShxy1sEOygtpXCmym8lkmNVuFLtbKcJfIi2gxZbjRoiTYjSgQp0n8V//9oACAEDAAE/AakpJyjQgbygOmZiTf5j5RYQcl+eEKaKe3O623PE4AZmFO8E6o9TcQ4U5eXCCkLxTgeKf4rSmZlDqvhGQ9TeSqyZiHRkoZK9DUzhaVyHzrFAIQla3Et29wKnj5ZCEUfUUnQlSiRJYM08cbWQHjjH9ONlSg4hdjfSk2iB8jCpDDjU3ilQ5Yiobiu4qo6glaCRMAicU5IdSxo3ErCEWTrBOXRREBjgVjsnXPph5mGSEBwJJ3Taxz6f+ecTqYzPY1IxSsePlW2q2lWAK045Zjj4xvfZ5KlPDATzlIdPWBqNnm4fQVtYWjyHzqbVZMLTZPyqQsoMxgYtmdqeOc4ccKzM1r1UhPE4mtJtCyfA/wCcIUmzgbqU2MTnwEEzuBzgRMRYSclS6GNCeY840XNQ+cWwndEzzMEz2v8A/9oACAECAAE/AaluBGZlHvJVuIKuuQ8zFp78qfONK4nNuf6TOG6QleGR5HA3XnrOAxUchCKP8S9dXoOwuOMpXmOx4jxhK1NEJXiDuq+h61rVZBPKKOj41byvQcBeWgLBB4xR1ETQrNPqOBqpGsUI/McewxNRMK9sguraaYcf0UtKpEpJnwxImekO08F5tz3oNtpCrbKkEOT1cLBNokyMjZ1eEf1xIcQ2ph1oO4NOOJsJUrlzE+o8IQSceBAkOvHHl4VPaq21c9U/MVK+9R+k1U1tTjTqUGSlJISTlPr0j2O4qjrpmnZcaLzttP2anAZzmLSARgYNKnilpR/5LGiH/bW8kmHmi6Wi4AqSwUCWCTzE8Z9T+0QBKqlbo/Ump3BbZ8POtxNhScSEKwzyP8Ru/afDOWOOGU594Ou4OTY9TXSMdGnmqflU+i0k8+HeGnLYnx49DUtAUJHGLAlZlhlKG2wgSFbf2iyvgME/U1rSWzbTiDvJ+veELChMGd1a9JqIy+JX0EJTZEhcUxjNBsn0PcRpFp3kT6p/gx7yPyq/bGnJ3W1HvhGjUvfMh+UfUwlITgNr/9oACAEBAAY/AvxOsYwT5xkI4eUYgRiJesapns5qjDVGwkvziYy2HXgImdl05RaTletGJnadDnelwG2s8srhVfwIHcyiYkBIYTxrlcBuJF0qViOES0eHMYR9moK6HBUWl2Uf2jivrLCA42OWUdbqTWO1zrZVLvKD0CrkzqjmfpzgqOqlKdUcVd+nSJSGc58bvjX4C4LO9w69IIIszz8Y++H7TG8pXYS+cTQ2Ep/Ov+Th5CNU6Rz/AHDkP0j6wmeapeptXld60npdCXUayvjGqfGLKkuEynmJQdGylNkTKlG0fXCAVLK0K3eHhLKcAczLzhtofCJ/QXu5rB5XZjhCHUCahmPn5GEN/E5rr8MhC2/iQZp/zzEFxW638/7QpfPLtwvAdKynneOFpJ4dYKzx9BFoeI5iLCE2Qd7re7Y3bQ8dt1Od2Ryjpw2lo+F+RyjmNlNXlssMD6RiL3LvHM89rimOMZmOJjAD8X//2gAIAQEBAT8hvgzRDCWUiKiJDqNYtMvgInsjUepvSNMOz/bEFZ9whPPi/UEcGjpKeRPabAVOigm0mdTfITgscQhwD5J7hQJpVCIa8+ZQRMT/ANDkjjjnpGLEp8VUxBIhrpTQkMTgjkmHqP2OU+p44kbvQjg6mp6z4U49H8ThrczNDUyvlCGIOo8LdzBWE52kaewPaIa3Jwx0qohYDlHmpJ7f7cIQAiTAKXMJAULTJyRElgBstQAyiA3SNjNQCrAEkiQNJz7RhmLU3bBD0ULROAHBBkQFCdUTR8Bd2o3aFgQI4OA+Sbj4KCdgPaJmph7xtJJmX1Rg8CPonsRC+xZnPAjSKHci+aOgVACd2Msj8gIqUpVyIDSnIaPYIjI3yOHBiYfiNDyKMzpke5H0hTJTM4Gf1CLuat5W9tgjilBnmS8vcTJFGwIY4nqbgJBBBYiIKC/cZ8kNGiBJxUMCAZwDnApvggAMJwJ1KjCAcGAiZDACKNmINSZApjjhgDe7wPywLVnwf7dOYIxIEHAiShmGBEtQ25ojmIGYwEBtPYVV89YjhVSMBJJOX4cnZHoRbAh4XtBg+tbRCSQMiEQZiBungqZezYh9UOGgYEghaMJYhT8QHVHkWfJDya3mZ5RNv6n61+6ajS+D1mg5+TAIl7jdQoEJ7CJzfNeo07bHNPLwiJ5IkQ1cNekDx8eqOWXQPpUQPK4gsKMZjvejbMxg/qFLXU0CP0gIWBSmoh6T2Df+LjD8X7A/ip97VRRL9d+l/9oADAMBAQIBAwEAABAIIIU8sUIIIJkMAIJMAAJOsIIIIIMIIQIE1JCkLIIsIY7JcIJEgcJCy6EIIGAOIIFGEIIUIJwEIIIIOIIJDQQkdMIIIIAILGAIIIL/2gAIAQMBAT8QsKsDrhUZBZzxmsIHAT5SUeZ8CI73YknEbqHzCp+XJihUolqOFCSJj/bJ6tMIKqVnvkPwXiAIxHOyCZCh3BZB0rWAWAPDFRQumgisB1DBHB5KD2RSAiOHGozIENhpdmmYSMi2aCABYS5elA1CIvE2cWqH5Z332sIWIgE2emYmM1PAkHigkwHCN3Aznn2qAITg2CIgz0dmSLrO69aK2gA3R8W0nwCRJ9oFI7/DRkTOAAHnPeFsLLd+DY2kyMDoZp8FJliDKwAOxXlFrzuJ3LmWAAyt/iBwG1oXliNrI5vCITDHni6AObqcsAjmSYk3Ie6pjQr0Y/R+LM9iYJLSLm6/jC0FEcnJc9X/2gAIAQIBAT8QsBOJKLsXwAdk5SyP5CwmxB4T8KCCxOEbG7AjlR8kFHdyOZqbmMwkw0uAigS3Eb2tGdkCLHKeZGZvCLccOMwnTPX4DizKXEGAsAASSwEScFJ/83tAGT4IuCzoQB2cmoyHIWY6JChLGaRAluBi5EOkbkShiInRRKDQWA04uRrZFkF9D7YArhMCGpI5IzQaUkATBGzMzfHvC+5+hiG4GVoJ3BruyFFk8knth5a7HiBpNwB8fi2N/AD+kWMwQCJYBEJpkkHAmOUsIhsK0p2Lhn+i79D4tIQdxZMnlATJ6yIobpjJMA5NUmOJohAgAXN5dvwCvcZw7rFDu+L5AD9PhH97vkPrJBGGA6v/2gAIAQEBAT8QvyZC6lnlUimA6gIyReSMuOJCW7KHkzA8HHyvp/7JyivQUfU+lADWIbwN4ImGc0RqJjcI7EdEqwIUimYTJwJ/0niMg18IKFIjHuEFgGFB7NRHVDihGCICiExvEECAFfKYAeZBEbo7AYAUGXSb2epHMYZu6EiehiDgQnDG4A8EFPyCSDkkTJ+wBQDIU6lbYWBkzHkQVS4wIkQbjOM0xlpuJkNOtMOLUrG7wUUtosEM7b9bXyLB4wMS0CZlB1LbwAIG8UWljIEZcvOQBNQwRID7B9OLcBdwUA7KCJGL2NATFVnYw8lcAE4ABMkwA7oewl6G34DAdyjdWwLeAbXstU+B2gPBdoYzg+AnN/ZQCDaaiECRjWNxxOeRRl2bjQDCwIQeJ7QncPEA/qfwBY4jlE4uMxwmcIkSVZyAF9mdVPDUf2oTtHeRad1IS8W0hrU+cYZ6LEGWF2H/AOwKY2bmM7mqoA4RMrGAFZCLKRuXfxgi7oPRqdiFSxgD4lQjDJC/R4LjpC6kncIcYXublU5W4E5kLvftw6AgAFiCIggiIIMioJzLcexZ6r/VzAgAULdhqCLkxgKdDnwpEZqLvpoPpYcWbXszP8JvhFGxBQNE4vZ9BdzLCMHLYhElknipcxIWDMtZPVxMqJ5a44oO5CDCJckRIfwSGBg2jO0PmTeznvCPkbSExXdXYxQ2mKdQXc8oJoHYiUArDBRjDAOIkHSpqSSgqwn5YTDqFwCVCEZEBBPiWJzpNbv8o2QbsC3lacKArptX6SO3WEchwBhXMp49wL4BcSIKO/wV2TzPqBaoCJ6vkUxMUYpJugsj8dYPowIoVFd2Q+GE5yPSGCCJkn8RlM1XgC+CyhZiUCDEEKBIlc2lfIKZgwIuyF6LuOMJuyneQZGsSjxJPSlpULdwjU3U+ioTtz7sDYLYfQKpnEB+4uVPiRJus6cn6P8A/9k=' },
  { url: 'https://www.instagram.com/geslaisolamentos/', img: 'data:image/jpeg;base64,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' },
  { url: 'https://www.instagram.com/offispapelaria/', img: 'data:image/jpeg;base64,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' },
  { url: 'https://www.instagram.com/inovalabunicentro/', img: 'data:image/jpeg;base64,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' },
];

function renderBrands() {
  const grid = document.getElementById('brandsGrid');
  if (!grid) return;

  BRANDS.forEach(b => {
    const username = b.url.replace(/https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/$/, '');

    const card = document.createElement('a');
    card.href = b.url;
    card.target = '_blank';
    card.rel = 'noopener';
    card.className = 'brand-card';

    const avatar = document.createElement('div');
    avatar.className = 'brand-avatar';
    const img = document.createElement('img');
    img.className = 'brand-photo';
    img.src = b.img;
    img.alt = `@${username}`;
    img.loading = 'lazy';
    avatar.appendChild(img);

    const name = document.createElement('span');
    name.className = 'brand-name';
    name.textContent = `@${username}`;

    card.appendChild(avatar);
    card.appendChild(name);
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', renderBrands);
