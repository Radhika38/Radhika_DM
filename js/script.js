/**
 * RADHIKA BAROT — PREMIUM PORTFOLIO JAVASCRIPT
 * Code • Digital Marketing • Video Editing • AI/GenAI
 */

// 1. Form Endpoint Configuration
// Leave empty for demonstration / front-end success redirect flow.
// When an actual backend endpoint is ready, set the URL here.
const FORM_ENDPOINT = "";

// 2. DOM Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initPreloader();
  initScrollProgress();
  initCustomCursor();
  initNavigation();
  initHeroVideo();
  initReelVideos();
  initProjectCardSkeletons();
  initProjectModal();
  initTestimonialsFilter();
  initContactForm();
  initBackToTop();
  initCardIntersectionObserver();
  initScrollReveal();
});

/* ==================================================
   PRELOADER
   ================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isReducedMotion) {
    preloader.classList.add('preloader-hidden');
    setTimeout(() => preloader.remove(), 200);
    return;
  }

  const bar = document.querySelector('.preloader-bar');
  const tagCode = document.getElementById('preload-tag-code');
  const tagMarket = document.getElementById('preload-tag-market');
  const tagCreate = document.getElementById('preload-tag-create');

  if (bar) bar.style.transform = 'scaleX(0.35)';

  setTimeout(() => {
    if (tagCode) tagCode.classList.add('active');
    if (bar) bar.style.transform = 'scaleX(0.65)';
  }, 180);

  setTimeout(() => {
    if (tagMarket) tagMarket.classList.add('active');
    if (bar) bar.style.transform = 'scaleX(0.85)';
  }, 360);

  setTimeout(() => {
    if (tagCreate) tagCreate.classList.add('active');
    if (bar) bar.style.transform = 'scaleX(1)';
  }, 540);

  setTimeout(() => {
    preloader.classList.add('preloader-hidden');
    setTimeout(() => {
      try { preloader.remove(); } catch (e) {}
    }, 550);
  }, 750);
}

/* ==================================================
   SCROLL PROGRESS BAR
   ================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }, { passive: true });
}

/* ==================================================
   CUSTOM CURSOR (DESKTOP)
   ================================================== */
function initCustomCursor() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const dot = document.querySelector('.custom-cursor-dot');
  const circle = document.querySelector('.custom-cursor-circle');
  if (!dot || !circle) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let circleX = mouseX;
  let circleY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function animateCircle() {
    circleX += (mouseX - circleX) * 0.18;
    circleY += (mouseY - circleY) * 0.18;
    circle.style.transform = `translate(${circleX}px, ${circleY}px)`;
    requestAnimationFrame(animateCircle);
  }
  requestAnimationFrame(animateCircle);

  // Hover states
  const interactives = document.querySelectorAll('a, button, .btn, .pill, .skill-pill, .focus-card, .expertise-card, .project-card, .why-card');
  interactives.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  const videoTargets = document.querySelectorAll('.hero-video-card, .reel-card');
  videoTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-video'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-video'));
  });
}

/* ==================================================
   NAVIGATION & MOBILE MENU
   ================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('nav-scrolled');
    } else {
      navbar.classList.remove('nav-scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (hamburger && mobileMenu) {
    const toggleMenu = () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.classList.toggle('scroll-locked', isOpen);
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('open')) {
          toggleMenu();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  }

  // Active section indicator using IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            } else if (href && href.startsWith('#')) {
              link.classList.remove('active');
            }
          });
        }
      });
    }, { threshold: 0.3 });

    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==================================================
   HERO VIDEO CONTROLS
   ================================================== */
