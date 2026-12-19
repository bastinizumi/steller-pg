/* ==========================================================================
   STELLAR LIVING — 3D Interactive Engine & Branch Management
   Client WhatsApp / Phone: +91 90940 86085
   Client-provided Google Maps links (match 1-to-1 per block once confirmed):
     1. https://maps.app.goo.gl/LiLYfgjURjb2qTDP9?g_st=aw
     2. https://maps.app.goo.gl/wkJWe5H5qpvEvbKX6?g_st=aw
     3. https://maps.app.goo.gl/9pwaGgMhQfX4qtRy5?g_st=awb
     4. https://maps.app.goo.gl/cPpxPVg9HWbVifsX7?g_st=awb
     5. https://maps.app.goo.gl/5LULCkNUQHDjjDMFA?g_st=awb
     6. https://maps.app.goo.gl/oDVz5vyNMmhGV6NS8?g_st=awb
     7. https://maps.app.goo.gl/U9s9hXemFbMLDzeN6?g_st=awb
   ========================================================================== */

const WHATSAPP_NUMBER = '919094086085';

const BRANCHES = [
  {
    id: 'lotus',
    code: 'LOTUS',
    name: 'Lotus Luxury PG',
    subtitle: '@ Gents Accommodation',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    gender: 'mens',
    genderLabel: "Men's PG",
    themeClass: 'flagship-theme',
    formValue: 'Lotus Luxury PG (Sholinganallur - Gents)',
    landmark: 'Near ELCOT IT Park & Sholinganallur Hub',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: 'Flagship • Est. Dec 5, 2014',
    mapUrl: 'https://maps.app.goo.gl/LiLYfgjURjb2qTDP9?g_st=aw'
  },
  {
    id: 'd-block',
    code: 'D-BLK',
    name: "Stellar Living Men's PG",
    subtitle: 'D-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    gender: 'mens',
    genderLabel: "Men's PG",
    themeClass: 'mens-theme',
    formValue: "Stellar Living Men's PG, D-Block (Sholinganallur)",
    landmark: 'Close to ELCOT SEZ & Tech Campuses',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: 'Sholinganallur Men’s Wing',
    mapUrl: ''
  },
  {
    id: 's-block',
    code: 'S-BLK',
    name: 'Stellar Womens PG',
    subtitle: 'S-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    gender: 'womens',
    genderLabel: "Women's PG",
    themeClass: 'womens-theme',
    formValue: 'Stellar Womens PG, S-Block (Sholinganallur)',
    landmark: 'Near ELCOT & OMR Universities',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: 'Dedicated Women’s Block',
    mapUrl: ''
  },
  {
    id: 'r-block',
    code: 'R-BLK',
    name: "Stellar Women's PG",
    subtitle: 'R-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    gender: 'womens',
    genderLabel: "Women's PG",
    themeClass: 'womens-theme',
    formValue: "Stellar Women's PG, R-Block (Sholinganallur)",
    landmark: 'Easy Access to Sholinganallur IT Corridor',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: 'Dedicated Women’s Block',
    mapUrl: ''
  },
  {
    id: 'k-block',
    code: 'K-BLK',
    name: "Stellar Living Women's PG",
    subtitle: 'K-Block',
    area: 'karapakkam',
    areaLabel: 'Karapakkam',
    gender: 'womens',
    genderLabel: "Women's PG",
    themeClass: 'womens-theme',
    formValue: "Stellar Living Women's PG, K-Block (Karapakkam)",
    landmark: 'Close to Karapakkam IT Hubs & Colleges',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: 'Karapakkam Women’s Wing',
    mapUrl: ''
  },
  {
    id: 'm-block',
    code: 'M-BLK',
    name: "Stellar Living Men's PG",
    subtitle: 'M-Block',
    area: 'karapakkam',
    areaLabel: 'Karapakkam',
    gender: 'mens',
    genderLabel: "Men's PG",
    themeClass: 'mens-theme',
    formValue: "Stellar Living Men's PG, M-Block (Karapakkam)",
    landmark: 'Minutes from OMR Tech Parks & Universities',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: 'Karapakkam Men’s Wing',
    mapUrl: ''
  }
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* --------------------------------------------------------------------------
   Render Creative 3D Flip + Tilt Branch Cards
   -------------------------------------------------------------------------- */
function renderBranches() {
  const grid = document.getElementById('branchesGrid');
  if (!grid) return;

  grid.innerHTML = BRANCHES.map((branch) => {
    const waPinText = `Hi Stellar Living, please share the exact Google Maps location pin & room photos for ${branch.name} (${branch.subtitle}, ${branch.areaLabel}).`;
    const mapAction = branch.mapUrl
      ? `<a href="${branch.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">Google Map</a>`
      : `<a href="${buildWhatsAppUrl(waPinText)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">Get Map Pin</a>`;

    return `
      <article class="branch-3d-slot reveal" data-area="${branch.area}" data-gender="${branch.gender}">
        <div class="branch-card-inner">
          <!-- Front Face -->
          <div class="branch-face branch-front">
            <div>
              <div class="branch-visual ${branch.themeClass}">
                <div class="visual-top-row">
                  <span class="gender-pill ${branch.gender}">${branch.genderLabel}</span>
                  <span class="area-pill">${branch.areaLabel}</span>
                </div>
                <span class="visual-sub-note">${branch.since}</span>
                <span class="visual-block-badge" aria-hidden="true">${branch.code}</span>
              </div>

              <div class="branch-body">
                <h3 class="branch-title">${branch.name} <span style="color: var(--gold);">${branch.subtitle}</span></h3>
                <p class="branch-landmark">📍 ${branch.landmark}</p>
                <div class="branch-tags">
                  <span>${branch.sharing}</span>
                  <span>${branch.cooling}</span>
                  <span>All-Inclusive • EB Extra</span>
                </div>
              </div>
            </div>

            <div class="branch-actions">
              <button type="button" class="flip-btn" aria-label="Flip card for ${branch.name}">
                <span>🔄 Flip Details</span>
              </button>
              <button type="button" class="btn btn-primary btn-sm book-branch-btn" data-branch="${branch.formValue}">
                Book Visit
              </button>
            </div>
          </div>

          <!-- Back Face (3D Flip Specs) -->
          <div class="branch-face branch-back">
            <div>
              <div class="back-header">
                <h4>${branch.name} — ${branch.subtitle}</h4>
                <button type="button" class="flip-btn" aria-label="Flip back">↩ Back</button>
              </div>

              <ul class="back-specs">
                <li><span>Location</span><strong>${branch.areaLabel}, OMR</strong></li>
                <li><span>Category</span><strong>${branch.genderLabel}</strong></li>
                <li><span>Occupancy</span><strong>${branch.sharing}</strong></li>
                <li><span>Cooling</span><strong>${branch.cooling}</strong></li>
                <li><span>Price Range</span><strong>${branch.priceRange}</strong></li>
                <li><span>Billing</span><strong>All-Inclusive (EB Extra)</strong></li>
              </ul>
            </div>

            <div class="back-cta-group">
              ${mapAction}
              <button type="button" class="btn btn-primary btn-sm book-branch-btn" data-branch="${branch.formValue}">
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Attach flip & booking events
  grid.querySelectorAll('.flip-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const slot = btn.closest('.branch-3d-slot');
      if (slot) slot.classList.toggle('is-flipped');
    });
  });

  grid.querySelectorAll('.book-branch-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      jumpToBooking({ branch: btn.dataset.branch });
    });
  });
}

/* --------------------------------------------------------------------------
   Filter Tabs Logic
   -------------------------------------------------------------------------- */
function initBranchFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const cards = document.querySelectorAll('.branch-3d-slot');
      cards.forEach((card) => {
        card.classList.remove('is-flipped');
        const matches =
          filter === 'all' ||
          card.dataset.area === filter ||
          card.dataset.gender === filter;

        card.classList.toggle('hidden-card', !matches);
        if (matches) card.classList.add('is-visible');
      });
    });
  });
}

/* --------------------------------------------------------------------------
   True 3D Tilt & Cursor Glare Engine
   -------------------------------------------------------------------------- */
function init3DTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;
  if (prefersReduced || isTouch) return;

  // Generic tilt cards (Room cards, Bento cards, Radar, Contact card)
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y - rect.height / 2) / rect.height) * -9;
      const ry = ((x - rect.width / 2) / rect.width) * 9;

      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

  // 3D Branch Flip Slots (subtle tilt on unflipped cards + glare tracking)
  document.querySelectorAll('.branch-3d-slot').forEach((slot) => {
    const inner = slot.querySelector('.branch-card-inner');
    const faces = slot.querySelectorAll('.branch-face');

    slot.addEventListener('mousemove', (e) => {
      const rect = slot.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const mx = `${(x / rect.width) * 100}%`;
      const my = `${(y / rect.height) * 100}%`;
      faces.forEach((f) => {
        f.style.setProperty('--mx', mx);
        f.style.setProperty('--my', my);
      });

      if (!slot.classList.contains('is-flipped')) {
        const rx = ((y - rect.height / 2) / rect.height) * -8;
        const ry = ((x - rect.width / 2) / rect.width) * 8;
        inner.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    });

    slot.addEventListener('mouseleave', () => {
      if (!slot.classList.contains('is-flipped')) {
        inner.style.transform = '';
      }
    });
  });

  // Hero 3D Architectural Stage Parallax
  const heroStage = document.getElementById('heroStage');
  const stage3D = document.getElementById('stage3D');
  if (heroStage && stage3D) {
    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const rx = ((e.clientY - rect.top - rect.height / 2) / rect.height) * -14;
      const ry = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 14;
      stage3D.style.animation = 'none';
      stage3D.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    heroStage.addEventListener('mouseleave', () => {
      stage3D.style.transform = '';
      stage3D.style.animation = '';
    });
  }
}

/* --------------------------------------------------------------------------
   3D Perspective Particle Starfield & Mesh Canvas (Hero)
   -------------------------------------------------------------------------- */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  const points = [];
  const POINT_COUNT = 52;
  const mouse = { x: 0, y: 0 };

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  function seedPoints() {
    points.length = 0;
    for (let i = 0; i < POINT_COUNT; i++) {
      points.push({
        x: (Math.random() - 0.5) * 1400,
        y: (Math.random() - 0.5) * 900,
        z: Math.random() * 700 + 120,
        vz: -(Math.random() * 0.75 + 0.25),
        gold: i % 3 === 0
      });
    }
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    const fov = 420;
    const projected = [];

    for (const p of points) {
      if (!prefersReduced) {
        p.z += p.vz;
        if (p.z < 50) p.z = 820;
      }

      const scale = fov / (fov + p.z);
      const px = width * 0.5 + (p.x + mouse.x * 65) * scale;
      const py = height * 0.48 + (p.y + mouse.y * 45) * scale;
      const r = Math.max(0.9, 2.8 * scale);

      projected.push({ px, py, scale, gold: p.gold });

      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(245, 176, 65, ${0.65 * scale})`
        : `rgba(242, 92, 5, ${0.58 * scale})`;
      ctx.fill();
    }

    // Subtle 3D constellation connections
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const a = projected[i];
        const b = projected[j];
        const dist = Math.hypot(a.px - b.px, a.py - b.py);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 130) * 0.08})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!prefersReduced) {
      requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  resize();
  seedPoints();
  renderFrame();
}

