/* ===================================
   كرين مدني - ملف الجافا سكريبت الرئيسي
   =================================== */

// ===================================
// البيانات الوهمية (Mock Data)
// ===================================

const CARS_DATA = [
  {
    id: 1,
    make: "تويوتا",
    model: "كامري",
    year: 2022,
    price: 85000,
    currency: "ريال",
    km: 32000,
    fuel: "بنزين",
    transmission: "أوتوماتيك",
    color: "أبيض لؤلؤي",
    condition: "ممتاز",
    badge: "مميز",
    emoji: "🚗",
    seats: 5,
    cylinder: 4,
    city: "الرياض",
    featured: true,
    description: "سيارة تويوتا كامري 2022 بحالة ممتازة، فل أوبشن، بدون حوادث، السيارة محافظة عليها بالكامل.",
    features: ["كاميرا خلفية", "مثبت سرعة", "شاشة لمس 9 بوصة", "حساسات ركن أمامية وخلفية", "مقاعد جلدية", "فتحة سقف"],
  },
  {
    id: 2,
    make: "هيونداي",
    model: "توسان",
    year: 2023,
    price: 112000,
    currency: "ريال",
    km: 15000,
    fuel: "بنزين",
    transmission: "أوتوماتيك",
    color: "رمادي معدني",
    condition: "جديد",
    badge: "جديد",
    emoji: "🚙",
    seats: 5,
    cylinder: 4,
    city: "جدة",
    featured: true,
    description: "هيونداي توسان 2023، وارد الوكالة، ضمان سنتين، لم تستخدم إلا قليلاً.",
    features: ["نظام ملاحة", "بلوتوث", "شاحن لاسلكي", "مقاعد مدفأة", "فرامل طارئة ذكية", "رادار أمامي"],
  },
  {
    id: 3,
    make: "نيسان",
    model: "باترول",
    year: 2021,
    price: 195000,
    currency: "ريال",
    km: 65000,
    fuel: "بنزين",
    transmission: "أوتوماتيك",
    color: "أسود",
    condition: "جيد جداً",
    badge: null,
    emoji: "🛻",
    seats: 8,
    cylinder: 8,
    city: "الدمام",
    featured: false,
    description: "باترول 2021 هاي ترم، محرك V8، فل أوبشن، بدون حوادث.",
    features: ["دفع رباعي", "شاشة 12 بوصة", "كاميرات 360", "مقاعد VIP خلفية", "نظام صوتي Bose", "تحكم بالتضاريس"],
  },
  {
    id: 4,
    make: "مرسيدس",
    model: "E200",
    year: 2022,
    price: 245000,
    currency: "ريال",
    km: 28000,
    fuel: "بنزين",
    transmission: "أوتوماتيك",
    color: "أزرق داكن",
    condition: "ممتاز",
    badge: "مميز",
    emoji: "🏎️",
    seats: 5,
    cylinder: 4,
    city: "الرياض",
    featured: true,
    description: "مرسيدس E200 2022، فارهة، لوحات خاصة، بحالة نظيفة جداً.",
    features: ["MBUX", "شاشات مزدوجة", "مقاعد امباشير", "تدليك الظهر", "طيف LED محيطي", "بارك ترونيك"],
  },
  {
    id: 5,
    make: "هوندا",
    model: "سيفيك",
    year: 2023,
    price: 72000,
    currency: "ريال",
    km: 8000,
    fuel: "بنزين",
    transmission: "أوتوماتيك",
    color: "أحمر",
    condition: "جديد",
    badge: "جديد",
    emoji: "🚘",
    seats: 5,
    cylinder: 4,
    city: "جدة",
    featured: false,
    description: "هوندا سيفيك 2023، اقتصادية في الوقود، شباب، ضمان الوكالة.",
    features: ["Honda Sensing", "Apple CarPlay", "Android Auto", "وقود اقتصادي", "ضمان وكالة 3 سنوات"],
  },
  {
    id: 6,
    make: "كيا",
    model: "سبورتاج",
    year: 2022,
    price: 98000,
    currency: "ريال",
    km: 42000,
    fuel: "هايبرد",
    transmission: "أوتوماتيك",
    color: "أبيض",
    condition: "جيد جداً",
    badge: null,
    emoji: "🚙",
    seats: 5,
    cylinder: 4,
    city: "الرياض",
    featured: false,
    description: "كيا سبورتاج هايبرد 2022، اقتصادي جداً في الوقود، تصميم عصري.",
    features: ["هايبرد", "شاشة 12 بوصة", "تحكم مناخي ثنائي", "مشغل موسيقى ممتاز", "كاميرا خلفية HD"],
  },
  {
    id: 7,
    make: "BMW",
    model: "X5",
    year: 2021,
    price: 320000,
    currency: "ريال",
    km: 55000,
    fuel: "بنزين",
    transmission: "أوتوماتيك",
    color: "أبيض ألباين",
    condition: "ممتاز",
    badge: "مميز",
    emoji: "🏎️",
    seats: 7,
    cylinder: 6,
    city: "الدمام",
    featured: true,
    description: "BMW X5 2021 xDrive40i، وارد الشركة، بحالة ممتازة.",
    features: ["iDrive 7", "نظام هارمان", "شاشة بانورامية", "مقاعد 7 أشخاص", "محرك 6 سلندر", "4X4"],
  },
  {
    id: 8,
    make: "لكزس",
    model: "ES350",
    year: 2020,
    price: 178000,
    currency: "ريال",
    km: 88000,
    fuel: "بنزين",
    transmission: "أوتوماتيك",
    color: "ذهبي",
    condition: "جيد",
    badge: null,
    emoji: "🚗",
    seats: 5,
    cylinder: 6,
    city: "جدة",
    featured: false,
    description: "لكزس ES350 2020، خليجي، فل أوبشن، صيانة الوكالة.",
    features: ["محرك V6", "شاشة 12 بوصة", "Mark Levinson صوت", "فتحة سقف بانورامية", "تكييف خلفي"],
  },
];