function initHeroVideo() {
  const video = document.getElementById('hero-video');
  const soundBtn = document.getElementById('hero-video-sound-toggle');
  const playBtn = document.getElementById('hero-video-play-toggle');

  if (!video) return;

  // Sound Toggle
  if (soundBtn) {
    soundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      video.muted = !video.muted;
      if (video.muted) {
        soundBtn.innerHTML = '<span>UNMUTE ↗</span>';
      } else {
        soundBtn.innerHTML = '<span>MUTE ✕</span>';
      }
    });
  }

  // Play / Pause Toggle
  if (playBtn) {
    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (video.paused) {
        video.play();
        playBtn.innerHTML = '<span>PAUSE ⏸</span>';
      } else {
        video.pause();
        playBtn.innerHTML = '<span>PLAY ▶</span>';
      }
    });
  }

  // Clicking the video container plays/pauses
  const card = document.querySelector('.hero-video-card');
  if (card) {
    card.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        if (playBtn) playBtn.innerHTML = '<span>PAUSE ⏸</span>';
      } else {
        video.pause();
        if (playBtn) playBtn.innerHTML = '<span>PLAY ▶</span>';
      }
    });
  }
}

/* ==================================================
   CONTENT & MOTION REEL VIDEOS & MODAL
   ================================================== */
function initReelVideos() {
  const reelCards = document.querySelectorAll('.reel-card');
  if (!reelCards.length) return;

  const modal = document.getElementById('reel-modal');
  const modalVideo = document.getElementById('reel-modal-video');
  const modalClose = document.getElementById('reel-modal-close-btn');
  const modalTitle = document.getElementById('reel-modal-title');
  const modalTag = document.getElementById('reel-modal-tag');
  const modalDesc = document.getElementById('reel-modal-desc');

  // Close Reel Modal
  const closeReelModal = () => {
    if (!modal) return;
    modal.classList.remove('is-active');
    document.body.classList.remove('modal-open');
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.load();
    }
  };

  if (modalClose) {
    modalClose.addEventListener('click', closeReelModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeReelModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-active')) {
      closeReelModal();
    }
  });

  reelCards.forEach((card) => {
    const frame = card.querySelector('.reel-visual-frame');
    const video = card.querySelector('.reel-video-element');
    const playBtn = card.querySelector('.reel-play-btn');
    const soundBtn = card.querySelector('.reel-sound-btn');
    const progressFill = card.querySelector('.reel-progress-fill');
    const textPlayTrigger = card.querySelector('.reel-btn-play-trigger');
    const expandBtn = card.querySelector('.reel-btn-expand');

    if (!video) return;

    // Helper to update play/pause UI state
    const updatePlayState = (isPlaying) => {
      if (isPlaying) {
        if (frame) frame.classList.add('is-playing');
        if (playBtn) playBtn.innerHTML = '⏸';
        if (textPlayTrigger) {
          textPlayTrigger.innerHTML = '<span class="trigger-icon">⏸</span><span class="trigger-text">PAUSE REEL</span>';
        }
      } else {
        if (frame) frame.classList.remove('is-playing');
        if (playBtn) playBtn.innerHTML = '▶';
        if (textPlayTrigger) {
          textPlayTrigger.innerHTML = '<span class="trigger-icon">▶</span><span class="trigger-text">PLAY REEL</span>';
        }
      }
    };

    // Toggle Play/Pause
    const togglePlay = () => {
      if (video.paused) {
        // Pause any other playing reels
        document.querySelectorAll('.reel-video-element').forEach((v) => {
          if (v !== video && !v.paused) {
            v.pause();
            const parentFrame = v.closest('.reel-visual-frame');
            if (parentFrame) parentFrame.classList.remove('is-playing');
          }
        });
        video.play().catch(() => {});
        updatePlayState(true);
      } else {
        video.pause();
        updatePlayState(false);
      }
    };

    // Toggle Sound
    if (soundBtn) {
      soundBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        video.muted = !video.muted;
        const soundIcon = soundBtn.querySelector('.sound-icon');
        if (soundIcon) {
          soundIcon.textContent = video.muted ? '🔇' : '🔊';
        }
        if (!video.muted && video.paused) {
          video.play().catch(() => {});
          updatePlayState(true);
        }
      });
    }

    // Frame or play button clicks toggle playback
    if (frame) {
      frame.addEventListener('click', (e) => {
        if (e.target.closest('.reel-sound-btn')) return;
        togglePlay();
      });
    }

    if (textPlayTrigger) {
      textPlayTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
      });
    }

    // Video progress bar
    if (progressFill) {
      video.addEventListener('timeupdate', () => {
        if (video.duration) {
          const pct = (video.currentTime / video.duration) * 100;
          progressFill.style.width = `${pct}%`;
        }
      });
    }

    // Video events
    video.addEventListener('play', () => updatePlayState(true));
    video.addEventListener('pause', () => updatePlayState(false));
    video.addEventListener('ended', () => {
      video.currentTime = 0;
      video.play().catch(() => {});
    });

    // Expand into Theater Modal
    if (expandBtn && modal && modalVideo) {
      expandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = expandBtn.getAttribute('data-reel-src');
        const title = expandBtn.getAttribute('data-reel-title');
        const tag = expandBtn.getAttribute('data-reel-tag');
        const desc = expandBtn.getAttribute('data-reel-desc');

        if (modalTitle) modalTitle.textContent = title || '';
        if (modalTag) modalTag.textContent = tag || '';
        if (modalDesc) modalDesc.textContent = desc || '';

        // Pause current background video
        video.pause();
        updatePlayState(false);

        modalVideo.src = src;
        modalVideo.currentTime = video.currentTime || 0;
        modalVideo.muted = false; // unmuted for full theater experience
        modal.classList.add('is-active');
        document.body.classList.add('modal-open');
        modalVideo.play().catch(() => {});
      });
    }
  });
}

