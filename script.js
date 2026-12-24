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
   Global Ambient WebGL Royal Starlight Dust (Subtle Depth Across Entire Page)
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
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 12);

  const dustCount = 260;
  const dustGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = Math.random() * 24 - 16;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xf3d283,
    size: 0.065,
    transparent: true,
    opacity: 0.45
  });
  const dustField = new THREE.Points(dustGeo, dustMat);
  scene.add(dustField);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    const elapsed = clock.getElapsedTime();
    if (!prefersReduced) {
      dustField.rotation.y = elapsed * 0.006 + mouseX * 0.03;
      dustField.rotation.x = mouseY * 0.025;
      dustField.position.y = (window.scrollY * 0.0012) % 4;
    }
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}

/* --------------------------------------------------------------------------
   TRUE FIRST-PERSON 3D WALKTHROUGH TOUR (Three.js Corridor + Z-Space Portals)
   -------------------------------------------------------------------------- */
function initWalkthrough3DTour() {
  const track = document.getElementById('tour');
  const portals = Array.from(document.querySelectorAll('.walk-portal'));
  const chapterBtns = Array.from(document.querySelectorAll('.chapter-btn'));
  const hudStep = document.getElementById('tourHudStep');
  const progressFill = document.getElementById('tourProgressFill');
  const corridorCanvas = document.getElementById('tourCorridorCanvas');

  if (!track || portals.length === 0) return;

  const STEP_LABELS = [
    '01 / 04 — GRAND ARRIVAL',
    '02 / 04 — PRIVATE AC SUITE',
    '03 / 04 — SHARED RESIDENCES',
    '04 / 04 — LOUNGE & DINING'
  ];

  // Setup Three.js First-Person Architectural Corridor inside the sticky tour stage
  let corridorRenderer = null;
  let corridorScene = null;
  let corridorCamera = null;
  let movingLight = null;

  if (corridorCanvas && typeof THREE !== 'undefined') {
    try {
      corridorRenderer = new THREE.WebGLRenderer({ canvas: corridorCanvas, alpha: true, antialias: true });
      corridorRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      corridorRenderer.setSize(corridorCanvas.offsetWidth || window.innerWidth, corridorCanvas.offsetHeight || window.innerHeight);

      corridorScene = new THREE.Scene();
      corridorScene.fog = new THREE.FogExp2(0x050914, 0.028);

      corridorCamera = new THREE.PerspectiveCamera(
        58,
        (corridorCanvas.offsetWidth || window.innerWidth) / (corridorCanvas.offsetHeight || window.innerHeight),
        0.1,
        140
      );
      corridorCamera.position.set(0, 1.85, 6);

      // Architectural Lighting
      corridorScene.add(new THREE.AmbientLight(0xd9c39a, 0.55));
      movingLight = new THREE.PointLight(0xf3d283, 60, 42);
      movingLight.position.set(0, 4.6, 0);
      corridorScene.add(movingLight);

      const corridorFill = new THREE.PointLight(0x3a64cc, 28, 60);
      corridorFill.position.set(0, 3, -38);
      corridorScene.add(corridorFill);

      // Marble Floor Perspective Grid
      const grid = new THREE.GridHelper(160, 64, 0xe0b45c, 0x1c2b54);
      grid.position.y = -2.6;
      grid.position.z = -45;
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => { m.transparent = true; m.opacity = 0.38; });
      } else {
        grid.material.transparent = true;
        grid.material.opacity = 0.38;
      }
      corridorScene.add(grid);

      // Architectural Colonnade Pillars & Overhead Gold Beams
      const pillarMat = new THREE.MeshStandardMaterial({ color: 0x0e1836, metalness: 0.45, roughness: 0.4 });
      const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xe0b45c, metalness: 0.88, roughness: 0.22 });

      const pillarGeo = new THREE.BoxGeometry(0.68, 7.6, 0.68);
      const capGeo = new THREE.BoxGeometry(1.05, 0.26, 1.05);
      const beamGeo = new THREE.BoxGeometry(13.8, 0.22, 0.36);

      for (let i = 0; i < 16; i++) {
        const zPos = 4 - i * 6.5;

        [-6.6, 6.6].forEach((xPos) => {
          const pillar = new THREE.Mesh(pillarGeo, pillarMat);
          pillar.position.set(xPos, 1.2, zPos);
          corridorScene.add(pillar);

          const base = new THREE.Mesh(capGeo, goldTrimMat);
          base.position.set(xPos, -2.47, zPos);
          corridorScene.add(base);

          const capital = new THREE.Mesh(capGeo, goldTrimMat);
          capital.position.set(xPos, 4.9, zPos);
          corridorScene.add(capital);
        });

        const ceilingBeam = new THREE.Mesh(beamGeo, goldTrimMat);
        ceilingBeam.position.set(0, 5.1, zPos);
        corridorScene.add(ceilingBeam);
      }
    } catch (err) {
      corridorRenderer = null;
    }
  }

  let smoothT = 0;
  let lookX = 0;
  let lookY = 0;
  let targetLookX = 0;
  let targetLookY = 0;

  window.addEventListener('mousemove', (e) => {
    targetLookX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetLookY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('resize', () => {
    if (corridorRenderer && corridorCamera && corridorCanvas) {
      const w = corridorCanvas.offsetWidth || window.innerWidth;
      const h = corridorCanvas.offsetHeight || window.innerHeight;
      corridorCamera.aspect = w / h;
      corridorCamera.updateProjectionMatrix();
      corridorRenderer.setSize(w, h);
    }
  });

  // Silky custom eased scroll for chapter clicks (instant per-frame to avoid CSS smooth-scroll double-lag)
  let glideAnimId = null;
  function smoothGlideTo(targetY, duration) {
    if (glideAnimId) cancelAnimationFrame(glideAnimId);
    const ms = duration || (window.innerWidth <= 768 ? 650 : 950);
    const startY = window.scrollY;
    const delta = targetY - startY;
    const startTime = performance.now();

    function step(now) {
      const p = Math.min(1, (now - startTime) / ms);
      const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo({ top: startY + delta * ease, behavior: 'instant' });
      if (p < 1) {
        glideAnimId = requestAnimationFrame(step);
      } else {
        glideAnimId = null;
      }
    }
    step(startTime + 16);
  }

  // Chapter click jumps gently to that room's exact scroll depth
  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.target);
      const trackTop = track.offsetTop;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetY = trackTop + (idx / (portals.length - 1)) * scrollable;
      smoothGlideTo(targetY);
    });
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderTourFrame() {
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const rawT = Math.min(1, Math.max(0, -rect.top / scrollable));

    // Responsive damping: fast & snappy on mobile touch, silky Steadicam on desktop
    const isMobile = window.innerWidth <= 768;
    const lerpRate = prefersReduced ? 1 : (isMobile ? 0.16 : 0.085);
    smoothT += (rawT - smoothT) * lerpRate;
    lookX += (targetLookX - lookX) * 0.06;
    lookY += (targetLookY - lookY) * 0.06;

    const totalIntervals = portals.length - 1;
    const activeIndex = Math.min(portals.length - 1, Math.round(smoothT * totalIntervals));

    if (hudStep) hudStep.textContent = STEP_LABELS[activeIndex];
    if (progressFill) progressFill.style.width = `${(smoothT * 100).toFixed(1)}%`;

    chapterBtns.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeIndex);
    });

    // Mutually exclusive Z-space visibility: NEVER mix two overlapping chapters' text
    portals.forEach((portal, idx) => {
      const centerT = idx / totalIntervals;
      const d = (smoothT - centerT) * totalIntervals; // -1 = ahead, 0 = here, +1 = behind
      const absD = Math.abs(d);
      const frame = portal.querySelector('.portal-frame');
      const img = portal.querySelector('img');
      const info = portal.querySelector('.portal-info');

      let tz = 0;
      let scale = 1;

      if (d < 0) {
        tz = -760 * absD;
        scale = Math.max(0.5, 1 - absD * 0.34);
      } else {
        tz = 460 * d;
        scale = 1 + d * 0.24;
      }

      // Strictly fade out outgoing portal before incoming portal enters (< 0.48 half-window)
      const cardOpacity = absD >= 0.48 ? 0 : Math.pow(Math.max(0, 1 - absD / 0.48), 1.4);
      // Fade text out even earlier (< 0.28 half-window) so two titles/descriptions NEVER overlap
      const infoOpacity = absD >= 0.28 ? 0 : Math.pow(Math.max(0, 1 - absD / 0.28), 1.3);

      portal.style.visibility = cardOpacity <= 0.01 ? 'hidden' : 'visible';
      portal.style.transform = `translate3d(${(-lookX * 8).toFixed(1)}px, ${(-lookY * 5).toFixed(1)}px, ${tz.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      portal.style.opacity = cardOpacity.toFixed(3);
      portal.style.zIndex = String(Math.round(100 - absD * 20));
      portal.classList.toggle('is-active', absD < 0.35);

      if (info) {
        info.style.opacity = infoOpacity.toFixed(3);
      }

      // Gentle "Look Around" inside the active room (desktop)
      if (frame && img && absD < 0.48 && !prefersReduced && !isMobile) {
        frame.style.transform = `rotateY(${(lookX * 4).toFixed(2)}deg) rotateX(${(-lookY * 2.5).toFixed(2)}deg)`;
        img.style.transform = `scale(1.08) translate3d(${(-lookX * 12).toFixed(1)}px, ${(-lookY * 7).toFixed(1)}px, 0)`;
      }
    });

    // Advance Three.js First-Person Camera gently down the 3D Architectural Corridor
    if (corridorRenderer && corridorCamera) {
      const walkBob = prefersReduced ? 0 : Math.sin(smoothT * Math.PI * 8) * 0.025;
      corridorCamera.position.z = 6 - smoothT * 78;
      corridorCamera.position.y = 1.85 + walkBob - lookY * 0.25;
      corridorCamera.position.x = lookX * 0.55;
      corridorCamera.lookAt(lookX * 0.3, 1.5 - lookY * 0.15, corridorCamera.position.z - 16);

      if (movingLight) {
        movingLight.position.z = corridorCamera.position.z - 8;
      }
      corridorRenderer.render(corridorScene, corridorCamera);
    }

    requestAnimationFrame(renderTourFrame);
  }

  renderTourFrame();
}

/* --------------------------------------------------------------------------
   Real-Life Hero Scroll Parallax & Card Tilt + Gold Sheen
   -------------------------------------------------------------------------- */
function initScrollParallaxAndTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  if (!prefersReduced) {
    const heroFrame = document.querySelector('.scroll-parallax');
    const updateParallax = () => {
      if (heroFrame) {
        const offset = Math.min(44, window.scrollY * 0.06);
        heroFrame.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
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

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        document.querySelectorAll('.rise-pending').forEach((el) => el.classList.add('is-visible'));
      });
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
  initWalkthrough3DTour();
  initScrollParallaxAndTilt();
  initScrollAndNav();
  initBooking();
});