// بيانات التعليقات الوهمية
const REVIEWS_DATA = {
  1: [
    { id: 1, name: "أحمد العمري", avatar: "أ", date: "منذ أسبوعين", rating: 5, text: "سيارة ممتازة وبحالة رائعة، المالك صادق في الوصف والسعر معقول جداً. أنصح بشدة!" },
    { id: 2, name: "سارة المطيري", avatar: "س", date: "منذ 3 أسابيع", rating: 4, text: "السيارة نظيفة جداً والتواصل كان سريعاً. الأوراق مرتبة وبدون أي مشاكل." },
  ],
  2: [
    { id: 3, name: "محمد الزهراني", avatar: "م", date: "منذ 5 أيام", rating: 5, text: "توسان 2023 بالفعل ممتازة، قليلة الاستخدام وكأنها من المعرض مباشرة!" },
  ],
  default: [
    { id: 99, name: "خالد السلمي", avatar: "خ", date: "منذ شهر", rating: 5, text: "تجربة شراء رائعة مع كرين مدني. الشفافية والأمانة أهم ما يميزهم." },
  ],
};

// بيانات الفريق
const TEAM_DATA = [
  { name: "عبدالله الكريم", role: "المدير التنفيذي", bio: "خبرة أكثر من 15 عاماً في مجال السيارات المستعملة.", emoji: "👨‍💼" },
  { name: "فهد الشمري", role: "خبير تقييم السيارات", bio: "يقيّم أكثر من 500 سيارة شهرياً بدقة احترافية عالية.", emoji: "🔧" },
  { name: "نوره الحربي", role: "مديرة خدمة العملاء", bio: "تضمن تجربة شراء سلسة وخدمة ما بعد البيع المميزة.", emoji: "👩‍💻" },
  { name: "سلطان العتيبي", role: "مستشار مبيعات", bio: "يساعدك في اختيار السيارة المناسبة لاحتياجاتك وميزانيتك.", emoji: "🤝" },
];

// ===================================
// الأدوات المساعدة (Utilities)
// ===================================

