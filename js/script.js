// Raju Kumar Pandey - Portfolio Script (Deepak Bharti Style + Live Demo Gate)

// ==========================================================================
// THEME MANAGEMENT (Apple Pro Dark & Light Mode)
// ==========================================================================
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeLabelText = document.getElementById("themeLabelText");
const storedTheme = localStorage.getItem("raju_theme") || "dark";

function applyTheme(theme, showNotification = false) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("raju_theme", theme);
  if (themeLabelText) {
    themeLabelText.textContent = theme === "dark" ? "Dark" : "Light";
  }
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute("title", `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`);
  }
  if (showNotification) {
    showToast(theme === "dark" ? "🌙 Switched to Dark Mode" : "☀️ Switched to Light Mode");
  }
}

// Initialize theme immediately
applyTheme(storedTheme, false);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
  });
}

// Apple-style Minimalist Toast Helper
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  if (!toast) return;
  if (toastText) toastText.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// Current Year
document.getElementById("year").textContent = new Date().getFullYear();

// Fullscreen Loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => { loader.style.display = "none"; }, 500);
    }, 800);
  }
});

// Dynamic Typing Animation (Loop)
const typingEl = document.getElementById("typing");
const texts = [
  "Java Backend Developer",
  "Spring Boot 3 Architect",
  "Android Mobile Developer (Kotlin)",
  "RabbitMQ Event-Driven Engineer",
  "Distributed Systems Coder"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  if (!typingEl) return;
  const current = texts[textIndex];
  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      setTimeout(typeLoop, 400);
      return;
    }
  } else {
    typingEl.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  }
  setTimeout(typeLoop, isDeleting ? 45 : 80);
}
typeLoop();

// Scroll Fade-In Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeUp 0.7s forwards';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});

