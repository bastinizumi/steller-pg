/* ==========================================================================
   STELLAR LIVING — Royal WebGL 3D Walkthrough & Real-Life Scroll Engine
   Official Contact / WhatsApp: +91 90940 86085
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
    name: 'Lotus Luxury PG',
    subtitle: '@ Gents Accommodation',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    gender: 'mens',
    genderLabel: "Men's PG",
    image: 'assets/residence_exterior.jpg',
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
    name: "Stellar Living Men's PG",
    subtitle: 'D-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    gender: 'mens',
    genderLabel: "Men's PG",
    image: 'assets/room_twin.jpg',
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
    name: 'Stellar Womens PG',
    subtitle: 'S-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    gender: 'womens',
    genderLabel: "Women's PG",
    image: 'assets/room_single.jpg',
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
    name: "Stellar Women's PG",
    subtitle: 'R-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    gender: 'womens',
    genderLabel: "Women's PG",
    image: 'assets/lounge_dining.jpg',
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
    name: "Stellar Living Women's PG",
    subtitle: 'K-Block',
    area: 'karapakkam',
    areaLabel: 'Karapakkam',
    gender: 'womens',
    genderLabel: "Women's PG",
    image: 'assets/room_single.jpg',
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
    name: "Stellar Living Men's PG",
    subtitle: 'M-Block',
    area: 'karapakkam',
    areaLabel: 'Karapakkam',
    gender: 'mens',
    genderLabel: "Men's PG",
    image: 'assets/room_twin.jpg',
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
   Render 6 Royal Branch Cards with Photo Header + 3D Flip Specs
   -------------------------------------------------------------------------- */
