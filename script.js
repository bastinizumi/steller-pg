/* ==========================================================================
   STELLAR LIVING — Interactive Showcase & Real-Life Scroll Engine
   Official Contact / WhatsApp: +91 90940 86085
   Client-provided Google Maps links matched 1-to-1 via Google Maps Place URLs:
     1. Lotus Luxury PG:  https://maps.app.goo.gl/9pwaGgMhQfX4qtRy5?g_st=awb
     2. D-Block Men's PG: https://maps.app.goo.gl/cPpxPVg9HWbVifsX7?g_st=awb
     3. S-Block Women's:  https://maps.app.goo.gl/U9s9hXemFbMLDzeN6?g_st=awb
     4. R-Block Women's:  https://maps.app.goo.gl/LiLYfgjURjb2qTDP9?g_st=aw
     5. K-Block Women's:  https://maps.app.goo.gl/5LULCkNUQHDjjDMFA?g_st=awb
     6. M-Block Men's PG: https://maps.app.goo.gl/oDVz5vyNMmhGV6NS8?g_st=awb
   ========================================================================== */

const WHATSAPP_NUMBER = '919094086085';
const SBLOCK_ALT_NUMBER = '+91 90439 25745';

const GALLERIES = {
  lotus: {
    key: 'lotus',
    tag: 'LOTUS LUXURY PG',
    title: 'Lotus Luxury PG — @ Gents Accommodation, Sholinganallur',
    branchValue: 'Lotus Luxury PG (Sholinganallur - Gents)',
    ctaLabel: 'Book Lotus PG Visit',
    photos: [
      {
        src: 'assets/lotus-pg/exterior.jpg',
        label: 'Palm-Lined Residence Exterior',
        caption: 'Flagship Lotus Luxury PG building exterior framed by lush palms & compound security in Sholinganallur (Est. Dec 5, 2014).'
      },
      {
        src: 'assets/lotus-pg/ac_room.jpg',
        label: 'Split AC Bedroom Suite',
        caption: 'Air-conditioned room featuring Onida Split AC, bright sliding window & cushioned single cots.'
      },
      {
        src: 'assets/lotus-pg/triple_room.jpg',
        label: 'Triple Room + 4-Door Wardrobe',
        caption: 'Spacious multi-sharing room with ceiling fan, curtains & built-in four-door personal cupboard.'
      },
      {
        src: 'assets/lotus-pg/lounge_tv.jpg',
        label: 'Common TV Lounge & Sofas',
        caption: 'Shared indoor hall with twin leatherette sofas, wall-mounted TV, wash basin & airy corridor.'
      },
      {
        src: 'assets/lotus-pg/balcony_lake.jpg',
        label: 'Balcony View Overlooking Waterfront',
        caption: 'Peaceful open balcony looking out onto palm trees and serene lake view.'
      },
      {
        src: 'assets/lotus-pg/lakefront_view.jpg',
        label: 'Scenic Lakefront Surroundings',
        caption: 'Calm green waterside backdrop right beside the compound — airy atmosphere.'
      },
      {
        src: 'assets/lotus-pg/bike_parking.jpg',
        label: 'Two-Wheeler Parking Yard',
        caption: 'Spacious dedicated open bike parking area shaded by compound trees.'
      },
      {
        src: 'assets/lotus-pg/shaded_parking.jpg',
        label: 'Shaded Driveway & Bike Bays',
        caption: 'Clean wide internal driveway & covered two-wheeler parking entrance.'
      },
      {
        src: 'assets/lotus-pg/twin_room.jpg',
        label: 'Twin Room with Striped Mattresses',
        caption: 'Bright two-share cot setup with large 4-door wardrobe and window drapes.'
      },
      {
        src: 'assets/lotus-pg/geyser_bath.jpg',
        label: 'Attached Bathroom + Hot Water Geyser',
        caption: 'Modern tiled washroom equipped with Crompton hot-water storage geyser.'
      },
      {
        src: 'assets/lotus-pg/washroom.jpg',
        label: 'Clean Tiled Western Washroom',
        caption: 'Hygienic attached bathroom with chrome mixer tap, health faucet & clean tilework.'
      }
    ]
  },
  's-block': {
    key: 's-block',
    tag: 'S-BLOCK REAL PHOTO',
    title: 'Stellar Womens PG — S-Block, Sholinganallur',
    branchValue: 'Stellar Womens PG, S-Block (Sholinganallur)',
    ctaLabel: 'Book S-Block Visit',
    photos: [
      {
        src: 'assets/s-block/exterior.jpg',
        label: 'S-Block Women’s PG — Building Exterior & Gate',
        caption: 'Dedicated 3-storey corner building with gated ground entrance, UPVC windows & official Stellar Living S-Block signage.'
      },
      {
        src: 'assets/s-block/triple_suite.jpg',
        label: 'Triple Sharing Room — Matching Cots & Linen',
        caption: 'Bright 3-sharing room in S-Block with solid walnut-finish headboards, matching linen, glossy marble tiles & wall switchboards.'
      },
      {
        src: 'assets/s-block/wardrobes_mirror.jpg',
        label: 'Personal Lockable Wardrobes & Vanity Mirror',
        caption: 'Dedicated full-height key-locked wooden wardrobe for each resident with a central wooden dressing mirror.'
      },
      {
        src: 'assets/s-block/triple_wardrobes.jpg',
        label: 'Spacious Multi-Sharing Room + Twin Lockers',
        caption: 'Balanced multi-sharing room spacing with individual lockers right beside the cots and bedside sockets.'
      },
      {
        src: 'assets/s-block/twin_wardrobe.jpg',
        label: '2-Share Wing & Dual-Tone Cupboard',
        caption: 'Clean two-bed layout pairing comfortable bedding with full-height lockable personal storage.'
      },
      {
        src: 'assets/s-block/corridor.jpg',
        label: 'Marble-Tiled Corridor & CCTV Surveillance',
        caption: 'Well-lit indoor hallway featuring marble-finish flooring, ceiling LEDs & 24/7 corridor CCTV camera.'
      },
      {
        src: 'assets/s-block/single_cot.jpg',
        label: 'Individual Cot & Bedside Charging Point',
        caption: 'Close-up of single cot setup showing cushioned mattress, wooden headboard & individual plug point.'
      },
      {
        src: 'assets/s-block/twin_share.jpg',
        label: 'Side-by-Side Twin Cots with Power Sockets',
        caption: 'Two beds positioned neatly with separate wall switchboards for each resident.'
      },
      {
        src: 'assets/s-block/staircase.jpg',
        label: 'Granite Stairwell & Stainless Railing',
        caption: 'Sturdy granite steps with stainless steel handrails and natural cross-ventilation screen.'
      }
    ]
  },
  'd-block': {
    key: 'd-block',
    tag: "D-BLOCK MEN'S PG",
    title: "Stellar Living Men's PG — D-Block, Sholinganallur",
    branchValue: "Stellar Living Men's PG, D-Block (Sholinganallur)",
    ctaLabel: 'Book D-Block Visit',
    photos: [
      {
        src: 'assets/d-block/ac_pink_suite.jpg',
        label: 'Split AC Twin Suite + Personal Lockers',
        caption: 'High-res view of D-Block Men’s AC room featuring Split AC, marble flooring, brand-new mattresses & lockable cupboards.'
      },
      {
        src: 'assets/d-block/twin_ac_room.jpg',
        label: 'Bright Twin AC Bedroom + EB Sub-Meter',
        caption: 'Split AC bedroom with cross-ventilated sliding windows, ceiling fan & dedicated individual electricity meter.'
      },
      {
        src: 'assets/d-block/exterior_gate.jpg',
        label: 'Modern Stone-Clad Facade & Wood-Slat Gate',
        caption: 'Secured main entrance gate & multi-floor textured stone exterior in Sholinganallur.'
      },
      {
        src: 'assets/d-block/courtyard_entry.jpg',
        label: 'Interlocking Paver Driveway Inside Gate',
        caption: 'Clean gated inner courtyard & covered ground-floor access shaded by greenery.'
      },
      {
        src: 'assets/d-block/single_cot_window.jpg',
        label: 'Brand-New Cot & Sliding Frosted Window',
        caption: 'Walnut-headboard cot with sealed Metroflex mattress, personal wooden locker & sliding frosted glass window.'
      },
      {
        src: 'assets/d-block/cot_drapes_view.jpg',
        label: 'Bedside Window & Heavy Drape Suite',
        caption: 'Calm bedroom corner with marble-finish tiles, charcoal privacy drapes & natural window light.'
      },
      {
        src: 'assets/d-block/wash_basin_mirror.jpg',
        label: 'Ceramic Wash Basin & Dressing Mirror',
        caption: 'Neat shared vanity corner with ceramic basin, wooden-framed mirror & patterned mosaic tilework.'
      },
      {
        src: 'assets/d-block/geyser_washroom.jpg',
        label: 'Attached Bath + Water Heater & Exhaust',
        caption: 'Modern patterned-tile bathroom equipped with instant hot-water geyser, exhaust fan & ventilated louvers.'
      }
    ]
  },
  'k-block': {
    key: 'k-block',
    tag: "K-BLOCK WOMEN'S PG",
    title: "Stellar Living Women's PG — K-Block, Karapakkam",
    branchValue: "Stellar Living Women's PG, K-Block (Karapakkam)",
    ctaLabel: 'Book K-Block Visit',
    photos: [
      {
        src: 'assets/k-block/triple_cots.jpg',
        label: 'Triple Sharing Suite — New Floral Mattresses',
        caption: 'Bright K-Block Karapakkam suite featuring three walnut-headboard cots with brand-new sealed mattresses & ivory tiled floor.'
      },
      {
        src: 'assets/k-block/cot_locker.jpg',
        label: 'Single Cot + Personal Wardrobe & Sockets',
        caption: 'Dedicated bed with individual multi-plug switchboard right beside it & dual-tone lockable personal wooden wardrobe.'
      },
      {
        src: 'assets/k-block/ac_window.jpg',
        label: 'Lloyd Split AC & Grilled Security Window',
        caption: 'Brand-new Lloyd Split AC fitted above grilled sliding security window for safe, ventilated comfort.'
      },
      {
        src: 'assets/k-block/basin_mixer.jpg',
        label: 'Teal Designer Wash Area & Brass Mixer Tap',
        caption: 'Sparkling clean corner Parryware wash basin, chrome shower/mixer unit & modern teal-motif tiles.'
      },
      {
        src: 'assets/k-block/washroom.jpg',
        label: 'Clean Attached Western Restroom',
        caption: 'Hygienic attached restroom fitted with flush cistern, stainless health faucet & anti-slip flooring.'
      }
    ]
  },
  'r-block': {
    key: 'r-block',
    tag: "R-BLOCK WOMEN'S PG",
    title: "Stellar Women's PG — R-Block, Sholinganallur",
    branchValue: "Stellar Women's PG, R-Block (Sholinganallur)",
    ctaLabel: 'Book R-Block Visit',
    photos: [
      {
        src: 'assets/r-block/entrance_porch.jpg',
        label: 'Entrance Foyer, Ramp & Security Gate',
        caption: 'Well-lit covered entry compound with checkered tiles, steps, ramp & designer steel gate.'
      },
      {
        src: 'assets/r-block/marble_room_lockers.jpg',
        label: 'Spacious Marble-Floored Room & Window',
        caption: 'Bright bedroom featuring UPVC grilled security window, tube lighting & personal pastel lockers.'
      },
      {
        src: 'assets/r-block/cot_blue_locker.jpg',
        label: 'Single Cot, Mattress & Personal Wooden Locker',
        caption: 'Walnut-headboard cot with striped Metroflex mattress, individual switchboard & sky-blue wooden locker.'
      },
      {
        src: 'assets/r-block/metroflex_bed.jpg',
        label: 'Metroflex Cushioned Mattress & Headboard',
        caption: 'Close-up of clean quilted Metroflex mattress & solid wooden headboard provided with each cot.'
      },
      {
        src: 'assets/r-block/room_balcony.jpg',
        label: 'Private Room Balcony & Ventilation Screen',
        caption: 'Open room balcony doorway with toughened glass railing, marble flooring & airflow jaali screen.'
      },
      {
        src: 'assets/r-block/pastel_wardrobes.jpg',
        label: 'Lockable Pastel Wooden Wardrobes',
        caption: 'Full-height individual wooden cupboards in pastel blue & pink with key locks for every resident.'
      },
      {
        src: 'assets/r-block/twin_blue_lockers.jpg',
        label: 'Numbered Individual Sky-Blue Lockers',
        caption: 'Dedicated key-locked wooden cupboards numbered per resident beside sturdy room doors.'
      },
      {
        src: 'assets/r-block/whirlpool_fridge.jpg',
        label: 'Common Whirlpool Refrigerator on Corridor',
        caption: 'Shared double-door Whirlpool fridge placed on bright granite landing outside rooms.'
      },
      {
        src: 'assets/r-block/corridor_3rd_floor.jpg',
        label: 'Bright Granite Floor Hallway (3rd Floor)',
        caption: 'Clean multi-storey granite corridor with numbered room doors, LED ceiling lights & sliding windows.'
      },
      {
        src: 'assets/r-block/corridor_eb_meters.jpg',
        label: 'Daylight Corridor & Individual EB Sub-Meters',
        caption: 'Cross-ventilated hallway with grilled end window and separate sub-meter board for transparent EB billing.'
      },
      {
        src: 'assets/r-block/balcony_washer.jpg',
        label: 'Balcony Utility & Automatic Washing Machine',
        caption: 'Top-load automatic washing machine installed on ventilated granite utility corner.'
      },
      {
        src: 'assets/r-block/washer_closeup.jpg',
        label: 'Digital Top-Load Washing Machine',
        caption: 'Modern digital automatic washing machine ready for regular resident laundry use.'
      },
      {
        src: 'assets/r-block/washer_bay.jpg',
        label: 'Dedicated Laundry Corner & Water Supply',
        caption: 'Clean indoor wash bay with dedicated plumbing taps, drainage & plug point.'
      },
      {
        src: 'assets/r-block/drinking_water_stairs.jpg',
        label: '20L RO Drinking Water & Granite Stairs',
        caption: 'Regular 20-litre mineral drinking water dispenser beside clean granite staircases with steel railings.'
      },
      {
        src: 'assets/r-block/geyser_bathroom.jpg',
        label: 'Attached Bathroom with Crompton Storage Geyser',
        caption: 'Marble-pattern tiled bathroom fitted with Crompton Versa storage geyser, shower & Western cistern.'
      },
      {
        src: 'assets/r-block/main_gate.jpg',
        label: 'Laser-Cut Steel Main Gate & Tiled Yard',
        caption: 'Secured wood-finish & stainless laser-cut compound gate for R-Block Women’s PG.'
      }
    ]
  }
};

