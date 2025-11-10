/* ============================================
   HESTION — GROWTH PARTNERS
   JavaScript Interactions
   ============================================ */

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Track analytics events
 */
function trackEvent(eventName, eventData = {}) {
  // Placeholder for analytics tracking
  console.log('Analytics Event:', eventName, eventData);
  
  // When analytics is implemented, use:
  // gtag('event', eventName, eventData);
  // or
  // window.dataLayer = window.dataLayer || [];
  // window.dataLayer.push({ event: eventName, ...eventData });
}

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Check if element is in viewport
 */
function isInViewport(element, offset = 100) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
    rect.bottom >= 0
  );
}

// ============================================
// HEADER STICKY & SCROLL BEHAVIOR
// ============================================

const header = document.getElementById('header');
let lastScrollTop = 0;
const scrollThreshold = 100;

function handleHeaderScroll() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  // Add shadow when scrolled
  if (scrollTop > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScrollTop = scrollTop;
}

window.addEventListener('scroll', debounce(handleHeaderScroll, 10));

// ============================================
// MOBILE NAVIGATION
// ============================================

const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
const navLinks = nav.querySelectorAll('.header__link');

function toggleMobileMenu() {
  const isActive = nav.classList.toggle('active');
  navToggle.classList.toggle('active');
  navToggle.setAttribute('aria-expanded', isActive);
  
  // Prevent body scroll when menu is open
  if (isActive) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

function closeMobileMenu() {
  nav.classList.remove('active');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', toggleMobileMenu);

// Close menu when clicking on a link
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    closeMobileMenu();
    
    // Smooth scroll to section
    const targetId = link.getAttribute('href');
    if (targetId.startsWith('#')) {
      e.preventDefault();
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const headerHeight = header.offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (nav.classList.contains('active') && 
      !nav.contains(e.target) && 
      !navToggle.contains(e.target)) {
    closeMobileMenu();
  }
});

// Close menu on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('active')) {
    closeMobileMenu();
  }
});

// ============================================
// REVEAL ON SCROLL ANIMATIONS
// ============================================

const revealElements = document.querySelectorAll('.reveal-on-scroll');

function revealOnScroll() {
  revealElements.forEach(element => {
    if (isInViewport(element, 100)) {
      element.classList.add('revealed');
    }
  });
}

// Initial check
revealOnScroll();

// Check on scroll
window.addEventListener('scroll', debounce(revealOnScroll, 50));

// ============================================
// TESTIMONIALS SLIDER
// ============================================

const testimonialsTrack = document.querySelector('.testimonials__track');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.testimonials__btn--prev');
const nextBtn = document.querySelector('.testimonials__btn--next');
const dotsContainer = document.getElementById('testimonials-dots');

let currentTestimonial = 0;
const totalTestimonials = testimonialCards.length;
let testimonialAutoplayInterval;

