/**
 * Raju Kumar Pandey - Apple Portfolio Application Logic
 * Implements smooth spring animations, typing effect, scroll spy,
 * interactive architecture inspector, filter tabs, modals & toasts.
 */

import { PORTFOLIO_DATA } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollProgress();
  initTypingEffect();
  initNavScrollSpy();
  initMobileMenu();
  initTopologyInspector();
  initSkillsFilter();
  initProjectsFilter();
  initCaseStudyModal();
  initResumeModal();
  initContactForm();
  initCustomCursor();
  initScrollReveal();
});

/* ==========================================================================
   1. Theme Management (Apple Pro Dark & Light)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const storedTheme = localStorage.getItem('apple_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', storedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('apple_theme', nextTheme);
      showToast(`Switched to ${nextTheme === 'dark' ? 'Apple Dark' : 'Apple Light'} Mode`);
    });
  }
}

/* ==========================================================================
   2. Reading Progress Bar & Scrolled Navbar
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgressBar');
  const navPill = document.querySelector('.nav-pill');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (navPill) {
      if (scrollTop > 40) {
        navPill.classList.add('scrolled');
      } else {
        navPill.classList.remove('scrolled');
      }
    }
  }, { passive: true });
}

/* ==========================================================================
   3. Dynamic Typing Effect (Hero Section)
   ========================================================================== */
function initTypingEffect() {
  const typedEl = document.getElementById('typedElement');
  if (!typedEl) return;

  const titles = PORTFOLIO_DATA.profile.typingTitles;
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const deleteSpeed = 40;
  const pauseTime = 1800;

  function type() {
    const currentTitle = titles[titleIndex];

    if (!isDeleting) {
      typedEl.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentTitle.length) {
        isDeleting = true;
        setTimeout(type, pauseTime);
        return;
      }
      setTimeout(type, typeSpeed);
    } else {
      typedEl.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        setTimeout(type, 350);
        return;
      }
      setTimeout(type, deleteSpeed);
    }
  }

  type();
}

/* ==========================================================================
   4. Scroll Spy & Active Nav Link Highlighter
   ========================================================================== */
function initNavScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   5. Mobile Drawer Menu
   ========================================================================== */
function initMobileMenu() {
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileMenuCloseBtn');
  const drawer = document.getElementById('mobileDrawer');
  const navItems = document.querySelectorAll('.mobile-nav-item');

  if (openBtn && drawer) {
    openBtn.addEventListener('click', () => drawer.classList.add('open'));
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
  }
  navItems.forEach(item => {
    item.addEventListener('click', () => drawer.classList.remove('open'));
  });
}

/* ==========================================================================
   6. Interactive System Topology Inspector (Showstopper)
   ========================================================================== */