const BRANCHES = [
  {
    id: 'lotus',
    name: 'Lotus Luxury PG',
    subtitle: '@ Gents Accommodation',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    street: 'Village Rd, 11th Cross St',
    gender: 'mens',
    genderLabel: "Men's PG",
    image: 'assets/lotus-pg/exterior.jpg',
    hasRealPhotos: true,
    photoCount: 11,
    formValue: 'Lotus Luxury PG (Sholinganallur - Gents)',
    landmark: '11th Cross St • Bike Parking & TV Lounge',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: 'Flagship • ✓ 11 Real Photos',
    mapUrl: 'https://maps.app.goo.gl/9pwaGgMhQfX4qtRy5?g_st=awb'
  },
  {
    id: 'd-block',
    name: "Stellar Living Men's PG",
    subtitle: 'D-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    street: 'Devaraj Nagar South, 2nd Main Rd',
    gender: 'mens',
    genderLabel: "Men's PG",
    image: 'assets/d-block/ac_pink_suite.jpg',
    imageClass: 'focus-mid',
    hasRealPhotos: true,
    photoCount: 8,
    formValue: "Stellar Living Men's PG, D-Block (Sholinganallur)",
    landmark: 'Devaraj Nagar South • Split AC Rooms',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: '✓ 8 Real Photos',
    mapUrl: 'https://maps.app.goo.gl/cPpxPVg9HWbVifsX7?g_st=awb'
  },
  {
    id: 's-block',
    name: 'Stellar Womens PG',
    subtitle: 'S-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    street: '24/1, Sholinganallur (Near ELCOT)',
    gender: 'womens',
    genderLabel: "Women's PG",
    image: 'assets/s-block/triple_suite.jpg',
    hasRealPhotos: true,
    photoCount: 9,
    formValue: 'Stellar Womens PG, S-Block (Sholinganallur)',
    landmark: `S-Block Contact: ${SBLOCK_ALT_NUMBER} • Near ELCOT`,
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: '✓ 9 Real Photos',
    mapUrl: 'https://maps.app.goo.gl/U9s9hXemFbMLDzeN6?g_st=awb'
  },
  {
    id: 'r-block',
    name: "Stellar Women's PG",
    subtitle: 'R-Block',
    area: 'sholinganallur',
    areaLabel: 'Sholinganallur',
    street: '21, Sarangapani St, Sholinganallur',
    gender: 'womens',
    genderLabel: "Women's PG",
    image: 'assets/r-block/entrance_porch.jpg',
    imageClass: 'focus-center',
    hasRealPhotos: true,
    photoCount: 16,
    formValue: "Stellar Women's PG, R-Block (Sholinganallur)",
    landmark: 'Sarangapani St • Balcony, Fridge & Washer',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: '✓ 16 Real Photos',
    mapUrl: 'https://maps.app.goo.gl/LiLYfgjURjb2qTDP9?g_st=aw'
  },
  {
    id: 'k-block',
    name: "Stellar Living Women's PG",
    subtitle: 'K-Block',
    area: 'karapakkam',
    areaLabel: 'Karapakkam',
    street: '408, Indira Gandhi St, Karapakkam',
    gender: 'womens',
    genderLabel: "Women's PG",
    image: 'assets/k-block/triple_cots.jpg',
    hasRealPhotos: true,
    photoCount: 5,
    formValue: "Stellar Living Women's PG, K-Block (Karapakkam)",
    landmark: 'Indira Gandhi St • Split AC Rooms',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: '✓ 5 Real Photos',
    mapUrl: 'https://maps.app.goo.gl/5LULCkNUQHDjjDMFA?g_st=awb'
  },
  {
    id: 'm-block',
    name: "Stellar Living Men's PG",
    subtitle: 'M-Block',
    area: 'karapakkam',
    areaLabel: 'Karapakkam',
    street: 'Kaliyamman Koil Beach Main Rd',
    gender: 'mens',
    genderLabel: "Men's PG",
    image: '',
    hasRealPhotos: false,
    formValue: "Stellar Living Men's PG, M-Block (Karapakkam)",
    landmark: 'Kaliyamman Koil Rd • Near Tech Parks',
    sharing: '1, 2, 3 & 4 Sharing',
    cooling: 'Mostly AC Rooms',
    priceRange: 'From ₹7,500 range',
    since: 'Karapakkam Men’s Wing',
    mapUrl: 'https://maps.app.goo.gl/oDVz5vyNMmhGV6NS8?g_st=awb'
  }
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* --------------------------------------------------------------------------
   Render 6 Royal Branch Cards (Genuine S-Block Photos + Clean Royal Crest for Rest)
   -------------------------------------------------------------------------- */
function renderBranches() {
  const grid = document.getElementById('branchesGrid');
  if (!grid) return;

  grid.innerHTML = BRANCHES.map((branch) => {
    const waPinText = `Hello Stellar Living, please share genuine photos and exact Google Maps pin for ${branch.name} (${branch.subtitle}, ${branch.areaLabel}).`;
    const mapAction = branch.mapUrl
      ? `<a href="${branch.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold-outline btn-sm">Google Map</a>`
      : `<a href="${buildWhatsAppUrl(waPinText)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold-outline btn-sm">WhatsApp Photos</a>`;

    const mediaMarkup = branch.hasRealPhotos
      ? `<img src="${branch.image}" alt="${branch.name} ${branch.subtitle} Genuine Photo" class="${branch.imageClass || ''}" />`
      : `<svg viewBox="0 0 100 100" fill="none" class="crest-placeholder" aria-label="${branch.name} Emblem">
          <path d="M16 40L47 14L57 22.4V18H67V30.8L75 37.5V74H16V40Z" fill="var(--brass)"/>
          <path d="M60 36C45.64 36 34 47.64 34 62C34 78.2 60 97 60 97C60 97 86 78.2 86 62C86 47.64 74.36 36 60 36Z" fill="var(--surface-stone)"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M60 40C47.85 40 38 49.85 38 62C38 75.8 60 93 60 93C60 93 82 75.8 82 62C82 49.85 72.15 40 60 40ZM60 52C54.48 52 50 56.48 50 62C50 67.52 54.48 72 60 72C65.52 72 70 67.52 70 62C70 56.48 65.52 52 60 52Z" fill="var(--ink)"/>
        </svg>`;

    const primaryAction = branch.hasRealPhotos
      ? `<button type="button" class="btn btn-royal-gold btn-sm open-sblock-gallery-btn" data-gallery="${branch.id}">${branch.photoCount} Photos →</button>`
      : `<button type="button" class="btn btn-royal-gold btn-sm book-branch-btn" data-branch="${branch.formValue}">Book Visit →</button>`;

    return `
      <article class="branch-3d-slot scroll-rise" data-area="${branch.area}" data-gender="${branch.gender}">
        <div class="branch-card-inner">
          <div class="branch-face branch-front">
            <div>
              <div class="branch-photo-head ${branch.hasRealPhotos ? '' : 'branch-crest-head'}">
                ${mediaMarkup}
                <div class="branch-photo-scrim">
                  <div class="visual-top-row">
                    <span class="gender-pill">${branch.genderLabel}</span>
                    <span class="area-pill">${branch.areaLabel}</span>
                  </div>
                  <span class="visual-sub-note">${branch.hasRealPhotos ? branch.since : `${branch.since} · Live Photos via WhatsApp`}</span>
                </div>
              </div>

              <div class="branch-body">
                <h3 class="branch-title">${branch.name}<span class="branch-subtitle">${branch.subtitle}</span></h3>
                <p class="branch-landmark">📍 ${branch.landmark}</p>
                <p class="branch-spec-line">${branch.sharing} · ${branch.cooling} · Wooden Closets · EB Extra</p>
              </div>
            </div>

            <div class="branch-actions">
              <button type="button" class="flip-btn" aria-label="Flip details for ${branch.name}">
                <span>Spec &amp; Map ↗</span>
              </button>
              ${primaryAction}
            </div>
          </div>

          <div class="branch-face branch-back">
            <div>
              <div class="back-header">
                <h4>${branch.name} — ${branch.subtitle}</h4>
                <button type="button" class="flip-btn" aria-label="Flip back">↩ Back</button>
              </div>
              <ul class="back-specs">
                <li><span>Address</span><strong>${branch.street}</strong></li>
                <li><span>Wing</span><strong>${branch.genderLabel}</strong></li>
                <li><span>Occupancy</span><strong>${branch.sharing}</strong></li>
                <li><span>Cooling</span><strong>${branch.cooling}</strong></li>
                <li><span>Price Range</span><strong>${branch.priceRange}</strong></li>
                <li><span>Contact</span><strong>${branch.id === 's-block' ? `+91 90940 86085 / ${SBLOCK_ALT_NUMBER}` : 'All-Inclusive (EB Extra)'}</strong></li>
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
   Shared Soft Bokeh Texture & Global Ambient Royal Embers
   -------------------------------------------------------------------------- */
function createGoldBokehTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 246, 214, 0.95)');
  grad.addColorStop(0.32, 'rgba(243, 210, 131, 0.55)');
  grad.addColorStop(0.7, 'rgba(224, 180, 92, 0.14)');
  grad.addColorStop(1, 'rgba(224, 180, 92, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

function initRoyalWebGL() {
  const canvas = document.getElementById('royalWebGL');
  if (!canvas || typeof THREE === 'undefined' || window.innerWidth <= 768) return;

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

  const bokehTex = createGoldBokehTexture();
  const dustCount = 180;
  const dustGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = Math.random() * 22 - 14;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xf3d283,
    map: bokehTex,
    size: 0.34,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending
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
      dustField.rotation.y = elapsed * 0.008 + mouseX * 0.035;
      dustField.rotation.x = mouseY * 0.025;
      dustField.position.y = (window.scrollY * 0.0014) % 4;
    }
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}

/* --------------------------------------------------------------------------
   CINEMATIC REAL-LIFE ARCHITECTURAL WALKTHROUGH (Zero Blank Frames + Hotspots)
   -------------------------------------------------------------------------- */
function initWalkthrough3DTour() {
  const track = document.getElementById('tour');
  const portals = Array.from(document.querySelectorAll('.walk-portal'));
  const chapterBtns = Array.from(document.querySelectorAll('.chapter-btn'));
  const hudStep = document.getElementById('tourHudStep');
  const progressFill = document.getElementById('tourProgressFill');
  const bokehCanvas = document.getElementById('tourCorridorCanvas');
  const seamBeam = document.getElementById('tourSeamBeam');
  const lensFlare = document.getElementById('tourLensFlare');
  const autoplayBtn = document.getElementById('tourAutoplayBtn');
  const autoplayLabel = document.getElementById('tourAutoplayLabel');
  const playIcon = document.getElementById('tourPlayIcon');
  const prevBtn = document.getElementById('tourPrevBtn');
  const nextBtn = document.getElementById('tourNextBtn');

  if (!track || portals.length === 0) return;

  const STEP_LABELS = [
    '01 / 04 — LOTUS AC SUITES',
    '02 / 04 — LOTUS WARDROBES',
    '03 / 04 — S-BLOCK LOCKERS',
    '04 / 04 — K-BLOCK KARAPAKKAM'
  ];

  // Interactive Hotspot Pins toggle (desktop tap/hover + mobile tap)
  document.querySelectorAll('.tour-pin').forEach((pin) => {
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = pin.classList.contains('is-open');
      document.querySelectorAll('.tour-pin.is-open').forEach((other) => {
        other.classList.remove('is-open');
        other.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        pin.classList.add('is-open');
        pin.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.tour-pin.is-open').forEach((pin) => {
      pin.classList.remove('is-open');
      pin.setAttribute('aria-expanded', 'false');
    });
  });

  if (track.classList.contains('tour-compact')) {
    let cur = 0;
    let compactAutoTimer = null;

    function setCompactAutoUI(playing) {
      if (!autoplayBtn) return;
      autoplayBtn.classList.toggle('is-playing', playing);
      autoplayBtn.setAttribute('aria-pressed', String(playing));
      if (playIcon) playIcon.textContent = playing ? '❚❚' : '▶';
      if (autoplayLabel) autoplayLabel.textContent = playing ? 'Pause Tour' : 'Auto Walkthrough';
    }

    function stopCompactAuto() {
      if (compactAutoTimer) {
        clearInterval(compactAutoTimer);
        compactAutoTimer = null;
      }
      setCompactAutoUI(false);
    }

    function showCompactChapter(nextIdx) {
      cur = ((nextIdx % portals.length) + portals.length) % portals.length;
      portals.forEach((p, idx) => {
        const active = idx === cur;
        p.classList.toggle('is-active', active);
        p.style.visibility = active ? 'visible' : 'hidden';
        p.style.opacity = active ? '1' : '0';
        p.style.zIndex = active ? '6' : '1';
      });
      chapterBtns.forEach((btn, idx) => btn.classList.toggle('active', idx === cur));
      if (hudStep) hudStep.textContent = STEP_LABELS[cur];
      if (progressFill) progressFill.style.width = `${((cur / (portals.length - 1)) * 100).toFixed(1)}%`;
    }

    chapterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopCompactAuto();
        showCompactChapter(Number(btn.dataset.target));
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => { stopCompactAuto(); showCompactChapter(cur - 1); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopCompactAuto(); showCompactChapter(cur + 1); });

    if (autoplayBtn) {
      autoplayBtn.addEventListener('click', () => {
        if (compactAutoTimer) {
          stopCompactAuto();
          return;
        }
        setCompactAutoUI(true);
        compactAutoTimer = setInterval(() => showCompactChapter(cur + 1), 3200);
      });
    }

    showCompactChapter(0);
    return;
  }

  // Subtle Floating Warm Sun-Motes Overlay (Replaces Empty Wireframe Grids)
  let moteRenderer = null;
  let moteScene = null;
  let moteCamera = null;
  let motes = null;

  if (bokehCanvas && typeof THREE !== 'undefined' && window.innerWidth > 768) {
    try {
      moteRenderer = new THREE.WebGLRenderer({ canvas: bokehCanvas, alpha: true, antialias: false });
      moteRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      moteRenderer.setSize(bokehCanvas.offsetWidth || window.innerWidth, bokehCanvas.offsetHeight || window.innerHeight);

      moteScene = new THREE.Scene();
      moteCamera = new THREE.PerspectiveCamera(
        52,
        (bokehCanvas.offsetWidth || window.innerWidth) / (bokehCanvas.offsetHeight || window.innerHeight),
        0.1,
        80
      );
      moteCamera.position.set(0, 0, 12);

      const bokehTex = createGoldBokehTexture();
      const count = 95;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 24;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pos[i * 3 + 2] = Math.random() * 14 - 4;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        color: 0xf7dca0,
        map: bokehTex,
        size: 0.48,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      motes = new THREE.Points(geo, mat);
      moteScene.add(motes);
    } catch (err) {
      moteRenderer = null;
    }
  }

  let smoothT = 0;
  let lookX = 0;
  let lookY = 0;
  let targetLookX = 0;
  let targetLookY = 0;

  window.addEventListener('resize', () => {
    if (moteRenderer && moteCamera && bokehCanvas) {
      const w = bokehCanvas.offsetWidth || window.innerWidth;
      const h = bokehCanvas.offsetHeight || window.innerHeight;
      moteCamera.aspect = w / h;
      moteCamera.updateProjectionMatrix();
      moteRenderer.setSize(w, h);
    }
  });

  let glideAnimId = null;
  let isAutoPlaying = false;
  let autoRafId = null;

  function setAutoplayUI(playing) {
    isAutoPlaying = playing;
    if (!autoplayBtn) return;
    autoplayBtn.classList.toggle('is-playing', playing);
    autoplayBtn.setAttribute('aria-pressed', String(playing));
    if (playIcon) playIcon.textContent = playing ? '❚❚' : '▶';
    if (autoplayLabel) autoplayLabel.textContent = playing ? 'Pause Tour' : 'Auto Walkthrough';
  }

  function stopAutoTour() {
    if (autoRafId) {
      cancelAnimationFrame(autoRafId);
      autoRafId = null;
    }
    if (isAutoPlaying) setAutoplayUI(false);
  }

  function smoothGlideTo(targetY, duration) {
    stopAutoTour();
    if (glideAnimId) cancelAnimationFrame(glideAnimId);
    const ms = duration || (window.innerWidth <= 768 ? 600 : 880);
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

  function jumpToStep(stepIdx) {
    const idx = Math.max(0, Math.min(portals.length - 1, stepIdx));
    const trackTop = track.offsetTop;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetY = trackTop + (idx / (portals.length - 1)) * scrollable;
    smoothGlideTo(targetY);
  }

  // Chapter Pill Navigation
  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => jumpToStep(Number(btn.dataset.target)));
  });

  // Prev / Next Arrow Navigation
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const cur = Math.min(portals.length - 1, Math.round(smoothT * (portals.length - 1)));
      jumpToStep(cur - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const cur = Math.min(portals.length - 1, Math.round(smoothT * (portals.length - 1)));
      jumpToStep(cur + 1);
    });
  }

  // One-Click Cinema Auto Walkthrough (glides smoothly without hijacking manual scroll)
  if (autoplayBtn) {
    autoplayBtn.addEventListener('click', () => {
      if (isAutoPlaying) {
        stopAutoTour();
        return;
      }
      if (glideAnimId) {
        cancelAnimationFrame(glideAnimId);
        glideAnimId = null;
      }

      const trackTop = track.offsetTop;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const currentProgress = Math.min(1, Math.max(0, (window.scrollY - trackTop) / scrollable));

      // If above #tour or near end, start cleanly at Chapter 01
      let startProgress = currentProgress >= 0.94 || window.scrollY < trackTop - 60 ? 0 : currentProgress;
      if (startProgress === 0) {
        window.scrollTo({ top: trackTop, behavior: 'instant' });
      }

      setAutoplayUI(true);
      const totalDurationMs = 13500;
      let lastTime = performance.now();

      function tick(now) {
        if (!isAutoPlaying) return;
        const dt = Math.min(64, now - lastTime);
        lastTime = now;
        startProgress = Math.min(1, startProgress + dt / totalDurationMs);
        window.scrollTo({ top: trackTop + startProgress * scrollable, behavior: 'instant' });
        if (startProgress < 1) {
          autoRafId = requestAnimationFrame(tick);
        } else {
          setAutoplayUI(false);
        }
      }
      autoRafId = requestAnimationFrame(tick);
    });
  }

  // Immediately pause Auto Walkthrough if visitor manually wheels/touches/presses keys
  window.addEventListener('wheel', stopAutoTour, { passive: true });
  window.addEventListener('touchstart', stopAutoTour, { passive: true });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clockStart = performance.now();

  function renderTourFrame(now) {
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const rawT = Math.min(1, Math.max(0, -rect.top / scrollable));

    const isMobile = window.innerWidth <= 768;
    const lerpRate = prefersReduced ? 1 : (isMobile ? 0.34 : 0.24);
    smoothT += (rawT - smoothT) * lerpRate;
    lookX += (targetLookX - lookX) * 0.08;
    lookY += (targetLookY - lookY) * 0.08;

    const totalIntervals = portals.length - 1;
    const u = smoothT * totalIntervals; // continuous 0.00 -> 3.00
    const activeIndex = Math.min(portals.length - 1, Math.round(u));

    if (hudStep) hudStep.textContent = STEP_LABELS[activeIndex];
    if (progressFill) progressFill.style.width = `${(smoothT * 100).toFixed(1)}%`;

    chapterBtns.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeIndex);
    });

    // Architectural Split Curtain Wipe + Forward Dolly Push (100% razor-sharp scenes, ZERO ghosting)
    const seg = Math.min(totalIntervals - 1, Math.floor(u));
    const frac = Math.min(1, Math.max(0, u - seg));
    const wipeRaw = Math.min(1, Math.max(0, (frac - 0.16) / 0.68));
    const wipe = wipeRaw * wipeRaw * (3 - 2 * wipeRaw);

    // Subtle living architectural camera breath even while idle
    const elapsedSec = (now - clockStart) * 0.001;
    const ambientBreath = prefersReduced ? 0 : Math.sin(elapsedSec * 0.7) * 0.014;
    const ambientDriftX = prefersReduced ? 0 : Math.sin(elapsedSec * 0.4) * 9;

    portals.forEach((portal, idx) => {
      const frame = portal.querySelector('.portal-frame');
      const img = portal.querySelector('img');
      const info = portal.querySelector('.portal-info');

      let opacity = 0;
      let zIndex = 1;
      let imgScale = 1.07 + ambientBreath;
      let clipRightPct = 0;
      const panX = -lookX * 14 + ambientDriftX;
      const panY = -lookY * 9;

      if (idx === seg) {
        opacity = isMobile ? 1 - wipe : (wipe >= 0.995 ? 0 : 1);
        zIndex = 6;
        clipRightPct = wipe * 100;
        imgScale = 1.0 + frac * 0.045 + Math.max(0, ambientBreath * 0.5);
      } else if (idx === seg + 1) {
        opacity = 1;
        zIndex = 4;
        clipRightPct = 0;
        imgScale = 1.0 + wipe * 0.02 + Math.max(0, ambientBreath * 0.5);
      }

      portal.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      portal.style.opacity = opacity.toFixed(3);
      portal.style.zIndex = String(zIndex);
      portal.classList.toggle('is-active', idx === activeIndex);

      if (isMobile) {
        portal.style.clipPath = 'none';
      } else {
        portal.style.clipPath = clipRightPct > 0.05 ? `inset(0 ${clipRightPct.toFixed(2)}% 0 0)` : 'none';
      }

      if (frame && img) {
        frame.style.clipPath = 'none';
        frame.style.transform = 'none';
        if (isMobile || prefersReduced || opacity <= 0.01) {
          img.style.transform = 'none';
        } else {
          img.style.transform = `scale(${imgScale.toFixed(3)}) translate3d(${(panX * 0.45).toFixed(1)}px, ${(panY * 0.45).toFixed(1)}px, 0)`;
        }
      }

      if (info) {
        info.style.opacity = '1';
        info.style.transform = 'none';
      }
    });

    // Glowing Champagne-Gold Vertical Curtain Seam moving in lockstep with wipe (desktop)
    if (seamBeam) {
      const seamVisible = !isMobile && wipe > 0.01 && wipe < 0.99;
      seamBeam.style.opacity = seamVisible ? Math.sin(wipe * Math.PI).toFixed(3) : '0';
      seamBeam.style.left = `${(100 - wipe * 100).toFixed(2)}%`;
    }

    // Warm golden ambient light sweep at room transitions
    if (lensFlare) {
      const flareAlpha = Math.sin(wipeRaw * Math.PI) * 0.28;
      lensFlare.style.opacity = flareAlpha.toFixed(3);
    }

    // Float subtle sun-motes slowly in depth across the real-life room photography
    if (moteRenderer && moteCamera && motes) {
      motes.position.z = ((smoothT * 14) % 6) - 2;
      motes.rotation.z = elapsedSec * 0.025;
      motes.position.x = -lookX * 0.45;
      motes.position.y = lookY * 0.35 + Math.sin(elapsedSec * 0.4) * 0.25;
      moteRenderer.render(moteScene, moteCamera);
    }

    requestAnimationFrame(renderTourFrame);
  }

  requestAnimationFrame(renderTourFrame);
}

/* --------------------------------------------------------------------------
   Real-Life Hero Scroll Parallax & Card Tilt + Gold Sheen
   -------------------------------------------------------------------------- */
function initScrollParallaxAndTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const heroFrame = document.querySelector('.hero-showcase .showcase-media');
  const updateParallax = () => {
    if (heroFrame && window.innerWidth > 900) {
      const shift = Math.min(24, window.scrollY * 0.04);
      heroFrame.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    }
  };
  window.addEventListener('scroll', updateParallax, { passive: true });
  updateParallax();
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

  // Progressive Scroll Rise (Desktop only — mobile always stays 100% crisp opacity: 1 so scrolling never traps hidden images)
  const riseEls = document.querySelectorAll('.scroll-rise');
  if (window.innerWidth > 900 && !window.location.hash && 'IntersectionObserver' in window) {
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
/* --------------------------------------------------------------------------
   Split Architectural Shutter Doors + Pin-Drop & Ring Preloader
   -------------------------------------------------------------------------- */
let curtainNavLock = false;

function setLoaderProgress(pct) {
  const numEl = document.getElementById('loaderPercent');
  const ring = document.getElementById('loaderRingProgress');
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  if (numEl) numEl.textContent = `${String(clamped).padStart(2, '0')}%`;
  if (ring) {
    const circ = 226;
    ring.style.strokeDashoffset = (circ * (1 - clamped / 100)).toFixed(1);
  }
}

function resetLabelCurtain() {
  curtainNavLock = false;
  document.documentElement.classList.remove('is-preloading', 'has-curtain-enter');
  const curtain = document.getElementById('labelCurtain');
  if (curtain) {
    curtain.classList.remove('is-covering', 'is-leaving', 'is-ready');
  }
}

function getCurtainDestinationLabel(href) {
  if (href.includes('photos.html')) return '02 · Photo Archive';
  if (href.includes('guide.html')) return '03 · Neighborhood & Stay Guide';
  if (href.includes('#contact')) return '04 · Direct Reservations';
  return '01 · Six OMR Residences';
}

function navigateWithCurtain(url, customLabel) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const curtain = document.getElementById('labelCurtain');
  const labelEl = document.getElementById('curtainPageLabel');
  const nextLabel = customLabel || getCurtainDestinationLabel(url);

  if (prefersReduced || !curtain) {
    window.location.href = url;
    return;
  }

  if (curtainNavLock) return;
  curtainNavLock = true;

  if (labelEl) labelEl.textContent = nextLabel;
  setLoaderProgress(18);
  try {
    sessionStorage.setItem('stellar_curtain_label', nextLabel);
  } catch (err) {
    /* ignore storage limits */
  }

  curtain.classList.remove('is-leaving', 'is-ready');
  void curtain.offsetWidth;
  curtain.classList.add('is-covering');

  setTimeout(() => {
    setLoaderProgress(92);
    curtain.classList.add('is-ready');
  }, 360);

  setTimeout(() => {
    setLoaderProgress(100);
    window.location.href = url;
  }, 660);
}

function initLabelCurtainTransition() {
  const curtain = document.getElementById('labelCurtain');
  const labelEl = document.getElementById('curtainPageLabel');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let storedLabel = '';
  try {
    storedLabel = sessionStorage.getItem('stellar_curtain_label') || '';
    sessionStorage.removeItem('stellar_curtain_label');
  } catch (err) {
    storedLabel = '';
  }

  if (curtain && document.documentElement.classList.contains('is-preloading') && !prefersReduced) {
    if (storedLabel && labelEl) labelEl.textContent = storedLabel;
    const isRouteSwap = Boolean(storedLabel);
    let pct = isRouteSwap ? 72 : 12;
    setLoaderProgress(pct);

    const stepTick = setInterval(() => {
      pct = Math.min(100, pct + (isRouteSwap ? 14 : 22));
      setLoaderProgress(pct);
      if (pct >= 100) {
        clearInterval(stepTick);
        curtain.classList.add('is-ready');
        setTimeout(() => {
          curtain.classList.add('is-leaving');
          setTimeout(resetLabelCurtain, 820);
        }, 120);
      }
    }, isRouteSwap ? 45 : 70);
  } else {
    resetLabelCurtain();
  }

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) resetLabelCurtain();
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      link.target === '_blank' ||
      link.hasAttribute('download')
    ) {
      return;
    }

    const rawHref = link.getAttribute('href') || '';
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('tel:') || rawHref.startsWith('mailto:')) {
      return;
    }

    let resolved;
    try {
      resolved = new URL(link.href, window.location.href);
    } catch (err) {
      return;
    }
    if (resolved.origin !== window.location.origin) return;
    if (resolved.pathname === window.location.pathname && resolved.search === window.location.search) return;

    e.preventDefault();
    navigateWithCurtain(rawHref);
  });
}

function jumpToBooking({ branch, room }) {
  const branchSelect = document.getElementById('branchSelect');
  const sharingSelect = document.getElementById('sharingSelect');
  const contact = document.getElementById('contact');

  if (!contact) {
    const params = new URLSearchParams();
    if (branch) params.set('branch', branch);
    if (room) params.set('room', room);
    const qs = params.toString();
    navigateWithCurtain(`index.html${qs ? `?${qs}` : ''}#contact`, '03 · Direct Reservations');
    return;
  }

  if (branch && branchSelect) branchSelect.value = branch;
  if (room && sharingSelect) sharingSelect.value = room;
  contact.scrollIntoView({ behavior: 'smooth' });
}

function initBooking() {
  document.querySelectorAll('.select-room-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      jumpToBooking({ room: btn.dataset.room });
    });
  });

  const params = new URLSearchParams(window.location.search);
  const branchParam = params.get('branch');
  const roomParam = params.get('room');
  const branchSelect = document.getElementById('branchSelect');
  const sharingSelect = document.getElementById('sharingSelect');

  if (branchParam && branchSelect) {
    if (Array.from(branchSelect.options).some((o) => o.value === branchParam)) {
      branchSelect.value = branchParam;
    }
  }
  if (roomParam && sharingSelect) {
    if (Array.from(sharingSelect.options).some((o) => o.value === roomParam)) {
      sharingSelect.value = roomParam;
    }
  }

  const form = document.getElementById('bookingForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const hp = document.getElementById('websiteHp');
    if (hp && hp.value.trim() !== '') return;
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
   Hero Live Architectural Auto-Reel
   -------------------------------------------------------------------------- */
function initHeroShowcaseReel() {
  const slides = Array.from(document.querySelectorAll('#heroReel .showcase-slide'));
  const dots = Array.from(document.querySelectorAll('#heroReelDots .reel-dot'));
  const tagEl = document.getElementById('heroReelTag');
  const titleEl = document.getElementById('heroReelTitle');
  if (slides.length === 0) return;

  const CAPTIONS = [
    { tag: '01 / 04 · LOTUS LUXURY PG (GENTS)', title: 'Split AC Suites · Sholinganallur' },
    { tag: '02 / 04 · LOTUS LUXURY PG', title: 'Built-In 4-Door Cupboards & Cots' },
    { tag: "03 / 04 · S-BLOCK WOMEN'S PG", title: 'Triple Sharing Suites · Sholinganallur' },
    { tag: "04 / 04 · K-BLOCK WOMEN'S PG", title: 'Karapakkam Cots & Split AC Wings' }
  ];

  let idx = 0;
  let timer = null;

  function showSlide(nextIdx) {
    idx = (nextIdx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    if (tagEl && CAPTIONS[idx]) tagEl.textContent = CAPTIONS[idx].tag;
    if (titleEl && CAPTIONS[idx]) titleEl.textContent = CAPTIONS[idx].title;
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slide));
      if (timer) clearInterval(timer);
      timer = setInterval(() => showSlide(idx + 1), 4200);
    });
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    timer = setInterval(() => showSlide(idx + 1), 4200);
  }
}

