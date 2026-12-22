// ============================================
// CREDENCE CODE — Main Application Script
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // === Preloader ===
    const preloader = document.getElementById('preloader');
    const counter = document.getElementById('preloader-counter');
    let count = 0;
    const preloadInterval = setInterval(() => {
        count += Math.floor(Math.random() * 8) + 2;
        if (count >= 100) {
            count = 100;
            clearInterval(preloadInterval);
            counter.textContent = '100';
            setTimeout(() => preloader.classList.add('hidden'), 400);
        }
        counter.textContent = count;
    }, 25);

    // === Custom Cursor ===
    const cursor = document.getElementById('cursor');
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    (function moveCursor() {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
        requestAnimationFrame(moveCursor);
    })();

    // Scale cursor on hover over interactive elements
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a, button, .service-row, .portfolio-card, .team-card, .team-preview-card, .filter-pill, .package-card, .faq-item')) {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('a, button, .service-row, .portfolio-card, .team-card, .team-preview-card, .filter-pill, .package-card, .faq-item')) {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    });

    // === Navbar Scroll ===
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // === Mobile Nav Toggle ===
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // === SPA Navigation ===
    function loadPage(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        // Inject content if needed
        const target = document.getElementById('page-' + pageName);
        if (target) {
            if (pageName !== 'home' && PAGE_CONTENT[pageName] && !target.dataset.loaded) {
                target.innerHTML = PAGE_CONTENT[pageName];
                target.dataset.loaded = 'true';
            }
            target.classList.add('active');
        }
        // Update active nav link
        document.querySelectorAll('.navbar-links a').forEach(a => {
            a.classList.toggle('active', a.dataset.page === pageName);
        });
        // Close mobile nav
        navLinks.classList.remove('open');
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'instant' });
        // Re-init scroll reveals for new content
        initScrollReveal();
        // Re-init FAQ accordion if on packages page
        if (pageName === 'packages') initFaqAccordion();
    }

    // Bind all navigation links
    document.addEventListener('click', (e) => {
        const link = e.target.closest('[data-page]');
        if (link) {
            e.preventDefault();
            const page = link.dataset.page;
            loadPage(page);
            history.pushState({ page }, '', '#' + page);
        }
    });

    // Handle back/forward
    window.addEventListener('popstate', (e) => {
        const page = e.state?.page || 'home';
        loadPage(page);
    });

    // Handle initial hash
    const initHash = window.location.hash.replace('#', '');
    if (initHash && PAGE_CONTENT[initHash]) {
        setTimeout(() => loadPage(initHash), 1500);
    }

    // === Scroll-Triggered Reveal (IntersectionObserver) ===
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal:not(.visible)');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        reveals.forEach(el => observer.observe(el));
    }
    initScrollReveal();

    // === Hero Text Character Animation ===
    const heroHeadline = document.querySelector('.hero-headline');
    if (heroHeadline) {
        const lines = heroHeadline.querySelectorAll('.line');
        let charIndex = 0;
        lines.forEach(line => {
            const html = line.innerHTML;
            // Wrap text nodes in char spans (preserve <em> tags)
            const wrapper = document.createElement('span');
            wrapper.innerHTML = html;
            let newHtml = '';
            wrapper.childNodes.forEach(node => {
                if (node.nodeType === 3) {
                    // Text node
                    node.textContent.split('').forEach(ch => {
                        if (ch === ' ') {
                            newHtml += ' ';
                        } else {
                            newHtml += `<span class="hero-char" style="animation-delay:${charIndex * 0.03 + 1.6}s">${ch}</span>`;
                            charIndex++;
                        }
                    });
                } else {
                    // Element node (e.g. <em>)
                    let inner = '';
                    node.textContent.split('').forEach(ch => {
                        if (ch === ' ') {
                            inner += ' ';
                        } else {
                            inner += `<span class="hero-char" style="animation-delay:${charIndex * 0.03 + 1.6}s">${ch}</span>`;
                            charIndex++;
                        }
                    });
                    newHtml += `<${node.tagName.toLowerCase()}>${inner}</${node.tagName.toLowerCase()}>`;
                }
            });
            line.innerHTML = newHtml;
        });
    }

    // === FAQ Accordion ===
    function initFaqAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');
        if (!faqItems.length) return;

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (!question) return;
            // Remove old listener by cloning
            const newQuestion = question.cloneNode(true);
            question.parentNode.replaceChild(newQuestion, question);
            newQuestion.addEventListener('click', () => {
                const isOpen = item.classList.contains('open');
                // Close all
                faqItems.forEach(i => i.classList.remove('open'));
                // Toggle current
                if (!isOpen) item.classList.add('open');
            });
        });
    }

    // === Contact Form Submission ===
    document.addEventListener('submit', (e) => {
        if (e.target.id === 'contactForm') {
            e.preventDefault();
            const btn = e.target.querySelector('.btn-submit');
            btn.textContent = 'SENT ✓';
            btn.style.background = 'var(--color-accent)';
            btn.style.color = 'var(--color-bg)';
            btn.style.borderColor = 'var(--color-accent)';
            setTimeout(() => {
                btn.textContent = 'SEND INQUIRY';
                btn.style.background = '';
                btn.style.color = '';
                btn.style.borderColor = '';
                e.target.reset();
            }, 3000);
        }
    });

});