function initTopologyInspector() {
  const cards = document.querySelectorAll('.topology-card');
  const inspectorBox = document.getElementById('topologyInspector');
  if (!inspectorBox || !cards.length) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      const nodeData = PORTFOLIO_DATA.topology.find(item => item.id === id);
      if (nodeData) {
        renderInspector(nodeData);
      }
    });
  });

  function renderInspector(data) {
    inspectorBox.innerHTML = `
      <div class="inspector-top">
        <div class="inspector-title">INSPECTOR: ${data.number} • ${data.label}</div>
        <span class="mono-tag" style="color:var(--apple-blue); font-weight:700;">${data.badge}</span>
      </div>
      <p class="inspector-desc">${data.detail}</p>
      <div class="inspector-specs">
        ${data.specs.map(s => `
          <div class="spec-box">
            <div class="spec-box-k">${s.key}</div>
            <div class="spec-box-v">${s.val}</div>
          </div>
        `).join('')}
      </div>
    `;
    inspectorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

/* ==========================================================================
   7. Skills Bento Grid Interactive Filter
   ========================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.skill-filter-btn');
  const cards = document.querySelectorAll('.skill-category-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categoryId = card.getAttribute('data-id');
        if (filterVal === 'all' || categoryId === filterVal) {
          card.style.display = 'flex';
          card.style.animation = 'fade-in 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   8. Projects Interactive Category Filter
   ========================================================================== */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.proj-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   9. Case Study Deep-Dive Modal
   ========================================================================== */
function initCaseStudyModal() {
  const modal = document.getElementById('caseStudyModal');
  const closeBtn = document.getElementById('closeCaseStudyBtn');
  const modalBody = document.getElementById('caseStudyModalBody');
  const modalTitle = document.getElementById('caseStudyTitle');
  const modalSub = document.getElementById('caseStudySub');
  const studyButtons = document.querySelectorAll('[data-action="open-case-study"]');

  studyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const projId = btn.getAttribute('data-project-id');
      const project = PORTFOLIO_DATA.projects.find(p => p.id === projId);

      if (project && modal) {
        modalTitle.textContent = project.title;
        modalSub.textContent = `${project.number} • ${project.categoryLabel} (${project.duration})`;

        modalBody.innerHTML = `
          <div>
            <div class="modal-section-title">01 • Executive Overview</div>
            <p class="modal-text">${project.tagline}</p>
          </div>

          <div>
            <div class="modal-section-title">02 • Problem Statement</div>
            <p class="modal-text">${project.problem}</p>
          </div>

          <div>
            <div class="modal-section-title">03 • Solution & Approach</div>
            <p class="modal-text">${project.approach}</p>
          </div>

          <div>
            <div class="modal-section-title">04 • Architecture & Persistence Layer</div>
            <p class="modal-text">${project.architecture}</p>
          </div>

          <div>
            <div class="modal-section-title">05 • Security & Zero-Trust Defense</div>
            <p class="modal-text">${project.security}</p>
          </div>

          <div>
            <div class="modal-section-title">06 • Key Engineering Challenges Solved</div>
            <p class="modal-text">${project.engineeringChallenges}</p>
          </div>

          <div>
            <div class="modal-section-title">07 • Measurable Business Outcomes</div>
            <p class="modal-text">${project.outcomes}</p>
          </div>

          <div>
            <div class="modal-section-title">08 • Complete Technology Stack</div>
            <div class="project-stack-wrap" style="margin-top: 8px;">
              ${project.stack.map(s => `<span class="tag-pill" style="color:var(--text-primary); border-color:var(--border-medium);">${s}</span>`).join('')}
            </div>
          </div>
        `;

        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   10. Interactive Resume Modal (Download CV & Print)
   ========================================================================== */
function initResumeModal() {
  const modal = document.getElementById('resumeModal');
  const triggerBtns = document.querySelectorAll('[data-action="open-resume-modal"]');
  const closeBtn = document.getElementById('closeResumeBtn');
  const printBtn = document.getElementById('printResumeBtn');

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeResumeModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeResumeModal();
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.open('Raju_Kumar_Pandey_Resume.pdf', '_blank');
    });
  }

  function closeResumeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   11. Contact Form & Clipboard Copy
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      // Simulate instantaneous Apple-style success feedback
      showToast(`Thank you, ${name}! Your inquiry has been sent.`);
      form.reset();
    });
  }

  // Copy Email / Phone clicks
  const copyElements = document.querySelectorAll('[data-copy]');
  copyElements.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = el.getAttribute('data-copy');
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);
      }).catch(() => {
        showToast(`Contact: ${textToCopy}`);
      });
    });
  });
}

/* ==========================================================================
   12. Luxury Custom Magnetic Cursor
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('customCursor');
  if (!cursor || window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = -100, mouseY = -100;
  let cursorX = -100, cursorY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    const target = e.target.closest('[data-cursor]');
    if (target) {
      const label = target.getAttribute('data-cursor');
      cursor.textContent = label || '';
      cursor.classList.add('expanded');
    } else {
      cursor.textContent = '';
      cursor.classList.remove('expanded');
    }
  });

  // Smooth follow tick
  function tick() {
    cursorX += (mouseX - cursorX) * 0.22;
    cursorY += (mouseY - cursorY) * 0.22;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    requestAnimationFrame(tick);
  }
  tick();

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });
}

/* ==========================================================================
   13. Intersection Observer Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   14. Toast Notification Utility
   ========================================================================== */
export function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--apple-blue)">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 250);
  }, 3200);
}