function renderBranches() {
  const grid = document.getElementById('branchesGrid');
  if (!grid) return;

  grid.innerHTML = BRANCHES.map((branch) => {
    const waPinText = `Hello Stellar Living, please share real photos and exact Google Maps pin for ${branch.name} (${branch.subtitle}, ${branch.areaLabel}).`;
    const mapAction = branch.mapUrl
      ? `<a href="${branch.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold-outline btn-sm">Google Map</a>`
      : `<a href="${buildWhatsAppUrl(waPinText)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold-outline btn-sm">Get Map Pin</a>`;

    return `
      <article class="branch-3d-slot scroll-rise" data-area="${branch.area}" data-gender="${branch.gender}">
        <div class="branch-card-inner">
          <div class="branch-face branch-front">
            <div>
              <div class="branch-photo-head">
                <img src="${branch.image}" alt="${branch.name} ${branch.subtitle}" loading="lazy" />
                <div class="branch-photo-scrim">
                  <div class="visual-top-row">
                    <span class="gender-pill">${branch.genderLabel}</span>
                    <span class="area-pill">${branch.areaLabel}</span>
                  </div>
                  <span class="visual-sub-note">${branch.since}</span>
                </div>
              </div>

              <div class="branch-body">
                <h3 class="branch-title">${branch.name} <span style="color: var(--gold-bright);">${branch.subtitle}</span></h3>
                <p class="branch-landmark">📍 ${branch.landmark}</p>
                <div class="branch-tags">
                  <span>${branch.sharing}</span>
                  <span>${branch.cooling}</span>
                  <span>All-Inclusive • EB Extra</span>
                </div>
              </div>
            </div>

            <div class="branch-actions">
              <button type="button" class="flip-btn" aria-label="Flip details for ${branch.name}">
                <span>✦ Block Specs</span>
              </button>
              <button type="button" class="btn btn-royal-gold btn-sm book-branch-btn" data-branch="${branch.formValue}">
                Book Visit
              </button>
            </div>
          </div>

          <div class="branch-face branch-back">
            <div>
              <div class="back-header">
                <h4>${branch.name} — ${branch.subtitle}</h4>
                <button type="button" class="flip-btn" aria-label="Flip back">↩ Back</button>
              </div>
              <ul class="back-specs">
                <li><span>Location</span><strong>${branch.areaLabel}, OMR</strong></li>
                <li><span>Wing</span><strong>${branch.genderLabel}</strong></li>
                <li><span>Occupancy</span><strong>${branch.sharing}</strong></li>
                <li><span>Cooling</span><strong>${branch.cooling}</strong></li>
                <li><span>Price Range</span><strong>${branch.priceRange}</strong></li>
                <li><span>Billing</span><strong>All-Inclusive (EB Extra)</strong></li>
              </ul>
            </div>

            <div class="back-cta-group">
              ${mapAction}
              <button type="button" class="btn btn-royal-gold btn-sm book-branch-btn" data-branch="${branch.formValue}">
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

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
   Filter Tabs
   -------------------------------------------------------------------------- */
function initBranchFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      document.querySelectorAll('.branch-3d-slot').forEach((card) => {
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
   Real-Time Three.js WebGL 3D Royal Architectural Atrium (Scroll-Driven)
   -------------------------------------------------------------------------- */
function initRoyalWebGL() {
  const canvas = document.getElementById('royalWebGL');
  if (!canvas || typeof THREE === 'undefined') return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (err) {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050914, 0.045);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.4, 10);

  // Warm Royal Gold & Velvet Sapphire Architectural Lighting
  const ambientLight = new THREE.AmbientLight(0xd8c398, 0.65);
  scene.add(ambientLight);

  const goldKeyLight = new THREE.PointLight(0xf3d283, 45, 35);
  goldKeyLight.position.set(5, 6, 8);
  scene.add(goldKeyLight);

  const navyRimLight = new THREE.PointLight(0x3b67d6, 26, 35);
  navyRimLight.position.set(-7, -3, 4);
  scene.add(navyRimLight);

  // Brushed Champagne Gold Architectural Arches / Colonnade Group
  const atriumGroup = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe0b45c,
    metalness: 0.88,
    roughness: 0.24
  });

  const deepGoldWireMat = new THREE.MeshStandardMaterial({
    color: 0xb88b32,
    metalness: 0.78,
    roughness: 0.32,
    transparent: true,
    opacity: 0.35
  });

  const arches = [];
  for (let i = 0; i < 9; i++) {
    const ringGeo = new THREE.TorusGeometry(4.2 + (i % 2) * 0.45, 0.035, 16, 80);
    const arch = new THREE.Mesh(ringGeo, i % 2 === 0 ? goldMat : deepGoldWireMat);
    arch.position.z = -i * 3.8;
    arch.rotation.z = i * 0.28;
    atriumGroup.add(arch);
    arches.push(arch);
  }
  scene.add(atriumGroup);

  // Drifting Warm Golden Dust Motes in 3D Space
  const dustCount = 320;
  const dustGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 26;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 2] = Math.random() * 34 - 28;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xf3d283,
    size: 0.075,
    transparent: true,
    opacity: 0.65
  });
  const dustField = new THREE.Points(dustGeo, dustMat);
  scene.add(dustField);

  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let smoothScroll = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    const elapsed = clock.getElapsedTime();
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetScroll = window.scrollY / maxScroll;

    smoothScroll += (targetScroll - smoothScroll) * 0.06;
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    if (!prefersReduced) {
      // Live continuous rotation + real-life camera walkthrough synchronized with page scroll
      camera.position.z = 10 - smoothScroll * 22;
      camera.position.x = mouseX * 0.9 + Math.sin(smoothScroll * Math.PI * 1.5) * 1.1;
      camera.position.y = 0.4 - mouseY * 0.6 + Math.cos(smoothScroll * Math.PI) * 0.4;
      camera.lookAt(mouseX * 0.3, 0, camera.position.z - 12);

      arches.forEach((arch, idx) => {
        arch.rotation.z += 0.0012 * (idx % 2 === 0 ? 1 : -1);
        arch.rotation.x = Math.sin(elapsed * 0.35 + idx) * 0.06;
      });

      dustField.rotation.y = elapsed * 0.025;
      goldKeyLight.position.x = Math.sin(elapsed * 0.45) * 6;
      goldKeyLight.position.z = camera.position.z - 4;
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   Real-Life Scroll Parallax & Card Tilt + Gold Sheen
   -------------------------------------------------------------------------- */
function initScrollParallaxAndTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  // Scroll-driven image parallax & showcase glide
  if (!prefersReduced) {
    const heroFrame = document.querySelector('.scroll-parallax');
    const tourImgs = document.querySelectorAll('.parallax-img');

    const updateParallax = () => {
      const sy = window.scrollY;
      if (heroFrame) {
        const offset = Math.min(48, sy * 0.06);
        heroFrame.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      tourImgs.forEach((img) => {
        const rect = img.parentElement.getBoundingClientRect();
        const centerDist = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        img.style.transform = `scale(1.12) translate3d(0, ${(centerDist * -24).toFixed(1)}px, 0)`;
      });
    };

    window.addEventListener('scroll', updateParallax, { passive: true });
    updateParallax();
  }

  if (prefersReduced || isTouch) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y - rect.height / 2) / rect.height) * -7;
      const ry = ((x - rect.width / 2) / rect.width) * 7;

      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  });

  document.querySelectorAll('.branch-3d-slot').forEach((slot) => {
    const inner = slot.querySelector('.branch-card-inner');
    slot.addEventListener('mousemove', (e) => {
      if (slot.classList.contains('is-flipped')) return;
      const rect = slot.getBoundingClientRect();
      const rx = ((e.clientY - rect.top - rect.height / 2) / rect.height) * -6;
      const ry = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 6;
      inner.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    slot.addEventListener('mouseleave', () => {
      if (!slot.classList.contains('is-flipped')) inner.style.transform = '';
    });
  });
}

/* --------------------------------------------------------------------------
   Navigation, Scroll Progress, Progressive Rise & Count-Up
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

  // Progressive Scroll Rise
  const riseEls = document.querySelectorAll('.scroll-rise');
  if (!window.location.hash && 'IntersectionObserver' in window) {
    const thresholdY = window.innerHeight * 0.96;
    riseEls.forEach((el) => {
      if (el.getBoundingClientRect().top > thresholdY) {
        el.classList.add('rise-pending');
      }
    });

    const sweepVisible = () => {
      const triggerBottom = window.innerHeight + 120;
      document.querySelectorAll('.rise-pending:not(.is-visible)').forEach((el) => {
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

    document.querySelectorAll('.rise-pending').forEach((el) => observer.observe(el));
    window.addEventListener('scroll', sweepVisible, { passive: true });
    window.addEventListener('hashchange', () => {
      document.querySelectorAll('.rise-pending').forEach((el) => el.classList.add('is-visible'));
    });
  }

  // Stat count-up
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 20));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = `${target}${suffix}`;
        clearInterval(timer);
      } else {
        el.textContent = `${current}${suffix}`;
      }
    }, 40);
  });
}

/* --------------------------------------------------------------------------
   Booking & WhatsApp Concierge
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
      `Suite Sharing: ${sharing} (${roomType})`,
      `Move-in Date: ${moveDate}`,
      `Please share availability, actual room photos & exact Google Maps pin.`
    ].join('\n');

    if (status) {
      status.textContent = 'Opening WhatsApp Concierge with your enquiry details...';
    }
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  });
}

/* --------------------------------------------------------------------------
   Bootstrap
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderBranches();
  initBranchFilters();
  initRoyalWebGL();
  initScrollParallaxAndTilt();
  initScrollAndNav();
  initBooking();
});