/* --------------------------------------------------------------------------
   Navigation, Scroll Progress, Reveal & Stat Count-Up
   -------------------------------------------------------------------------- */
function initScrollAndNav() {
  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  const updateNavbarAndProgress = () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && maxScroll > 0) {
      progress.style.width = `${(scrollTop / maxScroll) * 100}%`;
    }
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 30);
    }
  };

  window.addEventListener('scroll', updateNavbarAndProgress, { passive: true });
  updateNavbarAndProgress();

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Progressive reveal observer: only hide elements strictly below the viewport when not deep-linked
  const revealAll = document.querySelectorAll('.reveal');
  const hasHash = Boolean(window.location.hash);

  if (!hasHash && 'IntersectionObserver' in window) {
    const thresholdY = window.innerHeight * 0.96;
    revealAll.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > thresholdY) {
        el.classList.add('reveal-pending');
      }
    });

    const sweepVisible = () => {
      const triggerBottom = window.innerHeight + 120;
      document.querySelectorAll('.reveal-pending:not(.is-visible)').forEach((el) => {
        if (el.getBoundingClientRect().top <= triggerBottom) {
          el.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 120px 0px' }
    );

    document.querySelectorAll('.reveal-pending').forEach((el) => observer.observe(el));
    window.addEventListener('scroll', sweepVisible, { passive: true });
    window.addEventListener('hashchange', () => {
      document.querySelectorAll('.reveal-pending').forEach((el) => el.classList.add('is-visible'));
    });
  }

  // Count-up stat numbers
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = `${target}${suffix}`;
        clearInterval(timer);
      } else {
        el.textContent = `${current}${suffix}`;
      }
    }, 35);
  });
}