/* ==================================================
   PROJECT DETAIL MODAL & DATA
   ================================================== */
const PROJECTS_DATA = {
  'dm1': {
    number: '01',
    category: 'Digital Marketing · Personal Project',
    title: 'Personal Website SEO Optimization',
    techStack: ['SEO', 'Keyword Research', 'On-Page SEO', 'Website Optimization'],
    description: 'A hands-on personal project focused on improving my digital marketing portfolio website through structured keyword research, SEO-friendly page copy, semantic heading hierarchy, descriptive metadata, and clean internal linking.',
    outcome: 'Built a search-ready website structure with clear topic relevance, optimized meta tags, descriptive image alt text, and logical page hierarchy.',
    image: 'assets/images/personal-website-seo-optimization.jpg',
    role: 'Personal Project — SEO Strategy & On-Page Optimization'
  },
  'dm2': {
    number: '02',
    category: 'Digital Marketing · Personal Project',
    title: 'Google Analytics & Tracking Setup',
    techStack: ['GA4', 'Google Tag Manager', 'Website Tracking', 'Analytics'],
    description: 'A practical personal analytics implementation configuring Google Analytics 4 and Google Tag Manager on my personal website to connect tracking tags, monitor page views, and observe visitor navigation flow.',
    outcome: 'Established clean GA4 and GTM tracking architecture to measure site engagement and support informed website improvements.',
    image: 'assets/images/google-analytics-tracking-setup.jpg',
    role: 'Personal Project — GA4 & GTM Implementation'
  },
  'p1': {
    number: '01',
    category: 'Web Development',
    title: 'E-Commerce Website',
    techStack: ['HTML5', 'CSS3', 'Responsive Design'],
    description: 'A responsive online shopping website with structured product displays, intuitive category navigation, and a user-friendly shopping experience across desktop and mobile devices.',
    outcome: 'Created a structured front-end shopping experience with responsive layouts and clear product-focused navigation.',
    image: 'assets/images/project-ecommerce.jpg',
    role: 'Front-End UI Design & Responsive Architecture'
  },
  'p2': {
    number: '02',
    category: 'Web Application',
    title: 'Airline Booking System',
    techStack: ['PHP', 'MySQL', 'Web Application'],
    description: 'A flight reservation application built to manage flight schedules, passenger bookings, and relational database records through origin-destination search and confirmation workflows.',
    outcome: 'Built a functional PHP and MySQL application structure around booking interactions and structured reservation records.',
    image: 'assets/images/project-airline.jpg',
    role: 'Full-Stack Development & Database Design'
  },
  'p3': {
    number: '03',
    category: 'Web Application',
    title: 'Gym Management System',
    techStack: ['Laravel', 'PHP', 'MySQL'],
    description: 'A gym management application for handling member registrations, trainer assignments, class schedules, and billing records inside a unified administrative interface.',
    outcome: 'Created a structured Laravel web application for organizing fitness facility operations and database records.',
    image: 'assets/images/project-gym.jpg',
    role: 'Backend Development & CRUD Architecture'
  },
  'p4': {
    number: '04',
    category: 'Automation & API',
    title: 'Social Media Auto Posting System',
    techStack: ['Python', 'Django', 'REST APIs'],
    description: 'A Django-based automation project designed to schedule and manage social media publishing through REST APIs, queued post workflows, and structured media formatting.',
    outcome: 'Implemented an API-driven Python and Django workflow connecting scheduled content queues with social publishing endpoints.',
    image: 'assets/images/project-socialhub.jpg',
    role: 'API Integration & Scheduling Workflow'
  },
  'p5': {
    number: '05',
    category: 'Mobile App Concept',
    title: 'AiCruit AI Job Matching App',
    techStack: ['Kotlin', 'Firebase', 'AI Matching'],
    description: 'An AI-powered mobile app concept designed to analyze resumes, extract candidate skills, and match applicants with relevant job opportunities. Built as an academic and concept prototype rather than a commercial release.',
    outcome: 'Designed a mobile app concept combining resume analysis workflows, skill extraction, and structured job-matching logic.',
    image: 'assets/images/project-aicruit.jpg',
    role: 'Concept Project — Android Architecture & AI Matching Logic'
  }
};