/* --------------------------------------------------------------------------
   Multi-Block Genuine Photo Gallery Lightbox Modal (Lotus PG 11 + S-Block 8)
   -------------------------------------------------------------------------- */
function initSBlockGalleryModal() {
  const modal = document.getElementById('galleryModal');
  const backdrop = document.getElementById('galleryBackdrop');
  const closeBtn = document.getElementById('galleryCloseBtn');
  const prevBtn = document.getElementById('galleryPrevBtn');
  const nextBtn = document.getElementById('galleryNextBtn');
  const mainImg = document.getElementById('galleryMainImg');
  const modalTitle = document.getElementById('galleryModalTitle');
  const countEl = document.getElementById('galleryCount');
  const captionEl = document.getElementById('galleryCaptionText');
  const thumbsEl = document.getElementById('galleryThumbs');
  const bookBtn = document.getElementById('galleryBookSblockBtn');
  const blockTabs = Array.from(document.querySelectorAll('#galleryBlockTabs .gal-tab'));

  if (!modal || !mainImg || !thumbsEl) return;

  let activeKey = 'lotus';
  let current = 0;
  let thumbBtns = [];

  function renderPhoto(idx) {
    const gal = GALLERIES[activeKey] || GALLERIES.lotus;
    const photos = gal.photos;
    current = (idx + photos.length) % photos.length;
    const item = photos[current];
    mainImg.src = item.src;
    mainImg.alt = item.label;
    if (countEl) {
      countEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')} • ${gal.tag}`;
    }
    if (captionEl) captionEl.textContent = `${item.label} — ${item.caption}`;
    thumbBtns.forEach((b, i) => b.classList.toggle('active', i === current));
  }

  function loadGalleryBlock(key, startIdx = 0) {
    activeKey = GALLERIES[key] ? key : 'lotus';
    const gal = GALLERIES[activeKey];
    if (modalTitle) modalTitle.textContent = gal.title;
    if (bookBtn) bookBtn.textContent = gal.ctaLabel;
    blockTabs.forEach((t) => t.classList.toggle('active', t.dataset.gallery === activeKey));

    thumbsEl.innerHTML = gal.photos
      .map(
        (p, i) => `
        <button type="button" class="gallery-thumb${i === 0 ? ' active' : ''}" data-idx="${i}" aria-label="View ${p.label}">
          <img src="${p.src}" alt="${p.label}" />
        </button>
      `
      )
      .join('');

    thumbBtns = Array.from(thumbsEl.querySelectorAll('.gallery-thumb'));
    thumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => renderPhoto(Number(btn.dataset.idx)));
    });
    renderPhoto(startIdx);
  }

  function openGallery(key = 'lotus', startIdx = 0) {
    loadGalleryBlock(key, startIdx);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeGallery() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-sblock-gallery-btn');
    if (trigger) {
      const startIdx = Number(trigger.dataset.photoIdx || 0);
      openGallery(trigger.dataset.gallery || 'lotus', Number.isFinite(startIdx) ? startIdx : 0);
    }
  });

  blockTabs.forEach((tab) => {
    tab.addEventListener('click', () => loadGalleryBlock(tab.dataset.gallery, 0));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderPhoto(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderPhoto(current + 1));
  if (closeBtn) closeBtn.addEventListener('click', closeGallery);
  if (backdrop) backdrop.addEventListener('click', closeGallery);

  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      const targetBranch = (GALLERIES[activeKey] || GALLERIES.lotus).branchValue;
      closeGallery();
      jumpToBooking({ branch: targetBranch });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft') renderPhoto(current - 1);
    if (e.key === 'ArrowRight') renderPhoto(current + 1);
  });
}