/** عرض تنبيه (Toast) */
function showToast(message, type = 'success', icon = '✅') {
  const container = document.getElementById('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icon}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

function createToastContainer() {
  const c = document.createElement('div');
  c.id = 'toast-container';
  c.className = 'toast-container';
  document.body.appendChild(c);
  return c;
}

/** تنسيق السعر */
function formatPrice(price) {
  return price.toLocaleString('ar-SA') + ' ريال';
}

/** إنشاء نجوم التقييم */
function renderStars(rating) {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

/** حساب عمر الإعلان */
function timeAgo(date) {
  return date;
}

// ===================================
// شريط التنقل
// ===================================

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  // تأثير Scroll
  window.addEventListener('scroll', () => {
    navbar && navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  // قائمة الجوال
  hamburger && hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity  = navLinks.classList.contains('open') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  // تحديد الرابط النشط
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ===================================
// كشف عناصر Scroll (Reveal)
// ===================================

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===================================
// الصفحة الرئيسية
// ===================================

function initHomePage() {
  if (!document.getElementById('featured-cars')) return;

  // عرض السيارات المميزة
  const featured = CARS_DATA.filter(c => c.featured).slice(0, 3);
  renderFeaturedCars(featured);

  // عداد الإحصائيات
  animateCounters();
}

function renderFeaturedCars(cars) {
  const container = document.getElementById('featured-cars');
  if (!container) return;
  container.innerHTML = cars.map(car => createCarCard(car)).join('');
}

function createCarCard(car) {
  return `
    <div class="car-card reveal" onclick="window.location.href='car-detail.html?id=${car.id}'">
      <div class="car-card-image">
        <span style="position:relative;z-index:1">${car.emoji}</span>
        ${car.badge ? `<span class="car-badge ${car.badge === 'جديد' ? 'new' : car.badge === 'مميز' ? 'featured' : ''}">${car.badge}</span>` : ''}
      </div>
      <div class="car-card-body">
        <div class="car-make">${car.make}</div>
        <div class="car-name">${car.model} ${car.year}</div>
        <div class="car-specs">
          <span class="car-spec">⚡ ${car.fuel}</span>
          <span class="car-spec">🔄 ${car.transmission}</span>
          <span class="car-spec">📍 ${car.city}</span>
          <span class="car-spec">📏 ${car.km.toLocaleString('ar-SA')} كم</span>
        </div>
        <div class="car-price-row">
          <div class="car-price">
            ${formatPrice(car.price)}
            <small>سعر قابل للتفاوض</small>
          </div>
          <button class="btn btn-primary" style="padding:8px 18px;font-size:0.88rem;" onclick="event.stopPropagation();window.location.href='car-detail.html?id=${car.id}'">
            التفاصيل
          </button>
        </div>
      </div>
    </div>`;
}

function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.getAttribute('data-count');
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.round(current).toLocaleString('ar-SA') + (el.getAttribute('data-suffix') || '');
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

// ===================================
// صفحة السيارات (Cars List)
// ===================================

let filteredCars = [...CARS_DATA];
let currentSort = 'default';

function initCarsPage() {
  if (!document.getElementById('cars-grid')) return;
  renderCarsList(CARS_DATA);
  bindFilters();
}

function renderCarsList(cars) {
  const grid = document.getElementById('cars-grid');
  const count = document.getElementById('results-count');
  if (!grid) return;

  if (count) count.innerHTML = `تم العثور على <strong>${cars.length}</strong> سيارة`;

  if (cars.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <span class="empty-icon">🔍</span>
      <h3>لا توجد نتائج</h3>
      <p>جرّب تعديل معايير البحث أو الفلترة</p>
      <button class="btn btn-outline" onclick="clearFilters()" style="margin-top:16px">مسح الفلاتر</button>
    </div>`;
    return;
  }

  grid.innerHTML = cars.map(car => createCarCard(car)).join('');

  // تفعيل Reveal
  setTimeout(() => {
    document.querySelectorAll('.car-card.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${i * 60}ms`;
      el.classList.add('visible');
    });
  }, 50);
}

function bindFilters() {
  ['filter-make', 'filter-city', 'filter-fuel', 'filter-year', 'filter-price'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', applyFilters);
  });

  const search = document.getElementById('search-input');
  if (search) search.addEventListener('input', debounce(applyFilters, 300));
}

function applyFilters() {
  const make   = getValue('filter-make');
  const city   = getValue('filter-city');
  const fuel   = getValue('filter-fuel');
  const year   = +getValue('filter-year');
  const price  = +getValue('filter-price');
  const search = (document.getElementById('search-input')?.value || '').trim().toLowerCase();

  filteredCars = CARS_DATA.filter(car => {
    if (make  && car.make  !== make) return false;
    if (city  && car.city  !== city) return false;
    if (fuel  && car.fuel  !== fuel) return false;
    if (year  && car.year  < year)   return false;
    if (price && car.price > price)  return false;
    if (search && !`${car.make} ${car.model} ${car.city}`.toLowerCase().includes(search)) return false;
    return true;
  });

  sortCars(currentSort);
}

function sortCars(type) {
  currentSort = type;
  document.querySelectorAll('.sort-btn').forEach(b => b.classList.toggle('active', b.dataset.sort === type));

  const sorted = [...filteredCars];
  if (type === 'price-asc')  sorted.sort((a, b) => a.price - b.price);
  if (type === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  if (type === 'year-desc')  sorted.sort((a, b) => b.year - a.year);
  if (type === 'km-asc')     sorted.sort((a, b) => a.km - b.km);

  renderCarsList(sorted);
}

function clearFilters() {
  ['filter-make', 'filter-city', 'filter-fuel', 'filter-year', 'filter-price'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const search = document.getElementById('search-input');
  if (search) search.value = '';
  filteredCars = [...CARS_DATA];
  renderCarsList(filteredCars);
}

function getValue(id) {
  return document.getElementById(id)?.value || '';
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

// ===================================
// صفحة تفاصيل السيارة
// ===================================

function initCarDetailPage() {
  if (!document.getElementById('car-detail-main')) return;

  const params = new URLSearchParams(window.location.search);
  const id = +params.get('id') || 1;
  const car = CARS_DATA.find(c => c.id === id) || CARS_DATA[0];

  populateCarDetail(car);
  initTabs();
  renderReviews(car.id);
  initReviewForm(car.id);
}

function populateCarDetail(car) {
  // العنوان
  setEl('detail-make',  car.make);
  setEl('detail-name',  `${car.model} ${car.year}`);
  setEl('detail-year',  `موديل ${car.year} • ${car.city}`);
  setEl('detail-price', formatPrice(car.price));
  setEl('detail-emoji', car.emoji);
  setEl('breadcrumb-car', `${car.make} ${car.model}`);

  // المواصفات
  const specs = [
    { label: 'الكيلومترات', val: car.km.toLocaleString('ar-SA') + ' كم' },
    { label: 'نوع الوقود',   val: car.fuel },
    { label: 'ناقل الحركة', val: car.transmission },
    { label: 'اللون',       val: car.color },
    { label: 'المقاعد',     val: car.seats + ' مقاعد' },
    { label: 'الأسطوانات',  val: car.cylinder + ' سلندر' },
  ];
  const grid = document.getElementById('specs-grid');
  if (grid) {
    grid.innerHTML = specs.map(s => `
      <div class="spec-item">
        <div class="spec-item-label">${s.label}</div>
        <div class="spec-item-val">${s.val}</div>
      </div>`).join('');
  }

  // الوصف
  setEl('car-description', car.description);

  // المميزات
  const featuresEl = document.getElementById('car-features');
  if (featuresEl) {
    featuresEl.innerHTML = car.features.map(f =>
      `<li style="padding:8px 0;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px;">
        <span style="color:var(--green);font-size:1rem;">✓</span> ${f}</li>`
    ).join('');
  }

  // عنوان الصفحة
  document.title = `${car.make} ${car.model} ${car.year} - كرين مدني`;
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// تبويبات التفاصيل
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
}

// التعليقات
function renderReviews(carId) {
  const reviews = REVIEWS_DATA[carId] || REVIEWS_DATA.default;
  const list = document.getElementById('reviews-list');
  if (!list) return;
  list.innerHTML = reviews.map(r => `
    <div class="comment-item">
      <div class="comment-meta">
        <div class="comment-avatar">${r.avatar}</div>
        <div>
          <div class="comment-name">${r.name}</div>
          <div class="stars">${renderStars(r.rating)}</div>
        </div>
        <div class="comment-date">${r.date}</div>
      </div>
      <p class="comment-text">${r.text}</p>
    </div>`).join('');
}

function initReviewForm(carId) {
  const form = document.getElementById('review-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name   = form.querySelector('#reviewer-name')?.value;
    const rating = form.querySelector('#reviewer-rating')?.value;
    const text   = form.querySelector('#reviewer-text')?.value;

    if (!name || !rating || !text) {
      showToast('يرجى تعبئة جميع الحقول', 'error', '⚠️');
      return;
    }

    // إضافة التعليق وهمياً
    const list = document.getElementById('reviews-list');
    const newReview = document.createElement('div');
    newReview.className = 'comment-item';
    newReview.style.animation = 'fadeInUp 0.4s ease';
    newReview.innerHTML = `
      <div class="comment-meta">
        <div class="comment-avatar">${name[0]}</div>
        <div>
          <div class="comment-name">${name}</div>
          <div class="stars">${renderStars(+rating)}</div>
        </div>
        <div class="comment-date">الآن</div>
      </div>
      <p class="comment-text">${text}</p>`;
    list.prepend(newReview);
    form.reset();
    showToast('تم إرسال تقييمك بنجاح! شكراً لك 🙏', 'success');
  });
}

// مشاركة السيارة
function shareCar() {
  if (navigator.share) {
    navigator.share({ title: document.title, url: window.location.href });
  } else {
    navigator.clipboard?.writeText(window.location.href);
    showToast('تم نسخ رابط السيارة!', 'success', '🔗');
  }
}

// حجز موعد
function bookAppointment() {
  const modal = document.getElementById('booking-modal');
  if (modal) modal.classList.add('active');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

function submitBooking(e) {
  e && e.preventDefault();
  closeModal('booking-modal');
  showToast('تم تأكيد حجز الموعد! سنتواصل معك قريباً 📅', 'success');
}

// ===================================
// صفحة التواصل
// ===================================

function initContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = form.querySelector('#contact-name')?.value.trim();
    const email   = form.querySelector('#contact-email')?.value.trim();
    const phone   = form.querySelector('#contact-phone')?.value.trim();
    const message = form.querySelector('#contact-message')?.value.trim();

    // التحقق البسيط
    if (!name || !email || !message) {
      showToast('يرجى تعبئة جميع الحقول المطلوبة *', 'error', '⚠️');
      return;
    }
    if (!email.includes('@')) {
      showToast('يرجى إدخال بريد إلكتروني صحيح', 'error', '📧');
      return;
    }

    // محاكاة الإرسال
    const btn = form.querySelector('#submit-btn');
    if (btn) { btn.textContent = '⏳ جاري الإرسال...'; btn.disabled = true; }

    setTimeout(() => {
      showToast(`شكراً ${name}! تم استلام رسالتك وسنرد عليك خلال 24 ساعة ✅`, 'success');
      form.reset();
      if (btn) { btn.textContent = '📤 إرسال الرسالة'; btn.disabled = false; }
    }, 1500);
  });
}

// ===================================
// صفحة من نحن
// ===================================

function initAboutPage() {
  const teamGrid = document.getElementById('team-grid');
  if (!teamGrid) return;

  teamGrid.innerHTML = TEAM_DATA.map(member => `
    <div class="team-card reveal">
      <div class="team-avatar">${member.emoji}</div>
      <div class="team-name">${member.name}</div>
      <div class="team-role">${member.role}</div>
      <div class="team-bio">${member.bio}</div>
    </div>`).join('');
}

// ===================================
// صفحة تسجيل الدخول
// ===================================

function initAuthPage() {
  const loginForm    = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('#login-email')?.value;
      const pass  = loginForm.querySelector('#login-pass')?.value;
      if (!email || !pass) { showToast('يرجى تعبئة جميع الحقول', 'error', '⚠️'); return; }

      const btn = loginForm.querySelector('button[type="submit"]');
      if (btn) { btn.textContent = '⏳ جاري التحقق...'; btn.disabled = true; }
      setTimeout(() => {
        showToast('مرحباً بك في كرين مدني! 👋', 'success');
        setTimeout(() => window.location.href = 'index.html', 1200);
      }, 1200);
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass1 = registerForm.querySelector('#reg-pass')?.value;
      const pass2 = registerForm.querySelector('#reg-pass2')?.value;
      if (pass1 !== pass2) { showToast('كلمتا المرور غير متطابقتين', 'error', '⚠️'); return; }

      const btn = registerForm.querySelector('button[type="submit"]');
      if (btn) { btn.textContent = '⏳ جاري التسجيل...'; btn.disabled = true; }
      setTimeout(() => {
        showToast('تم إنشاء حسابك بنجاح! مرحباً بك 🎉', 'success');
        setTimeout(() => window.location.href = 'index.html', 1200);
      }, 1400);
    });
  }
}

function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.auth-form-panel').forEach(p => p.style.display = 'none');

  document.querySelector(`[data-tab="${tab}"]`)?.classList.add('active');
  const panel = document.getElementById(`${tab}-form`);
  if (panel) panel.style.display = 'block';
}

// ===================================
// تشغيل عند تحميل الصفحة
// ===================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initReveal();
  initHomePage();
  initCarsPage();
  initCarDetailPage();
  initContactPage();
  initAboutPage();
  initAuthPage();

  // إغلاق المودال عند الضغط على الخلفية
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('active');
    });
  });
});