/* ==================================================
   PROJECT CARD SKELETON LOADING
   ================================================== */
function initProjectCardSkeletons() {
  const wrappers = document.querySelectorAll('.project-visual-wrapper');
  wrappers.forEach((wrapper) => {
    const img = wrapper.querySelector('.project-img');
    if (!img) return;

    const setLoaded = () => {
      wrapper.classList.add('image-loaded');
    };

    if (img.complete && img.naturalHeight !== 0) {
      setLoaded();
    } else {
      img.addEventListener('load', setLoaded);
      img.addEventListener('error', setLoaded);
    }
  });
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!modal) return;

  const modalContainer = modal.querySelector('.modal-container');
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTech = document.getElementById('modal-tech');
  const modalOutcome = document.getElementById('modal-outcome');
  const modalRole = document.getElementById('modal-role');

  const openModal = (projectId) => {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    // Activate skeleton loading state on modal
    if (modalContainer) {
      modalContainer.classList.remove('is-loaded');
      modalContainer.classList.add('is-loading');
    }

    modal.classList.add('active');
    document.body.classList.add('scroll-locked');

    if (modalImg) {
      modalImg.src = data.image;
      modalImg.alt = `${data.title} Project Preview`;
      modalImg.title = `${data.title} — Radhika Barot`;
    }
    if (modalCategory) modalCategory.textContent = `${data.number} / ${data.category}`;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.description;
    if (modalOutcome) modalOutcome.textContent = data.outcome;
    if (modalRole) modalRole.textContent = data.role;

    if (modalTech) {
      modalTech.innerHTML = '';
      data.techStack.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'pill';
        span.textContent = t;
        modalTech.appendChild(span);
      });
    }

    // Gracefully transition from skeleton to populated case study details
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finishLoading = () => {
      if (modalContainer) {
        modalContainer.classList.remove('is-loading');
        modalContainer.classList.add('is-loaded');
      }
    };

    if (isReducedMotion) {
      finishLoading();
    } else {
      setTimeout(finishLoading, 260);
    }
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.classList.remove('scroll-locked');
    if (modalContainer) {
      modalContainer.classList.remove('is-loading', 'is-loaded');
    }
  };

  // Triggers
  document.querySelectorAll('[data-project-id]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const id = trigger.getAttribute('data-project-id');
      openModal(id);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ==================================================
   CONTACT FORM & META PIXEL WORKFLOW
   ================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const phoneInput = document.getElementById('form-phone');
  const serviceInput = document.getElementById('form-service');
  const messageInput = document.getElementById('form-message');
  const submitBtn = document.getElementById('form-submit-btn');

  // Modular validation rules
  const validators = {
    fullName: (value) => {
      const trimmed = (value || '').trim();
      if (!trimmed) {
        return 'Please enter your full name.';
      }
      if (trimmed.length < 2) {
        return 'Full name must be at least 2 characters long.';
      }
      if (!/[a-zA-Z\u00C0-\u024F\u1E00-\u1EFF]/.test(trimmed)) {
        return 'Please enter a valid name containing alphabetical letters.';
      }
      return null;
    },

    email: (value) => {
      const trimmed = (value || '').trim();
      if (!trimmed) {
        return 'Please enter your email address.';
      }
      // Strict standard-compliant regex check for email format
      const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
      if (!emailRegex.test(trimmed)) {
        return 'Please enter a valid email format (e.g., name@domain.com).';
      }
      return null;
    },

    phone: (value) => {
      const trimmed = (value || '').trim();
      if (!trimmed) {
        return null; // Phone number is optional
      }
      const digitsOnly = trimmed.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        return 'Phone number must contain at least 7 digits.';
      }
      if (digitsOnly.length > 16) {
        return 'Please enter a valid phone number (up to 16 digits).';
      }
      const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{2,6}[-\s\.]?[0-9]{2,6}$/;
      if (!phoneRegex.test(trimmed) && !/^\+?[0-9\s\-()]{7,20}$/.test(trimmed)) {
        return 'Please enter a valid phone number format (e.g. +91 98765 43210).';
      }
      return null;
    },

    service: (value) => {
      if (!value || value.trim() === '') {
        return 'Please select a service interest from the list.';
      }
      return null;
    },

    message: (value) => {
      const trimmed = (value || '').trim();
      if (!trimmed) {
        return 'Please enter a message describing your project.';
      }
      if (trimmed.length < 10) {
        return `Message must be at least 10 characters long (${trimmed.length}/10 entered).`;
      }
      return null;
    }
  };

  const getValidatorForInput = (input) => {
    if (input === nameInput) return validators.fullName;
    if (input === emailInput) return validators.email;
    if (input === phoneInput) return validators.phone;
    if (input === serviceInput) return validators.service;
    if (input === messageInput) return validators.message;
    return null;
  };

  const setError = (input, message) => {
    const parent = input.closest('.form-group');
    if (!parent) return;
    parent.classList.add('has-error');
    parent.classList.remove('is-valid');
    input.setAttribute('aria-invalid', 'true');

    let errorMsg = parent.querySelector('.form-error-msg');
    if (!errorMsg) {
      errorMsg = document.createElement('div');
      errorMsg.className = 'form-error-msg';
      errorMsg.id = `${input.id}-error`;
      errorMsg.setAttribute('role', 'alert');
      errorMsg.setAttribute('aria-live', 'polite');
      parent.appendChild(errorMsg);
    }
    input.setAttribute('aria-describedby', errorMsg.id);

    errorMsg.innerHTML = `
      <span class="form-error-icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </span>
      <span>${message}</span>
    `;
  };

  const clearError = (input) => {
    const parent = input.closest('.form-group');
    if (!parent) return;
    parent.classList.remove('has-error');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');

    const errorMsg = parent.querySelector('.form-error-msg');
    if (errorMsg) {
      errorMsg.innerHTML = '';
    }

    if (input.value && input.value.trim().length > 0) {
      parent.classList.add('is-valid');
    } else {
      parent.classList.remove('is-valid');
    }
  };

  const validateInput = (input) => {
    const validator = getValidatorForInput(input);
    if (!validator) return true;
    const error = validator(input.value);
    if (error) {
      setError(input, error);
      return false;
    } else {
      clearError(input);
      return true;
    }
  };

  // Real-time inline validation on blur and input
  const allInputs = [nameInput, emailInput, phoneInput, serviceInput, messageInput].filter(Boolean);

  allInputs.forEach((input) => {
    // Validate on blur once user has interacted with the field
    input.addEventListener('blur', () => {
      input.dataset.touched = 'true';
      validateInput(input);
    });

    // Real-time re-validation while typing if field currently has an error or was touched
    input.addEventListener('input', () => {
      const parent = input.closest('.form-group');
      if (parent && (parent.classList.contains('has-error') || input.dataset.touched === 'true')) {
        validateInput(input);
      }
    });

    // Handle select dropdown changes immediately
    input.addEventListener('change', () => {
      input.dataset.touched = 'true';
      validateInput(input);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let hasError = false;
    let firstInvalidInput = null;

    // Validate every field and render inline errors
    allInputs.forEach((input) => {
      input.dataset.touched = 'true';
      const isValid = validateInput(input);
      if (!isValid) {
        hasError = true;
        if (!firstInvalidInput) {
          firstInvalidInput = input;
        }
        // Micro-interaction: trigger input shake on invalid fields
        input.classList.remove('input-shake');
        void input.offsetWidth; // force browser layout reflow
        input.classList.add('input-shake');
        setTimeout(() => input.classList.remove('input-shake'), 450);
      }
    });

    // If validation fails, focus the first problematic input and stop
    if (hasError) {
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    const nameVal = nameInput ? nameInput.value.trim() : '';
    const emailVal = emailInput ? emailInput.value.trim() : '';
    const phoneVal = phoneInput ? phoneInput.value.trim() : '';
    const serviceVal = serviceInput ? serviceInput.value : '';
    const messageVal = messageInput ? messageInput.value.trim() : '';

    // Prepare payload
    const formData = {
      fullName: nameVal,
      email: emailVal,
      phone: phoneVal,
      service: serviceVal,
      message: messageVal,
      submittedAt: new Date().toISOString()
    };

    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>SENDING ENQUIRY...</span>';
    submitBtn.disabled = true;

    try {
      if (FORM_ENDPOINT && FORM_ENDPOINT.trim() !== '') {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (!response.ok) {
          throw new Error('Form submission failed. Please try again.');
        }
      } else if (form.hasAttribute('data-netlify') && window.location.hostname.includes('netlify.app')) {
        const encoded = new URLSearchParams({
          'form-name': form.getAttribute('name') || 'contact',
          fullName: nameVal,
          email: emailVal,
          phone: phoneVal,
          service: serviceVal,
          message: messageVal
        }).toString();

        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encoded
        });

        if (!response.ok) {
          throw new Error('Form submission failed. Please try again or email directly.');
        }
      } else {
        // Local preview mode: simulated network delay
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      // Track Meta Pixel Lead event if pixel is present
      if (typeof window.fbq === 'function') {
        try {
          window.fbq('track', 'Lead');
          console.log('[Meta Pixel] Lead event tracked successfully.');
        } catch (pixelErr) {
          console.warn('[Meta Pixel] Tracking failed:', pixelErr);
        }
      }

      // Set session flags for thank-you page personalization and Meta Pixel Lead tracking
      sessionStorage.setItem('radhikaLeadPending', 'true');
      const firstName = nameVal.trim().split(' ')[0] || '';
      if (firstName) {
        sessionStorage.setItem('radhikaLeadName', firstName);
      }

      // Reset form inputs and clear valid states
      form.reset();
      allInputs.forEach((input) => {
        delete input.dataset.touched;
        const parent = input.closest('.form-group');
        if (parent) {
          parent.classList.remove('is-valid', 'has-error');
        }
      });

      // Redirect directly to the existing thank-you.html page
      window.location.href = 'thank-you.html';
    } catch (err) {
      showToast({
        type: 'error',
        title: 'Submission Failed',
        message: err.message || 'An error occurred while submitting your message. Please try again or email directly.',
        linkText: 'Email Directly ↗',
        linkUrl: 'mailto:barotradhika8@gmail.com',
        meta: 'barotradhika8@gmail.com',
        duration: 6500
      });
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
    }
  });
}

/* ==================================================
   TOAST NOTIFICATION ENGINE
   ================================================== */
function showToast({
  type = 'success',
  title = 'Inquiry Sent Successfully!',
  message = 'Thank you for reaching out. Your project inquiry has been received. Radhika will review your details and respond within 24–48 hours.',
  linkText = 'View Confirmation Page ↗',
  linkUrl = 'thank-you.html',
  meta = 'Direct Email: barotradhika8@gmail.com',
  duration = 7000
} = {}) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('role', 'region');
    container.setAttribute('aria-label', 'Notifications');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast-card toast-${type}`;
  toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

  const iconSvg = type === 'error'
    ? `<svg class="toast-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>`
    : `<svg class="toast-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 6 9 17l-5-5"></path>
      </svg>`;

  const actionHtml = linkText && linkUrl
    ? `<div class="toast-actions">
        <a href="${linkUrl}" class="toast-action-link">${linkText}</a>
        ${meta ? `<span class="toast-separator">•</span><span class="toast-meta">${meta}</span>` : ''}
      </div>`
    : (meta ? `<div class="toast-actions"><span class="toast-meta">${meta}</span></div>` : '');

  toast.innerHTML = `
    <div class="toast-icon-wrapper">
      ${iconSvg}
    </div>
    <div class="toast-content">
      <div class="toast-header">
        <h4 class="toast-title">${title}</h4>
        <button type="button" class="toast-close-btn" aria-label="Dismiss notification">✕</button>
      </div>
      <p class="toast-message">${message}</p>
      ${actionHtml}
    </div>
    <div class="toast-progress-bar">
      <div class="toast-progress-fill" style="animation-duration: ${duration}ms;"></div>
    </div>
  `;

  container.appendChild(toast);

  let isPaused = false;
  let remainingTime = duration;
  let startTime = Date.now();
  let dismissTimer = null;

  const removeToast = () => {
    if (toast.classList.contains('toast-hiding')) return;
    toast.classList.add('toast-hiding');
    setTimeout(() => {
      if (toast.parentElement) {
        toast.parentElement.removeChild(toast);
      }
    }, 380);
  };

  const startTimer = (time) => {
    clearTimeout(dismissTimer);
    startTime = Date.now();
    dismissTimer = setTimeout(removeToast, time);
  };

  startTimer(duration);

  // Pause timer when hovered so user has ample time to read or click
  toast.addEventListener('mouseenter', () => {
    isPaused = true;
    clearTimeout(dismissTimer);
    remainingTime -= (Date.now() - startTime);
    const progressFill = toast.querySelector('.toast-progress-fill');
    if (progressFill) {
      progressFill.style.animationPlayState = 'paused';
    }
  });

  toast.addEventListener('mouseleave', () => {
    if (isPaused) {
      isPaused = false;
      const progressFill = toast.querySelector('.toast-progress-fill');
      if (progressFill) {
        progressFill.style.animationPlayState = 'running';
      }
      startTimer(Math.max(remainingTime, 1200));
    }
  });

  const closeBtn = toast.querySelector('.toast-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      clearTimeout(dismissTimer);
      removeToast();
    });
  }

  return toast;
}