/* --------------------------------------------------------------------------
   3-Palette Luxury Theme Switcher, Stay Guide Directory & FAQ Accordion
   -------------------------------------------------------------------------- */
const THEME_META_COLORS = {
  brand: '#ffffff',
  midnight: '#080d1a',
  emerald: '#061812'
};

function applyTheme(themeKey) {
  const key = THEME_META_COLORS[themeKey] ? themeKey : 'brand';
  if (key === 'brand') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', key);
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_META_COLORS[key]);
  document.querySelectorAll('.theme-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.themeSet === key);
  });
  try {
    localStorage.setItem('stellar_palette_v3', key);
  } catch (err) {
    /* ignore storage errors */
  }
}

function initThemeSwitcher() {
  let saved = 'brand';
  try {
    saved = localStorage.getItem('stellar_palette_v3') || 'brand';
  } catch (err) {
    saved = 'brand';
  }
  applyTheme(saved);
  document.querySelectorAll('.theme-chip').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
  });
}

function renderGuideDirectory() {
  const grid = document.getElementById('guideDirectoryGrid');
  if (!grid) return;

  grid.innerHTML = BRANCHES.map((branch) => {
    const photosAction = branch.hasRealPhotos
      ? `<a href="photos.html#photo-blocks" class="btn btn-gold-outline btn-sm">${branch.photoCount} Photos →</a>`
      : '';
    return `
      <article class="directory-card">
        <div>
          <div class="directory-card-head">
            <div>
              <h3>${branch.name}</h3>
              <span class="branch-subtitle">${branch.subtitle}</span>
            </div>
            <span class="directory-pill">${branch.areaLabel} · ${branch.genderLabel}</span>
          </div>
          <ul class="directory-meta">
            <li><span>Street Address</span><strong>${branch.street}</strong></li>
            <li><span>Rooms &amp; Cooling</span><strong>${branch.sharing} · ${branch.cooling}</strong></li>
            <li><span>Storage</span><strong>Key-Locked Wooden Closets</strong></li>
            <li><span>Monthly Tier</span><strong>${branch.priceRange} (EB Extra)</strong></li>
            <li><span>Desk Number</span><strong>${branch.id === 's-block' ? `+91 90940 86085 / ${SBLOCK_ALT_NUMBER}` : '+91 90940 86085'}</strong></li>
          </ul>
        </div>
        <div class="directory-actions">
          <a href="${branch.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold-outline btn-sm">Google Map ↗</a>
          ${photosAction}
          <button type="button" class="btn btn-royal-gold btn-sm guide-book-btn" data-branch="${branch.formValue}">Enquire →</button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.guide-book-btn').forEach((btn) => {
    btn.addEventListener('click', () => jumpToBooking({ branch: btn.dataset.branch }));
  });
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });
}

/* --------------------------------------------------------------------------
   Bootstrap
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initThemeSwitcher();
  renderBranches();
  renderGuideDirectory();
  initFaqAccordion();
  initBranchFilters();
  initRoyalWebGL();
  initHeroShowcaseReel();
  initWalkthrough3DTour();
  initSBlockGalleryModal();
  initScrollParallaxAndTilt();
  initScrollAndNav();
  initBooking();
  initLabelCurtainTransition();
});
