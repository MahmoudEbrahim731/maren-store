/**
 * interactions.js — Interactive FAQ accordion, Testimonials carousel, and Boutique switcher.
 */
(function (global) {
  'use strict';

  function initHeroScroll() {
    var scrollBtn = document.querySelector('.hero-scroll-btn');
    var hero = document.querySelector('.hero-section');
    if (!scrollBtn || !hero) return;

    scrollBtn.addEventListener('click', function (event) {
      event.preventDefault();
      var nextSection = hero.nextElementSibling;
      if (!nextSection) return;

      var targetY = 0;
      var box = nextSection.getBoundingClientRect();
      if (box.height > 10 && box.top > 100) {
        targetY = box.top + global.pageYOffset;
      } else {
        // Desktop Figma canvas positions child elements absolutely inside #about
        var minTop = Infinity;
        Array.prototype.forEach.call(nextSection.children, function (child) {
          var rect = child.getBoundingClientRect();
          if (rect.height > 0 && rect.top + global.pageYOffset < minTop) {
            minTop = rect.top + global.pageYOffset;
          }
        });
        targetY = isFinite(minTop) ? Math.max(0, minTop - 32) : hero.offsetHeight;
      }

      var reduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
      global.scrollTo({
        top: targetY,
        behavior: reduced ? 'auto' : 'smooth'
      });
    });
  }

  function initFaqAccordion() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
    if (!items.length) return;

    items.forEach(function (item) {
      var trigger = item.querySelector('.faq-item__trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var wasOpen = item.classList.contains('is-open');

        items.forEach(function (other) {
          other.classList.remove('is-open');
          var otherBtn = other.querySelector('.faq-item__trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function renderTestimonialCard(cardEl, review) {
    if (!cardEl || !review) return;
    var avatar = cardEl.querySelector('.testimonial-card__avatar');
    var name = cardEl.querySelector('.testimonial-card__name');
    var role = cardEl.querySelector('.testimonial-card__role');
    var count = cardEl.querySelector('.testimonial-card__count');
    var date = cardEl.querySelector('.testimonial-card__date');
    var quote = cardEl.querySelector('.testimonial-card__quote');

    if (avatar) {
      avatar.src = review.avatar;
      avatar.alt = review.name + ' portrait';
    }
    if (name) name.textContent = review.name;
    if (role) role.textContent = review.role;
    if (count) count.textContent = review.count;
    if (date) date.textContent = review.date;
    if (quote) quote.textContent = review.quote;
  }

  var UI_REVIEWS = [
    {
      name: 'Stephen',
      role: 'Verified Buyer',
      count: '27 reviews',
      date: '6 months ago',
      avatar: 'assets/images/avatar-1.jpg',
      quote: 'The 450gsm plain hoodie weight is unreal, the stitching held cleanly after ten washes, and the boxy cut sits just right.'
    },
    {
      name: 'Robert',
      role: 'Style Member',
      count: '27 reviews',
      date: '6 months ago',
      avatar: 'assets/images/avatar-2.jpg',
      quote: 'Ordered the sportswear training kit and structured jacket—breathable on morning runs and sharp enough for evening dinners.'
    },
    {
      name: 'Tariq',
      role: 'Verified Buyer',
      count: '19 reviews',
      date: '3 months ago',
      avatar: 'assets/images/avatar-3.jpg',
      quote: 'Love being able to pick between clean plain staples and bold graphic prints in the same fit across jeans, tees, caps, and sweatpants.'
    },
    {
      name: 'Daniel',
      role: 'Atelier Client',
      count: '34 reviews',
      date: '1 month ago',
      avatar: 'assets/images/avatar-4.jpg',
      quote: 'Complimentary trouser hemming turned my washed straight jeans and fleece joggers into my daily uniform within forty-eight hours.'
    }
  ];

  var UI_BOUTIQUES = [
    {
      city: 'Alexandria',
      mainImage: 'assets/images/boutique-main.jpg',
      leftImage: 'assets/images/boutique-side-2.jpg',
      rightImage: 'assets/images/boutique-side-1.jpg',
      indicatorOffset: 304
    },
    {
      city: 'Smouha',
      mainImage: 'assets/images/boutique-side-1.jpg',
      leftImage: 'assets/images/boutique-main.jpg',
      rightImage: 'assets/images/boutique-side-2.jpg',
      indicatorOffset: 560
    },
    {
      city: 'San Stefano',
      mainImage: 'assets/images/boutique-side-2.jpg',
      leftImage: 'assets/images/boutique-side-1.jpg',
      rightImage: 'assets/images/boutique-main.jpg',
      indicatorOffset: 816
    }
  ];

  async function initCollectionsShowcase() {
    var container = document.getElementById('collections');
    if (!container || !global.MarenApi) return;

    var cards = Array.prototype.slice.call(container.querySelectorAll('.collection-card'));
    if (!cards.length) return;

    try {
      var products = await global.MarenApi.getProducts({ featured: true });
      if (!products.length) {
        products = await global.MarenApi.getProducts({});
      }
      if (!products.length) return;

      cards.forEach(function (card) {
        var labelEl = card.querySelector('.collection-card__label');
        var imgEl = card.querySelector('.collection-card__img');
        var category = labelEl ? labelEl.textContent.trim() : '';
        if (!category || !imgEl) return;

        var match = products.find(function (p) { return p.category === category; });
        if (match) {
          var liveImg = (Array.isArray(match.images) && match.images[0]) || (match.colors && match.colors[0] && match.colors[0].image);
          if (liveImg) {
            imgEl.src = liveImg;
            imgEl.alt = match.name + ' (' + match.category + ')';
          }
          card.href = 'shop.html?category=' + encodeURIComponent(match.category);
          card.setAttribute('data-api-hydrated', 'true');
        }
      });
    } catch (err) {
      /* Preserve static Figma fallback images if API is offline */
    }
  }

  function initTestimonialCarousel() {
    var data = UI_REVIEWS;
    var cards = document.querySelectorAll('.testimonial-card');
    var prevBtn = document.getElementById('testimonials-prev');
    var nextBtn = document.getElementById('testimonials-next');
    var dots = Array.prototype.slice.call(document.querySelectorAll('.carousel-dot'));

    if (!data || data.length < 2 || cards.length < 2) return;

    // Default Figma view shows index 0 (Stephen & Robert) with 3rd dot active
    var currentSlide = 2;

    function updateSlide(dotIndex) {
      currentSlide = (dotIndex + dots.length) % dots.length;
      // Slide 2 maps to [0, 1] (Stephen & Robert) so default matches Figma exact cards
      var startIdx = currentSlide === 2 ? 0 : (currentSlide * 2) % data.length;
      renderTestimonialCard(cards[0], data[startIdx % data.length]);
      renderTestimonialCard(cards[1], data[(startIdx + 1) % data.length]);

      dots.forEach(function (dot, idx) {
        var active = idx === currentSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        updateSlide(currentSlide - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        updateSlide(currentSlide + 1);
      });
    }
    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        updateSlide(idx);
      });
    });
  }

  function initBoutiqueShowcase() {
    var boutiques = UI_BOUTIQUES;
    var trigger = document.getElementById('boutique-cycle-btn');
    var titleEl = document.getElementById('boutique-city-title');
    var mainImg = document.getElementById('boutique-img-main');
    var leftImg = document.getElementById('boutique-img-left');
    var rightImg = document.getElementById('boutique-img-right');
    var barEl = document.getElementById('boutique-active-bar');

    if (!boutiques || !boutiques.length || !trigger) return;
    var index = 0;

    trigger.addEventListener('click', function () {
      index = (index + 1) % boutiques.length;
      var item = boutiques[index];
      if (titleEl) titleEl.textContent = item.city;
      if (mainImg) {
        mainImg.src = item.mainImage;
        mainImg.alt = 'MAREN ' + item.city + ' Flagship Boutique';
      }
      if (leftImg) leftImg.src = item.leftImage;
      if (rightImg) rightImg.src = item.rightImage;
      if (barEl) barEl.style.left = item.indicatorOffset + 'px';
    });
  }

  global.MarenInteractions = {
    initHeroScroll: initHeroScroll,
    initCollectionsShowcase: initCollectionsShowcase,
    initFaqAccordion: initFaqAccordion,
    initTestimonialCarousel: initTestimonialCarousel,
    initBoutiqueShowcase: initBoutiqueShowcase
  };
})(window);