/* ==================================================
   BACK TO TOP
   ================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 450) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==================================================
   CARD INTERSECTION OBSERVERS (EXPERTISE & WORK)
   ================================================== */
function initCardIntersectionObserver() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const expertiseCards = document.querySelectorAll('#expertise .expertise-card');
  const projectCards = document.querySelectorAll('#work .project-card');

  if (isReducedMotion || !('IntersectionObserver' in window)) {
    expertiseCards.forEach((card) => card.classList.add('card-revealed', 'revealed'));
    projectCards.forEach((card) => card.classList.add('card-revealed', 'revealed'));
    return;
  }

  // 1. Observer for Expertise Cards (staggered cascade)
  const expertiseObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('card-revealed', 'revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.15
  });

  expertiseCards.forEach((card) => {
    expertiseObserver.observe(card);
  });

  // 2. Observer for Work Section Cards (graceful fade and slide)
  const workObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('card-revealed', 'revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12
  });

  projectCards.forEach((card) => {
    workObserver.observe(card);
  });
}

/* ==================================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ================================================== */
function initScrollReveal() {
  const isReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = document.querySelectorAll('.reveal-fade-up');

  if (!elements.length) return;

  // 1. If user prefers reduced motion or IntersectionObserver is unsupported, reveal immediately
  if (isReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => {
      el.classList.add('revealed');
      el.style.willChange = 'auto';
    });
    return;
  }

  // 2. Automatically compute dynamic staggered cascades for grid & section cards
  const gridSelectors = [
    '.services-hub-grid',
    '.why-grid',
    '.portfolio-modern-grid',
    '.process-cards-grid',
    '.testimonials-grid',
    '.contact-wrapper',
    '.hero-grid'
  ];

  gridSelectors.forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;

    // Direct items or cards within the container
    const items = container.querySelectorAll(
      ':scope > .reveal-fade-up, :scope > article.reveal-fade-up, :scope > div.reveal-fade-up'
    );

    items.forEach((item, index) => {
      // Respect explicit inline or data attributes
      if (!item.style.getPropertyValue('--reveal-delay') && !item.hasAttribute('data-delay')) {
        const staggerDelay = (index % 6) * 90; // 0ms, 90ms, 180ms, 270ms...
        item.style.setProperty('--reveal-delay', `${staggerDelay}ms`);
      }
    });
  });

  // Support explicit data-delay attribute (e.g. data-delay="150")
  elements.forEach((el) => {
    const customDelay = el.getAttribute('data-delay');
    if (customDelay) {
      el.style.setProperty('--reveal-delay', `${customDelay}ms`);
    }
  });

  // 3. High-performance IntersectionObserver with smooth anticipation margins
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;

        // Trigger dynamic viewport entrance
        target.classList.add('revealed');

        // Once transition ends, restore will-change to auto to free up memory
        const handleTransitionEnd = (e) => {
          if (e.target === target && (e.propertyName === 'transform' || e.propertyName === 'opacity')) {
            target.style.willChange = 'auto';
            target.classList.add('reveal-completed');
            target.removeEventListener('transitionend', handleTransitionEnd);
          }
        };
        target.addEventListener('transitionend', handleTransitionEnd);

        // Stop observing once animated
        obs.unobserve(target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.08
  });

  // 4. Observe all target elements
  elements.forEach((el) => {
    revealObserver.observe(el);
  });
}