// Contact Form Handler
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill all fields.");
      return;
    }

    const subject = encodeURIComponent(`Inquiry from ${name} (Portfolio)`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:pandeyraju071@gmail.com?subject=${subject}&body=${body}`;
  });
}

// ==========================================================================
// PASSWORD-PROTECTED LIVE DEMO SYSTEM
// ==========================================================================
const VALID_PASSWORDS = ['raju2025', 'emerald', 'sonexa', 'demo123', 'admin', 'zynera'];

const demoModal = document.getElementById('demoModal');
const closeDemoBtn = document.getElementById('closeDemoBtn');
const pwGate = document.getElementById('pwGate');
const simView = document.getElementById('simView');
const pwInput = document.getElementById('demoPwInput');
const pwSubmitBtn = document.getElementById('pwSubmitBtn');
const togglePwVisibility = document.getElementById('togglePwVisibility');

// Open Demo Gate from any button
document.querySelectorAll('[data-open-demo]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const targetApp = btn.getAttribute('data-app') || 'hrms';
    openDemoModal(targetApp);
  });
});

if (closeDemoBtn && demoModal) {
  closeDemoBtn.addEventListener('click', closeDemoModal);
  demoModal.addEventListener('click', (e) => {
    if (e.target === demoModal) closeDemoModal();
  });
}

function openDemoModal(targetApp) {
  if (!demoModal) return;
  demoModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Check if session already authenticated
  const isAuth = sessionStorage.getItem('raju_demo_auth') === 'true';
  if (isAuth) {
    unlockSimulator(targetApp);
  } else {
    lockSimulator(targetApp);
  }
}

function closeDemoModal() {
  if (!demoModal) return;
  demoModal.classList.remove('active');
  document.body.style.overflow = '';
}

function lockSimulator(targetApp) {
  if (pwGate) pwGate.style.display = 'flex';
  if (simView) simView.classList.remove('unlocked');
  if (pwInput) {
    pwInput.value = '';
    pwInput.focus();
    pwInput.setAttribute('data-target-app', targetApp);
  }
}

function unlockSimulator(targetApp) {
  if (pwGate) pwGate.style.display = 'none';
  if (simView) simView.classList.add('unlocked');
  switchSimApp(targetApp || 'hrms');
}

// Password verification
if (pwSubmitBtn && pwInput) {
  pwSubmitBtn.addEventListener('click', handlePasswordCheck);
  pwInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handlePasswordCheck();
  });
}

function handlePasswordCheck() {
  const entered = pwInput.value.trim().toLowerCase();
  if (VALID_PASSWORDS.includes(entered)) {
    sessionStorage.setItem('raju_demo_auth', 'true');
    const targetApp = pwInput.getAttribute('data-target-app') || 'hrms';
    unlockSimulator(targetApp);
  } else {
    // Shake animation on error
    pwInput.style.borderColor = '#ff4b4b';
    pwInput.style.boxShadow = '0 0 15px rgba(255, 75, 75, 0.4)';
    setTimeout(() => {
      pwInput.style.borderColor = '';
      pwInput.style.boxShadow = '';
      alert('Invalid passcode. Use recruiter passkey: raju2025');
    }, 200);
  }
}

// Password eye visibility toggle
if (togglePwVisibility && pwInput) {
  togglePwVisibility.addEventListener('click', () => {
    const isPassword = pwInput.getAttribute('type') === 'password';
    pwInput.setAttribute('type', isPassword ? 'text' : 'password');
    togglePwVisibility.innerHTML = isPassword ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
  });
}

// ==========================================================================
// SIMULATOR APP DATA & INTERACTIVITY
// ==========================================================================
const SIM_APPS = {
  hrms: {
    title: "Enterprise HRMS Platform",
    sub: "Java 17 • Spring Boot 3 • Kotlin Android • MySQL",
    desc: "Production workforce management portal supporting attendance geofencing, multi-tier leave authorization, real-time payroll calculations, shift overlays, and Android mobile sync.",
    image: "assets/samples/hrms_building.jpg",
    stats: [
      { k: "REST API Endpoints", v: "100+ Endpoints" },
      { k: "Authentication", v: "Stateless JWT + RBAC" },
      { k: "Mobile Framework", v: "Kotlin + Jetpack Compose" },
      { k: "Database", v: "MySQL 8 Indexed Relational" }
    ],
    interactiveHtml: `
      <div style="background:#131826; border:1px solid rgba(0,212,255,0.2); border-radius:10px; padding:12px; margin-top:8px;">
        <div style="font-size:11px; color:#00d4ff; font-weight:700; text-transform:uppercase;">📱 Geofence Punch Simulation</div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
          <span style="font-size:12px; color:#eef0f5;">Office Lat: 28.5355° N, Long: 77.3910° E</span>
          <button id="simPunchBtn" style="padding:4px 10px; border-radius:999px; background:#00d4ff; color:#000; font-size:11px; font-weight:700; border:none; cursor:pointer;">Punch In</button>
        </div>
        <div id="punchStatus" style="font-size:11px; color:#30d158; margin-top:6px; display:none;">✔ Geofence verified. Check-in recorded at 09:14 AM</div>
      </div>
    `
  },
  card: {
    title: "Enterprise Prepaid Card & Wallet Management",
    sub: "Spring Boot • RabbitMQ • Double-Entry Ledger • MySQL",
    desc: "Asynchronous card lot generation engine with double-entry wallet ledger, third-party provider webhooks, and automated card status state machines.",
    image: "assets/samples/card_sample.png",
    stats: [
      { k: "Event Broker", v: "RabbitMQ (AMQP 0-9-1)" },
      { k: "Ledger Model", v: "Double-Entry Balance" },
      { k: "Card Lifecycle", v: "100% Automated" },
      { k: "Data Integrity", v: "ACID Guaranteed" }
    ],
    interactiveHtml: `
      <div style="background:#131826; border:1px solid rgba(0,212,255,0.2); border-radius:10px; padding:12px; margin-top:8px;">
        <div style="font-size:11px; color:#00d4ff; font-weight:700; text-transform:uppercase;">💳 Live Wallet Balance Simulator</div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
          <span style="font-size:12px; color:#eef0f5;">Available: <strong id="simCardBalance">₹ 45,820.00</strong></span>
          <button id="simLockCardBtn" style="padding:4px 10px; border-radius:999px; background:rgba(255,255,255,0.1); color:#fff; font-size:11px; font-weight:700; border:1px solid #00d4ff; cursor:pointer;">Toggle Lock</button>
        </div>
        <div id="cardStatusTxt" style="font-size:11px; color:#30d158; margin-top:6px;">Status: ACTIVE • Card **** 8824</div>
      </div>
    `
  },
  zynera: {
    title: "Zynera Music Intelligence (Sonexa)",
    sub: "Kotlin Android • Audio Service • Express API • APK v2.4.0",
    desc: "Full-featured music streaming and intelligence application from E:\\RAJU_DEV\\sonexa-user. Features background audio service, media session notification, playlist synchronization, and fast HTTP streaming.",
    image: "assets/samples/zynera_logo.png",
    stats: [
      { k: "Engine Version", v: "v2.4.0 Production APK" },
      { k: "Streaming Protocol", v: "HLS / Direct Stream" },
      { k: "Client Tech", v: "Kotlin Android SDK" },
      { k: "Backend Architecture", v: "Node.js + Express API" }
    ],
    interactiveHtml: `
      <div style="background:#131826; border:1px solid rgba(0,212,255,0.2); border-radius:10px; padding:12px; margin-top:8px;">
        <div style="font-size:11px; color:#00d4ff; font-weight:700; text-transform:uppercase;">🎵 Audio Streaming Controller</div>
        <div style="display:flex; align-items:center; gap:10px; margin-top:8px;">
          <button id="simPlayBtn" style="width:32px; height:32px; border-radius:50%; background:#00d4ff; color:#000; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:12px;">▶</button>
          <div style="flex:1;">
            <div style="font-size:12px; color:#fff; font-weight:600;">Zynera Ambient Wave (320kbps)</div>
            <div style="width:100%; height:4px; background:rgba(255,255,255,0.1); border-radius:2px; margin-top:4px; overflow:hidden;">
              <div id="simAudioProgress" style="width:40%; height:100%; background:#00d4ff;"></div>
            </div>
          </div>
        </div>
        <div style="font-size:10.5px; color:#a1a1a6; margin-top:6px;">APK Build: Zynera-Music-v2.4.0.apk (20.1 MB)</div>
      </div>
    `
  },
  fleet: {
    title: "Enterprise Fleet Card & Logistics App",
    sub: "Kotlin • Spring Boot • Fuel Limit Engine • MySQL",
    desc: "Real-time card limit authorization and tracking system for enterprise transport trucks from D:\\RAJU\\ANDROID\\fleet-android-app. Enables dynamic fuel allowances and transaction reconciliation.",
    image: "assets/samples/fleet_hero.jpg",
    stats: [
      { k: "Transaction Isolation", v: "READ_COMMITTED" },
      { k: "Limit Enforcement", v: "Real-Time Balance Checks" },
      { k: "Mobile Stack", v: "Kotlin + Coroutines" },
      { k: "Deployment", v: "Emerald Fleet Logistics" }
    ],
    interactiveHtml: `
      <div style="background:#131826; border:1px solid rgba(0,212,255,0.2); border-radius:10px; padding:12px; margin-top:8px;">
        <div style="font-size:11px; color:#00d4ff; font-weight:700; text-transform:uppercase;">🚚 Fuel Limit Control Panel</div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
          <span style="font-size:12px; color:#eef0f5;">Truck DL-01-AB-4029: <strong>₹ 15,000 / day</strong></span>
          <button id="simLimitBtn" style="padding:4px 10px; border-radius:999px; background:#00d4ff; color:#000; font-size:11px; font-weight:700; border:none; cursor:pointer;">Authorize +5K</button>
        </div>
      </div>
    `
  },
  core: {
    title: "Emerald Core Banking & AEPS Super-App",
    sub: "Java • Kotlin • Biometric Security • BBPS & DMT",
    desc: "Comprehensive financial services client from D:\\RAJU\\ANDROID\\core_android_app. Integrates Aadhaar Enabled Payment System (AEPS), Bharat Bill Payment (BBPS), and domestic money transfers.",
    image: "assets/samples/core_banner.png",
    stats: [
      { k: "Services Integrated", v: "AEPS, BBPS, DMT, Account Opening" },
      { k: "Security Standard", v: "SSL Pinning + Biometric Hook" },
      { k: "Validation", v: "Strict Jakarta DTO Mapping" },
      { k: "Target Users", v: "Enterprise Retailers & BCs" }
    ],
    interactiveHtml: `
      <div style="background:#131826; border:1px solid rgba(0,212,255,0.2); border-radius:10px; padding:12px; margin-top:8px;">
        <div style="font-size:11px; color:#00d4ff; font-weight:700; text-transform:uppercase;">🏦 Biometric Fingerprint Validation</div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
          <span style="font-size:12px; color:#eef0f5;">Aadhaar Auth: **** **** 9012</span>
          <button id="simAepsBtn" style="padding:4px 10px; border-radius:999px; background:#00d4ff; color:#000; font-size:11px; font-weight:700; border:none; cursor:pointer;">Verify Fingerprint</button>
        </div>
        <div id="aepsStatus" style="font-size:11px; color:#30d158; margin-top:6px; display:none;">✔ Fingerprint matched. Balance: ₹ 18,340.50</div>
      </div>
    `
  }
};

// Switch Tabs in Simulator
document.querySelectorAll('.sim-tab-btn').forEach(tabBtn => {
  tabBtn.addEventListener('click', () => {
    const appKey = tabBtn.getAttribute('data-sim-app');
    switchSimApp(appKey);
  });
});

function switchSimApp(appKey) {
  const app = SIM_APPS[appKey] || SIM_APPS.hrms;

  document.querySelectorAll('.sim-tab-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-sim-app') === appKey);
  });

  const simDevice = document.getElementById('simDeviceContent');
  if (simDevice) {
    simDevice.innerHTML = `
      <div class="smartphone-frame">
        <div class="phone-notch">
          <div class="phone-camera-dot"></div>
        </div>
        <div class="phone-screen">
          <img src="${app.image}" alt="${app.title}" class="phone-screen-img">
          <div style="font-size:12px; font-weight:700; color:#fff; font-family:'Syne',sans-serif;">${app.title}</div>
          <div style="font-size:11px; color:#00d4ff;">${app.sub}</div>
          ${app.interactiveHtml}
        </div>
      </div>

      <div class="sim-details">
        <h3 class="sim-title">${app.title}</h3>
        <div class="sim-sub">${app.sub}</div>
        <p class="sim-desc">${app.desc}</p>
        <div class="sim-stats-grid">
          ${app.stats.map(s => `
            <div class="sim-stat-box">
              <div class="sim-stat-lbl">${s.k}</div>
              <div class="sim-stat-val">${s.v}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Bind interactive simulator actions
    const punchBtn = document.getElementById('simPunchBtn');
    if (punchBtn) {
      punchBtn.addEventListener('click', () => {
        document.getElementById('punchStatus').style.display = 'block';
        punchBtn.textContent = 'Punched In';
        punchBtn.style.background = '#30d158';
      });
    }

    const lockBtn = document.getElementById('simLockCardBtn');
    if (lockBtn) {
      let isLocked = false;
      lockBtn.addEventListener('click', () => {
        isLocked = !isLocked;
        const statusTxt = document.getElementById('cardStatusTxt');
        if (isLocked) {
          statusTxt.innerHTML = 'Status: <span style="color:#ff4b4b;">LOCKED • Transactions Blocked</span>';
          lockBtn.textContent = 'Unlock Card';
        } else {
          statusTxt.innerHTML = 'Status: <span style="color:#30d158;">ACTIVE • Card **** 8824</span>';
          lockBtn.textContent = 'Toggle Lock';
        }
      });
    }

    const playBtn = document.getElementById('simPlayBtn');
    if (playBtn) {
      let isPlaying = false;
      playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        playBtn.textContent = isPlaying ? '❚❚' : '▶';
        const prog = document.getElementById('simAudioProgress');
        if (isPlaying) {
          prog.style.width = '75%';
          prog.style.transition = 'width 10s linear';
        } else {
          prog.style.transition = 'none';
        }
      });
    }

    const aepsBtn = document.getElementById('simAepsBtn');
    if (aepsBtn) {
      aepsBtn.addEventListener('click', () => {
        document.getElementById('aepsStatus').style.display = 'block';
        aepsBtn.textContent = 'Verified';
        aepsBtn.style.background = '#30d158';
      });
    }
  }
}

// ==========================================================================
// 7-POINT ENGINEERING CASE STUDY SYSTEM
// ==========================================================================
const CASE_STUDIES = {
  hrms: {
    title: "Enterprise HRMS Platform",
    tagline: "Workforce Lifecycle, Biometric Attendance & Payroll Multi-Module System",
    problem: "Fragmented employee records, manual paper attendance, and slow offline leave reconciliation resulted in severe payroll discrepancies, compliance penalties, and delayed month-end salary disbursements across multi-branch enterprise locations.",
    architecture: `Android Mobile App (Kotlin) & Admin Web Dashboard
     ↓ RESTful JSON over HTTPS
Spring Security Filter Chain (Stateless JWT + Granular RBAC)
     ↓ Controller Slices & Jakarta Bean Validation
Spring Boot 3 Core Business Service Layer
     ↓ @Transactional (ACID Guaranteed)
MySQL 8 (Indexed Relational Schema) & RabbitMQ Notification Workers`,
    built: [
      "Complete employee onboarding, lifecycle tracking, and document verification.",
      "Geofenced mobile attendance punch-in with mock-location spoofing prevention.",
      "Automated leave balance calculation and multi-tiered manager approval pipelines.",
      "Month-end payroll calculation incorporating tax deductions and automated salary slips.",
      "Centralized organizational roster and shift overlay scheduling."
    ],
    security: "Stateless JWT token verification, granular Role-Based Access Control (RBAC: Admin, HR Manager, Line Manager, Employee), strict DTO request sanitization, and automated audit logging tracking all administrative record modifications.",
    engineering: "Optimized Spring Data JPA queries using specific indexing on employee and timestamp columns; HikariCP connection pooling tuned for concurrent morning punch-in traffic; JUnit 5 unit tests and MockMvc controller slice testing guaranteeing >90% coverage.",
    sampleUi: "assets/samples/hrms_building.jpg",
    contribution: "Architected and implemented 25+ RESTful APIs, designed MySQL relational database schemas, built JWT/RBAC security authorization filters, and coordinated with mobile teams for geofenced punch-in verification and payroll calculations."
  },
  card: {
    title: "Enterprise Prepaid Card & Wallet Management",
    tagline: "FinTech Ledger, Card Issuance & AMQP Asynchronous Processing",
    problem: "High-frequency card loads, merchant swipes, and wallet debits required zero race-conditions and strict double-entry ledger balancing with immediate asynchronous status updates to prevent balance overruns.",
    architecture: `FinTech Client Terminals & Partner Webhooks
     ↓ HTTPS Endpoints with HMAC Signature Verification
Spring Boot 3 Gateway & Transaction Engine
     ↓ Event Publishing (AMQP 0-9-1)
RabbitMQ Broker (Transaction Exchanges, Direct Queues, DLQ Routing)
     ↓ Idempotent Worker Consumers
MySQL 8 Double-Entry Ledger (Optimistic Locking & READ_COMMITTED Isolation)`,
    built: [
      "Bulk card lot generation and automated lifecycle state machines (Active, Frozen, Blocked).",
      "High-throughput double-entry balance ledger guaranteeing exact asset/liability equality.",
      "Partner merchant onboarding, terminal authentication, and fee commission structures.",
      "Asynchronous RabbitMQ event consumers handling SMS alerts and webhook notifications."
    ],
    security: "HMAC payload signature verification on incoming webhook events, PCI-DSS compliant PAN masking, Spring Security RBAC for banking officers, and tamper-proof immutable transaction logs.",
    engineering: "RabbitMQ Dead Letter Queues (DLQ) with exponential backoff retry policies preventing dropped events; database optimistic locking avoiding race conditions during rapid wallet deductions; JMeter stress-tested under 5,000 req/min.",
    sampleUi: "assets/samples/card_sample.png",
    contribution: "Engineered card issuance lifecycle endpoints, designed double-entry ledger balance schemas, implemented RabbitMQ event producers/consumers with DLQ failover, and developed comprehensive Mockito integration test suites."
  },
  zynera: {
    title: "Zynera Music Intelligence (Sonexa)",
    tagline: "Production Native Android Client & Express Streaming API (APK v2.4.0)",
    problem: "Audio stuttering during network switches, battery drain from background playback, loss of audio focus during phone calls, and high memory consumption on low-end Android mobile devices.",
    architecture: `Kotlin Android UI (Jetpack Compose / XML & MVVM StateFlow)
     ↓ Coroutine Dispatchers (Dispatchers.IO)
Media3 ExoPlayer Engine wrapped inside a persistent Foreground Service
     ↓ System MediaSession & Lockscreen Notification Controls
Node.js Express RESTful Streaming Server & CDN Audio Assets`,
    built: [
      "Persistent Android Foreground Audio Service ensuring uninterrupted background playback.",
      "Interactive lockscreen and notification drawer media controls with seekable progress bars.",
      "Local playlist caching using Room database and encrypted user preferences.",
      "Low-latency Node.js streaming API serving 320kbps audio files with range headers."
    ],
    security: "Token-based API authentication, secure audio token streaming, Android ProGuard obfuscation in release APK, and strict storage permission policies complying with Android 14+ requirements.",
    engineering: "Utilized Android Media3 ExoPlayer with dynamic buffer management; decoupled audio playback from the UI thread to achieve zero frame drops (60fps UI); memory-optimized album artwork decoding.",
    sampleUi: "assets/samples/zynera_logo.png",
    contribution: "Built the entire Android foreground audio service lifecycle, integrated ExoPlayer with MediaSession, engineered playlist state synchronization, and deployed the production release APK (v2.4.0)."
  },
  fleet: {
    title: "Enterprise Fleet Card & Logistics App",
    tagline: "Commercial Fleet Fuel Authorizations, Geofenced Wallets & Route Settlement",
    problem: "Commercial transport fleets operating nationally suffered from unauthorized driver fuel expenditures, delayed trip allowances, and lack of real-time route wallet reconciliation across highway fuel stops.",
    architecture: `Android Driver App (Kotlin MVVM)
     ↓ REST API with Retrofit 2 & OkHttp Interceptors
Spring Boot Fleet Controller & Fuel Limit Policy Engine
     ↓ Asynchronous Messaging (RabbitMQ)
MySQL 8 Transactional Database & Station POS Gateway Webhooks`,
    built: [
      "Dynamic daily and trip-based fuel allowance allocation with real-time balance enforcement.",
      "Geofenced petrol pump transaction authorization checking driver GPS coordinates.",
      "Driver transaction passbook, trip log reconciliation, and automated settlement workflows."
    ],
    security: "Device fingerprinting, biometric punch verification for fuel disbursement, and strict transaction isolation levels preventing duplicate swipe submissions.",
    engineering: "HikariCP connection pool optimization for bursty morning trip disbursements; JPA query optimizations reducing report generation time by 60%; Mockito test coverage on financial deduction algorithms.",
    sampleUi: "assets/samples/fleet_hero.jpg",
    contribution: "Designed wallet balance checking APIs, implemented driver allowance authorization logic in Spring Boot, built Android UI screens with Jetpack Compose, and connected RabbitMQ event queues."
  },
  core: {
    title: "Emerald Core Banking & AEPS Super-App",
    tagline: "Financial Inclusion, Aadhaar Biometrics, BBPS & Domestic Money Transfers",
    problem: "Rural banking agents and retail partners lacked a unified, highly secure application to perform cash withdrawals, utility bill payments, and inter-bank transfers with strict regulatory compliance.",
    architecture: `Android Native Client with Hardware Biometric Scanner SDK
     ↓ SSL Pinning & AES-256 Payload Encryption
Spring Boot Financial Gateway Microservices
     ↓ Direct NPCI / UIDAI / BBPS Switches
Enterprise Core Banking Ledger & Audit Vault`,
    built: [
      "Aadhaar Enabled Payment System (AEPS) biometric fingerprint verification and balance inquiry.",
      "Bharat Bill Payment System (BBPS) integration for electricity, water, and telecom bills.",
      "Domestic Money Transfer (DMT) workflows with instant IMPS/NEFT routing."
    ],
    security: "Hardware fingerprint sensor integration via native SDKs, SSL Certificate Pinning preventing man-in-the-middle attacks, EncryptedSharedPreferences for token storage, and strict DTO schema validation.",
    engineering: "Resilient retry policies on third-party banking timeout responses; complete ACID transaction isolation on merchant wallet debits; rigorous Postman automated regression test suites.",
    sampleUi: "assets/samples/core_banner.png",
    contribution: "Integrated Aadhaar biometric verification Android SDKs, developed DMT wallet debit/credit transaction controllers in Spring Boot, and implemented automated reconciliation scripts."
  },
  lending: {
    title: "NBFC Digital Lending & Admin Platform",
    tagline: "Automated Credit Scoring, Mathematical EMI Amortization & Multi-Tier Approvals",
    problem: "Manual underwriting and spreadsheet-based loan EMI amortization caused error-prone repayment schedules, delayed loan sanctions, and weak audit trails for corporate credit disbursements.",
    architecture: `Loan Officer Android Client & Web Portal
     ↓ REST API with Spring Security RBAC
Spring Boot 3 Credit Underwriting & EMI Math Calculation Engine
     ↓ @Transactional Data Persistence
MySQL 8 Loan Lifecycle Ledger & Automated Repayment Scheduler`,
    built: [
      "Precise mathematical EMI amortization calculation engine (reducing balance & flat rate).",
      "Multi-tiered loan officer sanction and disbursement approval state machine.",
      "Automated borrower repayment schedule generation, penal interest, and early foreclosure logic."
    ],
    security: "Granular Role-Based Access Control (RBAC: Branch Officer, Credit Underwriter, Sanctioning Authority, Admin), complete document tamper-audit trails, and encrypted PII borrower data.",
    engineering: "Java BigDecimal precision arithmetic eliminating rounding discrepancies in financial schedules; database foreign-key constraints and transactional rollback rules protecting financial integrity.",
    sampleUi: "assets/samples/emerald_auth_logo.png",
    contribution: "Engineered the core mathematical EMI calculation service in Java 17, designed loan application approval workflow state machines in Spring Boot, and constructed MySQL relational schemas."
  }
};

const caseStudyModal = document.getElementById('caseStudyModal');
const closeCaseStudyBtn = document.getElementById('closeCaseStudyBtn');
const caseStudyTitle = document.getElementById('caseStudyTitle');
const caseStudyContent = document.getElementById('caseStudyContent');

function openCaseStudy(caseKey) {
  const cs = CASE_STUDIES[caseKey] || CASE_STUDIES.hrms;
  if (!caseStudyModal || !caseStudyContent) return;

  if (caseStudyTitle) {
    caseStudyTitle.innerHTML = `<i class="fas fa-layer-group" style="color:var(--ps-red);"></i> ${cs.title} &bull; Case Study`;
  }

  caseStudyContent.innerHTML = `
    <div style="margin-bottom:8px;">
      <h3 style="font-family:var(--font-display); font-size:22px; font-weight:800; color:var(--text); letter-spacing:-0.4px;">${cs.title}</h3>
      <div style="font-family:var(--font-mono); font-size:12px; color:var(--apple-blue); font-weight:600; margin-top:4px;">${cs.tagline}</div>
    </div>

    <!-- 01 Problem -->
    <div class="case-point-box">
      <div class="case-point-num">01 — The Business Problem</div>
      <div class="case-point-heading">What was failing or missing?</div>
      <p class="case-point-desc">${cs.problem}</p>
    </div>

    <!-- 02 Architecture -->
    <div class="case-point-box">
      <div class="case-point-num">02 — System Architecture &amp; Data Flow</div>
      <div class="case-point-heading">High-Level Topology</div>
      <pre style="background:var(--card); border:1px solid var(--border); border-radius:8px; padding:14px; font-family:var(--font-mono); font-size:11.5px; color:#eef0f5; overflow-x:auto; line-height:1.6; margin-top:8px;">${cs.architecture}</pre>
    </div>

    <!-- 03 What I Built -->
    <div class="case-point-box">
      <div class="case-point-num">03 — What I Built</div>
      <div class="case-point-heading">Core Modules &amp; Subsystems</div>
      <ul style="padding-left:18px; color:var(--muted); font-size:13.5px; line-height:1.7; margin-top:6px;">
        ${cs.built.map(b => `<li style="margin-bottom:6px;">${b}</li>`).join('')}
      </ul>
    </div>

    <!-- 04 Security -->
    <div class="case-point-box">
      <div class="case-point-num">04 — Security Architecture</div>
      <div class="case-point-heading">Authentication, Authorization &amp; Auditing</div>
      <p class="case-point-desc">${cs.security}</p>
    </div>

    <!-- 05 Engineering -->
    <div class="case-point-box">
      <div class="case-point-num">05 — Engineering &amp; Optimization</div>
      <div class="case-point-heading">Persistence, Concurrency &amp; Quality Gates</div>
      <p class="case-point-desc">${cs.engineering}</p>
    </div>

    <!-- 06 Screenshots / Visual Preview -->
    <div class="case-point-box">
      <div class="case-point-num">06 — Production Interface Preview</div>
      <div class="case-point-heading">Application Visual Artifact</div>
      <div style="margin-top:10px; border-radius:10px; overflow:hidden; border:1px solid var(--border); background:#0c101a; text-align:center; padding:12px;">
        <img src="${cs.sampleUi}" alt="${cs.title} Interface" style="max-height:260px; max-width:100%; object-fit:contain; border-radius:6px; display:inline-block;" />
      </div>
    </div>

    <!-- 07 My Contribution -->
    <div class="case-point-box" style="border-left: 3.5px solid var(--apple-blue);">
      <div class="case-point-num" style="color:var(--apple-blue);">07 — Direct Engineering Contribution</div>
      <div class="case-point-heading">What Raju Kumar Pandey Engineered</div>
      <p class="case-point-desc" style="color:var(--text); font-weight:500;">
        ${cs.contribution}
      </p>
    </div>
  `;

  caseStudyModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCaseStudy() {
  if (!caseStudyModal) return;
  caseStudyModal.classList.remove('active');
  document.body.style.overflow = '';
}

// Bind all [data-open-case] buttons
document.querySelectorAll('[data-open-case]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const caseKey = btn.getAttribute('data-open-case');
    openCaseStudy(caseKey);
  });
});

if (closeCaseStudyBtn && caseStudyModal) {
  closeCaseStudyBtn.addEventListener('click', closeCaseStudy);
  caseStudyModal.addEventListener('click', (e) => {
    if (e.target === caseStudyModal) closeCaseStudy();
  });
}