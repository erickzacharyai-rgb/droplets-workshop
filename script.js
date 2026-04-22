/* ============================================
   DROPLETS WORKSHOP — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Loading Screen ---
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 2200);
    });
    // Fallback
    setTimeout(() => loader.classList.add('hidden'), 4000);
  }

  // --- Cursor Glow & Robot Tracker ---
  const glow = document.getElementById('cursorGlow');
  const robotHead = document.getElementById('robotHead');
  const robotEyes = document.getElementById('robotEyes');
  const robotHandL = document.getElementById('robotHandL');
  const robotHandR = document.getElementById('robotHandR');
  
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      // Update cursor glow
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      if (!glow.classList.contains('active')) glow.classList.add('active');

      // Update Robot if it exists
      if (robotHead && robotEyes) {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        
        // Calculate relative mouse position (-1 to 1)
        const relX = (e.clientX - cx) / cx;
        const relY = (e.clientY - cy) / cy;
        
        // Rotate head slightly deeper and add pan
        const rotation = relX * 25;
        const tilt = relY * 15;
        
        robotHead.style.transform = `rotate(${rotation}deg) translateY(${tilt}px) translateX(${relX * 10}px)`;
        
        // Move eyes inside visor, much farther distances
        const eyeX = relX * 35;
        const eyeY = relY * 15;
        robotEyes.style.transform = `translate(${eyeX}px, ${eyeY}px)`;
        
        // Move hands
        if (robotHandL && robotHandR) {
          const handX = relX * 80;
          const handY = relY * 80;
          robotHandL.style.transform = `translate(${handX - 20}px, ${handY + 20}px) rotate(${-15 + (relX * 10)}deg)`;
          robotHandR.style.transform = `translate(${handX + 20}px, ${handY + 20}px) rotate(${15 + (relX * 10)}deg)`;
        }
      }
    });
  }

  // --- Page Transitions & Robot Hand Wipe ---
  let isTransitioning = false;
  
  const links = document.querySelectorAll('a[href]:not([target=\"_blank\"]):not([href^=\"#\"])');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.indexOf('.html') !== -1 && !href.startsWith('http')) {
        e.preventDefault();
        if (isTransitioning) return;
        isTransitioning = true;
        
        document.body.classList.add('page-leaving');
        
        setTimeout(() => {
           window.location.href = href;
        }, 700);
      }
    });
  });

  // Entering animation
  document.body.classList.add('page-entering');
  setTimeout(() => {
    document.body.classList.remove('page-entering');
  }, 50);

  // --- Navigation ---
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  let lastScroll = 0;

  if (navbar) {
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.classList.add('nav-hidden');
      } else {
        navbar.classList.remove('nav-hidden');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // --- Hero Animations ---
  const heroElements = document.querySelectorAll('.hero-badge, .hero h1, .hero-subtitle, .hero-actions');
  heroElements.forEach((el, i) => {
    setTimeout(() => {
      el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 2400 + (i * 150));
  });

  // --- Scroll Reveal ---
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => revealObserver.observe(el));

  // --- Video Player ---
  const video = document.getElementById('showreelVideo');
  const overlay = document.getElementById('videoOverlay');
  if (video && overlay) {
    overlay.addEventListener('click', () => {
      if (video.paused) {
        video.muted = false;
        video.play();
        overlay.classList.add('playing');
      } else {
        video.pause();
        overlay.classList.remove('playing');
      }
    });
    video.addEventListener('ended', () => {
      overlay.classList.remove('playing');
      video.muted = true;
    });
    video.addEventListener('click', () => {
      video.pause();
      overlay.classList.remove('playing');
    });
  }

  // --- Stats Counter ---
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'));
          const suffix = el.getAttribute('data-suffix') || '';
          let current = 0;
          const increment = target / 60;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = Math.floor(current).toLocaleString('id-ID') + suffix;
          }, 25);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => countObserver.observe(el));
  }

  // --- Portfolio Filter ---
  const filterTabs = document.querySelectorAll('.filter-tab');
  const portfolioItems = document.querySelectorAll('.portfolio-full-item');
  if (filterTabs.length > 0 && portfolioItems.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Update active tab
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const filter = tab.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
          const categories = item.getAttribute('data-category');
          if (filter === 'all' || categories.includes(filter)) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // --- Smooth Scroll for hash links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