/* ==================================================
   TESTIMONIALS CATEGORY FILTER
   ================================================== */
function initTestimonialsFilter() {
  const filterBtns = document.querySelectorAll('.t-filter-btn');
  const cards = document.querySelectorAll('.testimonial-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedFilter = btn.getAttribute('data-filter');

      // Update button active state & aria attributes
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter cards with smooth fade
      cards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = selectedFilter === 'all' || category === selectedFilter;

        if (shouldShow) {
          card.classList.remove('hidden');
          // Trigger subtle entrance animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ==================================================
   GLOBAL THEME TOGGLE (LIGHT / DARK MODE)
   ================================================== */
function initThemeToggle() {
  const THEME_STORAGE_KEY = 'radhika-theme';
  const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const root = document.documentElement;

  // Retrieve current active theme
  const getCurrentTheme = () => {
    return root.getAttribute('data-theme') || localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
  };

  // Update button ARIA attributes and title tooltips
  const updateToggleUI = (theme) => {
    const isDark = theme === 'dark';
    const nextThemeLabel = isDark ? 'Switch to Light mode' : 'Switch to Dark mode';
    toggleBtns.forEach((btn) => {
      btn.setAttribute('aria-label', nextThemeLabel);
      btn.setAttribute('title', nextThemeLabel);
      btn.setAttribute('aria-pressed', isDark ? 'false' : 'true');

      const labelSpan = btn.querySelector('.mobile-theme-label');
      if (labelSpan) {
        labelSpan.textContent = isDark ? 'Light Mode' : 'Dark Mode';
      }
    });
  };

  // Apply theme with DOM attribute, localStorage, and meta tags
  const applyTheme = (theme, notify = false) => {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      console.warn('[Theme] Failed writing to localStorage:', e);
    }
    updateToggleUI(theme);

    // Update mobile status bar theme-color
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.name = 'theme-color';
      document.head.appendChild(metaThemeColor);
    }
    metaThemeColor.content = theme === 'light' ? '#F7F8FA' : '#080808';

    // Optional user feedback toast
    if (notify && typeof showToast === 'function') {
      showToast({
        type: 'info',
        title: theme === 'light' ? 'Light Theme Active' : 'Dark Theme Active',
        message: `Switched display to ${theme === 'light' ? 'Light' : 'Dark'} mode. Preference saved.`,
        duration: 2500
      });
    }
  };

  // Ensure current UI state matches document theme
  const initialTheme = getCurrentTheme();
  updateToggleUI(initialTheme);

  // Attach click listener to all theme buttons
  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const current = getCurrentTheme();
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  });

  // System OS color scheme change listener (if user hasn't explicitly set preference)
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  }
}