/* --------------------------------------------------------------------------
   Booking Form Pre-fill & WhatsApp Redirect
   -------------------------------------------------------------------------- */
function jumpToBooking({ branch, room }) {
  const branchSelect = document.getElementById('branchSelect');
  const sharingSelect = document.getElementById('sharingSelect');
  const contact = document.getElementById('contact');

  if (branch && branchSelect) branchSelect.value = branch;
  if (room && sharingSelect) sharingSelect.value = room;
  if (contact) contact.scrollIntoView({ behavior: 'smooth' });
}

function initBooking() {
  document.querySelectorAll('.select-room-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      jumpToBooking({ room: btn.dataset.room });
    });
  });

  const form = document.getElementById('bookingForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const phone = document.getElementById('guestPhone').value.trim();
    const branch = document.getElementById('branchSelect').value;
    const sharing = document.getElementById('sharingSelect').value;
    const roomType = document.getElementById('roomType').value;
    const moveDate = document.getElementById('moveDate').value || 'Flexible';

    const message = [
      `Hello Stellar Living!`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Preferred Block: ${branch}`,
      `Sharing: ${sharing} (${roomType})`,
      `Move-in Date: ${moveDate}`,
      `Please share availability, tariff & exact Google Maps pin.`
    ].join('\n');

    if (status) {
      status.textContent = 'Opening WhatsApp with your enquiry details...';
    }
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  });
}

/* --------------------------------------------------------------------------
   Initialize Application
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderBranches();
  initBranchFilters();
  init3DTilt();
  initHeroCanvas();
  initScrollAndNav();
  initBooking();
});