// === Tactile Noir: Cursor Flashlight & Draggable Cards ===
(function initTactileNoir() {
  const root = document.documentElement;
  window.addEventListener('mousemove', (e) => {
    root.style.setProperty('--mouse-x', `${e.clientX}px`);
    root.style.setProperty('--mouse-y', `${e.clientY}px`);
  }, { passive: true });

  document.addEventListener('mousedown', (e) => {
    const card = e.target.closest('.team-preview-card, .team-card');
    if (!card) return;
    card.classList.add('is-dragging');
    const onUp = () => {
      card.classList.remove('is-dragging');
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mouseup', onUp);
  });
})();


// === Toggleable Film Noir Torchlight (starts ON; click hanging lamp to light room) ===
(function initTorchlight() {
  const overlay = document.getElementById('torch-overlay');
  const intro = document.getElementById('torch-intro');
  const introBtn = document.getElementById('torch-intro-btn');
  if (!overlay) return;

  const root = document.documentElement;
  let roomLit = false;
  let targetX = window.innerWidth * 0.5;
  let targetY = window.innerHeight * 0.5;
  let currentX = targetX;
  let currentY = targetY;
  let radius = 240;

  // Torch effect is already ON when landing
  root.style.setProperty('--torch-radius', `${radius}px`);
  overlay.classList.add('is-active');

  const turnOnRoomLamp = () => {
    if (roomLit) return;
    roomLit = true;
    const bulb = introBtn ? introBtn.querySelector('path:last-of-type') : null;
    if (typeof gsap !== 'undefined') {
      const tl = gsap.timeline({
        onComplete: () => {
          overlay.classList.remove('is-active');
          if (intro) intro.classList.add('is-hidden');
        }
      });
      if (bulb) tl.set(bulb, { fill: '#EAE6DF' });
      tl.to(overlay, { opacity: 0.25, duration: 0.06 })
        .to(overlay, { opacity: 0.95, duration: 0.06 })
        .to(overlay, { opacity: 0.15, duration: 0.08 })
        .to(overlay, { opacity: 0.85, duration: 0.06 })
        .to(overlay, { opacity: 0, duration: 0.22, ease: 'power2.out' });
    } else {
      overlay.classList.remove('is-active');
      if (intro) intro.classList.add('is-hidden');
    }
  };

  if (introBtn) {
    introBtn.addEventListener('click', turnOnRoomLamp);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      turnOnRoomLamp();
    }
  });

  const updateTarget = (x, y) => {
    targetX = x;
    targetY = y;
  };

  window.addEventListener('mousemove', (e) => updateTarget(e.clientX, e.clientY), { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) {
      updateTarget(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener('wheel', (e) => {
    if (!e.shiftKey || !active) return;
    radius = Math.min(520, Math.max(100, radius - e.deltaY * 0.35));
    root.style.setProperty('--torch-radius', `${radius}px`);
  }, { passive: true });

  const tick = () => {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    root.style.setProperty('--torch-x', `${currentX.toFixed(1)}px`);
    root.style.setProperty('--torch-y', `${currentY.toFixed(1)}px`);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();


// === GSAP ScrollTrigger Choreography ===
(function initMotionUpgrade() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.services-teaser-list .service-row', {
      y: 28,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.services-teaser-list',
        start: 'top 82%',
        once: true
      }
    });
  }
})();





// === Toggleable Venetian Blinds ===
(function initBlindsToggle() {
  const blinds = document.getElementById('noir-blinds');
  const btn = document.getElementById('blinds-toggle');
  if (!blinds || !btn) return;

  let on = true;
  btn.addEventListener('click', () => {
    on = !on;
    blinds.classList.toggle('is-off', !on);
    btn.setAttribute('aria-pressed', String(on));
    btn.textContent = on ? 'BLINDS: ON' : 'BLINDS: OFF';
  });
})();


// === Service Tabs Switching (Event Delegation) ===
(function initServiceTabs() {
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-service-tab]');
    if (!tab) return;
    const idx = tab.getAttribute('data-service-tab');
    document.querySelectorAll('[data-service-tab]').forEach((t) => {
      const active = t.getAttribute('data-service-tab') === idx;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-service-panel]').forEach((p) => {
      p.classList.toggle('is-active', p.getAttribute('data-service-panel') === idx);
    });
  });
})();