// Create dots
function createTestimonialDots() {
  for (let i = 0; i < totalTestimonials; i++) {
    const dot = document.createElement('button');
    dot.classList.add('testimonials__dot');
    dot.setAttribute('aria-label', `Ver testimonio ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(i));
    dotsContainer.appendChild(dot);
  }
}

// Show specific testimonial
function showTestimonial(index) {
  testimonialCards.forEach((card, i) => {
    card.classList.remove('active');
    if (i === index) {
      card.classList.add('active');
    }
  });
  
  // Update dots
  const dots = dotsContainer.querySelectorAll('.testimonials__dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
  
  currentTestimonial = index;
}

// Go to specific testimonial
function goToTestimonial(index) {
  showTestimonial(index);
  resetTestimonialAutoplay();
}

// Next testimonial
function nextTestimonial() {
  const next = (currentTestimonial + 1) % totalTestimonials;
  showTestimonial(next);
}

// Previous testimonial
function prevTestimonial() {
  const prev = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
  showTestimonial(prev);
}

// Autoplay
function startTestimonialAutoplay() {
  testimonialAutoplayInterval = setInterval(nextTestimonial, 5000);
}

function stopTestimonialAutoplay() {
  clearInterval(testimonialAutoplayInterval);
}

function resetTestimonialAutoplay() {
  stopTestimonialAutoplay();
  startTestimonialAutoplay();
}

// Event listeners
if (prevBtn && nextBtn) {
  createTestimonialDots();
  showTestimonial(0);
  startTestimonialAutoplay();
  
  prevBtn.addEventListener('click', () => {
    prevTestimonial();
    resetTestimonialAutoplay();
  });
  
  nextBtn.addEventListener('click', () => {
    nextTestimonial();
    resetTestimonialAutoplay();
  });
  
  // Pause autoplay on hover
  testimonialsTrack.addEventListener('mouseenter', stopTestimonialAutoplay);
  testimonialsTrack.addEventListener('mouseleave', startTestimonialAutoplay);
}

// ============================================
// FAQ ACCORDION
// ============================================

const faqQuestions = document.querySelectorAll('.faq-item__question');

faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const isExpanded = question.getAttribute('aria-expanded') === 'true';
    
    // Close all other FAQs
    faqQuestions.forEach(q => {
      if (q !== question) {
        q.setAttribute('aria-expanded', 'false');
      }
    });
    
    // Toggle current FAQ
    question.setAttribute('aria-expanded', !isExpanded);
  });
});

// ============================================
// FORM VALIDATION
// ============================================

const contactForm = document.getElementById('contact-form');

// Validation rules
const validationRules = {
  name: {
    required: true,
    minLength: 2,
    pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
    errorMessages: {
      required: 'El nombre es obligatorio',
      minLength: 'El nombre debe tener al menos 2 caracteres',
      pattern: 'El nombre solo puede contener letras'
    }
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMessages: {
      required: 'El email es obligatorio',
      pattern: 'Por favor ingresa un email válido'
    }
  },
  phone: {
    required: true,
    pattern: /^(\+?56)?[ ]?[0-9]{8,9}$/,
    errorMessages: {
      required: 'El teléfono es obligatorio',
      pattern: 'Por favor ingresa un teléfono válido (ej: +56912345678)'
    }
  },
  'business-type': {
    required: true,
    errorMessages: {
      required: 'Por favor selecciona un tipo de negocio'
    }
  },
  message: {
    required: true,
    minLength: 10,
    errorMessages: {
      required: 'El mensaje es obligatorio',
      minLength: 'El mensaje debe tener al menos 10 caracteres'
    }
  },
  privacy: {
    required: true,
    errorMessages: {
      required: 'Debes aceptar la política de privacidad'
    }
  }
};

// Validate field
function validateField(field) {
  const fieldName = field.name;
  const fieldValue = field.type === 'checkbox' ? field.checked : field.value.trim();
  const rules = validationRules[fieldName];
  const errorElement = document.getElementById(`${fieldName}-error`);
  
  if (!rules) return true;
  
  let isValid = true;
  let errorMessage = '';
  
  // Required validation
  if (rules.required && !fieldValue) {
    isValid = false;
    errorMessage = rules.errorMessages.required;
  }
  
  // MinLength validation
  if (isValid && rules.minLength && fieldValue.length < rules.minLength) {
    isValid = false;
    errorMessage = rules.errorMessages.minLength;
  }
  
  // Pattern validation
  if (isValid && rules.pattern && fieldValue && !rules.pattern.test(fieldValue)) {
    isValid = false;
    errorMessage = rules.errorMessages.pattern;
  }
  
  // Update UI
  if (errorElement) {
    if (!isValid) {
      field.classList.add('error');
      errorElement.textContent = errorMessage;
      errorElement.classList.add('visible');
    } else {
      field.classList.remove('error');
      errorElement.textContent = '';
      errorElement.classList.remove('visible');
    }
  }
  
  return isValid;
}

// Validate form
function validateForm(form) {
  let isValid = true;
  const formData = new FormData(form);
  
  for (const [fieldName] of formData.entries()) {
    const field = form.elements[fieldName];
    if (field && !validateField(field)) {
      isValid = false;
    }
  }
  
  // Also validate checkbox
  const privacyCheckbox = form.elements['privacy'];
  if (privacyCheckbox && !validateField(privacyCheckbox)) {
    isValid = false;
  }
  
  return isValid;
}

// Handle form submission
if (contactForm) {
  // Real-time validation on blur
  const formFields = contactForm.querySelectorAll('input, select, textarea');
  formFields.forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        validateField(field);
      }
    });
  });
  
  // Form submit
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!validateForm(contactForm)) {
      // Focus on first error
      const firstError = contactForm.querySelector('.error');
      if (firstError) {
        firstError.focus();
      }
      return;
    }
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());
    
    // Track form submission
    trackEvent('form_submit', {
      businessType: data['business-type']
    });
    
    // Disable submit button
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    
    try {
      // Here you would send the data to your backend
      // For now, we'll simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Success feedback
      alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
      contactForm.reset();
      
      // Remove all error states
      formFields.forEach(field => {
        field.classList.remove('error');
        const errorElement = document.getElementById(`${field.name}-error`);
        if (errorElement) {
          errorElement.classList.remove('visible');
        }
      });
      
    } catch (error) {
      // Error feedback
      alert('Hubo un error al enviar el mensaje. Por favor intenta nuevamente o contáctanos por WhatsApp.');
      console.error('Form submission error:', error);
    } finally {
      // Re-enable submit button
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

// ============================================
// LAZY LOADING IMAGES
// ============================================

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        observer.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px'
  });
  
  const lazyImages = document.querySelectorAll('img[data-src]');
  lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================================
// CTA TRACKING
// ============================================

// Track all CTA clicks
const ctaButtons = document.querySelectorAll('[data-event]');
ctaButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    const eventName = button.getAttribute('data-event');
    const eventData = {
      elementType: button.tagName.toLowerCase(),
      elementText: button.textContent.trim(),
      elementHref: button.getAttribute('href') || ''
    };
    trackEvent(eventName, eventData);
  });
});

// Track App Hestion link clicks
const appLinks = document.querySelectorAll('.header__link--app');
appLinks.forEach(link => {
  link.addEventListener('click', () => {
    trackEvent('app_hestion_click', {
      location: 'header',
      destination: 'app.hestion.cl'
    });
  });
});

// ============================================
// SMOOTH SCROLL FOR ALL INTERNAL LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#' || targetId === '#comparar') return; // Skip empty anchors
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// ACTIVE SECTION HIGHLIGHTING
// ============================================

const sections = document.querySelectorAll('section[id]');
const menuLinks = document.querySelectorAll('.header__link');

function highlightActiveSection() {
  const scrollPosition = window.pageYOffset + header.offsetHeight + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      menuLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', debounce(highlightActiveSection, 100));

// ============================================
// KEYBOARD NAVIGATION IMPROVEMENTS
// ============================================

// Trap focus in mobile menu when open
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];
  
  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
}

// Apply focus trap to mobile menu when active
const menuObserver = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.attributeName === 'class') {
      if (nav.classList.contains('active')) {
        trapFocus(nav);
      }
    }
  });
});

menuObserver.observe(nav, { attributes: true });

// ============================================
// PRELOAD CRITICAL RESOURCES
// ============================================

// Preload hero image for better LCP
window.addEventListener('DOMContentLoaded', () => {
  const heroImage = document.querySelector('.hero__image');
  if (heroImage && heroImage.src) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = heroImage.src;
    document.head.appendChild(link);
  }
});

// ============================================
// PERFORMANCE MONITORING
// ============================================

// Log performance metrics (optional, for development)
window.addEventListener('load', () => {
  if ('performance' in window) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page Load Time:', pageLoadTime + 'ms');
  }
});

// ============================================
// SERVICE WORKER REGISTRATION (Optional)
// ============================================

// Uncomment to enable service worker for PWA functionality
/*
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('Service Worker registered:', registration);
      })
      .catch(error => {
        console.log('Service Worker registration failed:', error);
      });
  });
}
*/

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log(
  '%c🚀 Hestion — Growth Partners',
  'font-size: 24px; font-weight: bold; color: #223549;'
);
console.log(
  '%cInnovación + Educación Financiera + Sostenibilidad',
  'font-size: 14px; font-style: italic; color: #807D50;'
);
console.log(
  '%cDesarrollado con ❤️ para impulsar el crecimiento de tu empresa',
  'font-size: 12px; color: #92A47A;'
);
