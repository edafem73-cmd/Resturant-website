/* =========================================================
   EMBER & OAK — MAIN JAVASCRIPT
   1. Preloader
   2. Sticky Navbar + Mobile Menu
   3. Smooth Scroll + Active Link Highlight
   4. Scroll Reveal Animations
   5. Counter Animation
   6. Menu Data + Filtering
   7. Gallery Lightbox
   8. Testimonial Slider
   9. FAQ Accordion
   10. Reservation Form (Web3Forms) Validation
   11. Newsletter Form
   12. Back To Top
   13. Footer Year
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ================= 1. PRELOADER ================= */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 400);
  });

  /* ================= 2. NAVBAR + MOBILE MENU ================= */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    toggleBackToTop();
    highlightActiveLink();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  /* ================= 3. SMOOTH SCROLL + ACTIVE LINK ================= */
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinkItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  /* ================= 4. SCROLL REVEAL ================= */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ================= 5. COUNTER ANIMATION ================= */
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    }
    requestAnimationFrame(update);
  }

  /* ================= 6. MENU DATA + FILTERING ================= */
  const menuItems = [
    {
      name: 'Beans cake and milked pap (akara and akamu)',
      desc: 'Crispy ,brown bean cake served with smooth, warm fermented corn porridge. A classic breakfast that is delicious, filling and the perfect way to start your day ',
      price: '100NGN',
      category: 'breakfast',
      img: 'f624b7a0da1e216e072ee0e60d09d186.jpg'
    },
    {
      name: 'Bean pudding (moi moi)',
      desc: 'A delicious steamed bean pudding made from blending beans, pepper, onions, and,spices. soft, nutritious, protein-rich, and perfect as meal or side dish  .',
      price: '500NGN',
      category: 'breakfast',
      img: '4bd33774b2aad15f683299eca5d3f164.jpg'
    },
    {
      name: 'Heirloom Tomato Salad',
      desc: 'Burrata, basil oil, aged balsamic and pistachio crumble.',
      price: '5000NGN',
      category: 'lunch',
      img: 'c759424a2ab63d39cc1e1bb83a04db6b.jpg'
    },
    {
      name: 'Seared Tuna Bowl',
      desc: 'Sesame crusted tuna, avocado, edamame and citrus glaze.',
      price: '10,000NGN',
      category: 'lunch',
      img: '49512d37fe6eb416a7366e5c54060967.jpg'
    },
    {
      name: 'Spaghetti and meatballs',
      desc: 'Tender spaghetti served with juicy, well-seasoned meatballs in a rich, flavoured tomato sauce. A hearty and satisfying meal.',
      price: '5000NGN',
      category: 'dinner',
      img: 'Spagetti and meatballs.jpg'
    },
    {
      name: 'egusi and pounded yam',
      desc: 'Smooth pounded yam served with rich, hearty egusi soup.',
      price: '5000NGN',
      category: 'dinner',
      img: 'egusi and pounded yam.jpg'
    },
    {
      name: 'Yam and egg sauce',
      desc: 'Freeshly boiled yam served with rich, flavoured egg sauce. A simple, hearty, and satisfying meal.',
      price: '2000NGN',
      category: 'dinner',
      img: '5f60e43e76d3a2406f81429f748ac680.jpg'
    },
    {
      name: 'Kunu (Traditional millet milk)',
      desc: 'A refreshing drink made from millet, ginger, and natural spices.',
      price: '200NGN',
      category: 'drinks',
      img: '9c6a098d61d7d7c2cbc9ea797fc440dc.jpg'
    },
    {
      name: 'Zobo (Hibiscus drink)',
      desc: 'A refreshing beverage made from dried hibiscus flowers, infused with fruits and spices.',
      price: '250NGN',
      category: 'drinks',
      img: '38a8fa2f73904f6e015eb65bea8405c6.jpg'
    },
    {
      name: 'Puff Puff',
      desc: 'Soft, fluffy, golden-brown fried dough balls with a lighty sweet taste.',
      price: '200NGN',
      category: 'desserts',
      img: 'puff puff.jpg'
    },
    {
      name: 'Chin chin',
      desc: `Crunchy, bite-sized fried pastery that's lightly sweet and perfect for snacking.`,
      price: '500NGN',
      category: 'desserts',
      img: 'chinchin.jpg'
    },
    {
      name: 'Plantain chips',
      desc: 'A creamy frozen dessert available in a variety of flavors .',
      price: '300NGN',
      category: 'desserts',
      img: 'plantain chips.jpg'
    },
    {
      name: 'Fruit salad',
      desc: 'A refreshing mix of seasonal fresh fruits .',
      price: '1000NGN',
      category: 'desserts',
      img: 'Fruit salad.jpg'
    }
  ];

  const menuGrid = document.getElementById('menuGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderMenu(filter = 'all') {
    const filtered = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);
    menuGrid.innerHTML = '';

    if (filtered.length === 0) {
      menuGrid.innerHTML = '<p class="menu-empty">No dishes found in this category.</p>';
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.innerHTML = `
        <div class="menu-card-img">
          <img src="${item.img}" alt="${item.name}">
          <span class="menu-category-tag">${item.category}</span>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h3>${item.name}</h3>
            <span class="menu-price">${item.price}</span>
          </div>
          <p>${item.desc}</p>
        </div>
      `;
      menuGrid.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.getAttribute('data-filter'));
    });
  });

  renderMenu();

  /* ================= 7. GALLERY LIGHTBOX ================= */
  const galleryItems = document.querySelectorAll('.gallery-item img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentImgIndex = 0;
  const galleryImages = Array.from(galleryItems).map(img => img.src);

  galleryItems.forEach((img, index) => {
    img.parentElement.addEventListener('click', () => openLightbox(index));
  });

  function openLightbox(index) {
    currentImgIndex = index;
    lightboxImg.src = galleryImages[currentImgIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showImage(step) {
    currentImgIndex = (currentImgIndex + step + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImgIndex];
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => showImage(-1));
  lightboxNext.addEventListener('click', () => showImage(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(-1);
    if (e.key === 'ArrowRight') showImage(1);
  });

  /* ================= 8. TESTIMONIAL SLIDER ================= */
  const track = document.getElementById('testimonialTrack');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  let slideIndex = 0;
  let autoSlideTimer;

  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
  const dots = document.querySelectorAll('.testimonial-dots span');

  function goToSlide(index) {
    slideIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
    dots.forEach(d => d.classList.remove('active'));
    dots[slideIndex].classList.add('active');
    resetAutoSlide();
  }

  prevBtn.addEventListener('click', () => goToSlide(slideIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(slideIndex + 1));

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => goToSlide(slideIndex + 1), 6000);
  }
  resetAutoSlide();

  /* ================= 9. FAQ ACCORDION ================= */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  /* ================= 10. RESERVATION FORM ================= */
  const form = document.getElementById('reservationForm');
  const submitBtn = document.getElementById('reservationSubmit');
  const feedback = document.getElementById('formFeedback');

  const validators = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    phone: (v) => /^[+\d][\d\s()-]{6,}$/.test(v),
    guests: (v) => v !== '',
    date: (v) => v !== '',
    time: (v) => v !== ''
  };

  const errorMessages = {
    name: 'Please enter your full name.',
    email: 'Please enter a valid email address.',
    phone: 'Please enter a valid phone number.',
    guests: 'Please select the number of guests.',
    date: 'Please select a reservation date.',
    time: 'Please select a reservation time.'
  };

  function validateField(field) {
    const value = field.value;
    const isValid = validators[field.name] ? validators[field.name](value) : true;
    const errorEl = document.getElementById(`err-${field.name}`);
    if (!isValid) {
      field.classList.add('invalid');
      if (errorEl) errorEl.textContent = errorMessages[field.name] || 'Invalid value.';
    } else {
      field.classList.remove('invalid');
      if (errorEl) errorEl.textContent = '';
    }
    return isValid;
  }

  ['name', 'email', 'phone', 'guests', 'date', 'time'].forEach(name => {
    const field = form.querySelector(`[name="${name}"]`);
    if (field) {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('invalid')) validateField(field);
      });
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    let isFormValid = true;
    ['name', 'email', 'phone', 'guests', 'date', 'time'].forEach(name => {
      const field = form.querySelector(`[name="${name}"]`);
      if (field && !validateField(field)) isFormValid = false;
    });

    if (!isFormValid) {
      feedback.className = 'form-feedback error';
      feedback.textContent = 'Please correct the highlighted fields before submitting.';
      return;
    }

    submitBtn.classList.add('loading');

    try {
      const formData = new FormData(form);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: json
      });

      const result = await response.json();

      if (response.status === 200 && result.success) {
        feedback.className = 'form-feedback success';
        feedback.textContent = 'Your reservation request has been received! We will confirm shortly via email.';
        form.reset();
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (error) {
      feedback.className = 'form-feedback error';
      feedback.textContent = 'Something went wrong while submitting your reservation. Please try again or call us directly.';
    } finally {
      submitBtn.classList.remove('loading');
    }
  });

  /* ================= 11. NEWSLETTER FORM ================= */
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    if (emailInput.value.trim() !== '') {
      emailInput.value = '';
      emailInput.placeholder = 'Thank you for subscribing!';
    }
  });

  /* ================= 12. BACK TO TOP ================= */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    backToTop.classList.toggle('show', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ================= 13. FOOTER YEAR ================= */
  document.getElementById('year').textContent = new Date().getFullYear();

});
