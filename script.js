document.addEventListener('DOMContentLoaded', () => {
  // --- Language Switcher ---
  const htmlEl = document.documentElement;
  const langButtons = document.querySelectorAll('.lang-btn');

  // Load saved language or default to english
  const savedLang = localStorage.getItem('castle-pavers-lang') || 'en';
  setLanguage(savedLang);

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.classList.contains('en-btn') ? 'en' : 'es';
      setLanguage(lang);
    });
  });

  function setLanguage(lang) {
    if (lang === 'es') {
      htmlEl.classList.remove('lang-en');
      htmlEl.classList.add('lang-es');
      localStorage.setItem('castle-pavers-lang', 'es');
      
      // Update active state on buttons
      document.querySelectorAll('.en-btn').forEach(b => b.classList.remove('en-active'));
      document.querySelectorAll('.es-btn').forEach(b => b.classList.add('es-active'));
    } else {
      htmlEl.classList.remove('lang-es');
      htmlEl.classList.add('lang-en');
      localStorage.setItem('castle-pavers-lang', 'en');
      
      // Update active state on buttons
      document.querySelectorAll('.es-btn').forEach(b => b.classList.remove('es-active'));
      document.querySelectorAll('.en-btn').forEach(b => b.classList.add('en-active'));
    }
  }

  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      // Toggle icon between hamburger and close (lucide-menu and lucide-x)
      const svg = menuToggle.querySelector('svg');
      if (navMenu.classList.contains('active')) {
        svg.innerHTML = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
      } else {
        svg.innerHTML = '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>';
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const svg = menuToggle.querySelector('svg');
        svg.innerHTML = '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>';
      });
    });
  }

  // --- Navigation Active States (ScrollSpy) ---
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
      }
    });
  });

  // --- FAQ Accordions ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');
    
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-body').style.maxHeight = null;
      });
      
      if (!isActive) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  // --- Gallery Filter & Lightbox ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  // Lightbox Implementation
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox?.querySelector('img');
  const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
  const lightboxClose = lightbox?.querySelector('.lightbox-close');
  const lightboxPrev = lightbox?.querySelector('.lightbox-prev');
  const lightboxNext = lightbox?.querySelector('.lightbox-next');
  
  let currentGalleryIndex = 0;
  let activeGalleryItems = [];

  function updateActiveGalleryItems() {
    activeGalleryItems = Array.from(galleryItems).filter(item => !item.classList.contains('hide'));
  }

  function showLightboxImage(index) {
    if (index < 0) index = activeGalleryItems.length - 1;
    if (index >= activeGalleryItems.length) index = 0;
    
    currentGalleryIndex = index;
    const item = activeGalleryItems[currentGalleryIndex];
    const img = item.querySelector('img');
    const captionEn = item.querySelector('.gallery-overlay .lang-en').innerText;
    const captionEs = item.querySelector('.gallery-overlay .lang-es').innerText;
    
    if (lightboxImg && lightboxCaption) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      
      // Update caption language inside lightbox
      const isSpanish = htmlEl.classList.contains('lang-es');
      lightboxCaption.innerHTML = `<span class="lang-en">${captionEn}</span><span class="lang-es">${captionEs}</span>`;
      
      // Update visibility manually inside the caption elements
      const capEnEl = lightboxCaption.querySelector('.lang-en');
      const capEsEl = lightboxCaption.querySelector('.lang-es');
      if (isSpanish) {
        if (capEnEl) capEnEl.style.display = 'none';
        if (capEsEl) capEsEl.style.display = 'block';
      } else {
        if (capEnEl) capEnEl.style.display = 'block';
        if (capEsEl) capEsEl.style.display = 'none';
      }
    }
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      updateActiveGalleryItems();
      const index = activeGalleryItems.indexOf(item);
      if (index !== -1 && lightbox) {
        showLightboxImage(index);
        lightbox.classList.add('active');
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxImage(currentGalleryIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxImage(currentGalleryIndex + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }

  // --- Contact Form Submission ---
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simple validation indicator
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      // Set submitting state
      submitBtn.disabled = true;
      submitBtn.innerHTML = htmlEl.classList.contains('lang-es') 
        ? 'Enviando...' 
        : 'Sending...';

      // Simulate form submission delay
      setTimeout(() => {
        // Show success toast
        if (toast) {
          toast.classList.add('active');
          setTimeout(() => {
            toast.classList.remove('active');
          }, 4000);
        }

        // Reset form
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 1200);
    });
  }
});
