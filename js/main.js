/* ==========================================================
   Portfolio site - small helpers
   1. Mobile menu toggle
   2. Highlights the current section in the nav while scrolling
   3. Websites carousel
   4. Keeps the footer year current
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* 1. Mobile menu */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    // Close the menu after tapping a link
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Menu';
      });
    });
  }

  /* 2. Highlight the section you're reading */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', isCurrent);
          if (isCurrent) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  /* 3. Websites carousel: side arrows, dots, rotates by itself until a button is used */
  const carousel = document.querySelector('.carousel');
  if (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(track.querySelectorAll('.slide'));
    const dotsWrap = document.querySelector('.carousel-dots');
    const count = document.querySelector('.carousel-count');
    const pad = (n) => String(n).padStart(2, '0');
    let current = 0;   // current page (each page shows 1 or 2 cards depending on screen width)
    let perView = 1;
    let dots = [];
    let atClone = false;   // true while showing the copies at the end, just before snapping back to the start

    // Copies of the cards go after the last one, so the carousel can keep sliding
    // forward into "the start" and then quietly jump back to the real start
    const clones = slides.map((slide) => {
      const copy = slide.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('a').forEach((a) => { a.tabIndex = -1; });
      track.appendChild(copy);
      return copy;
    });
    const allSlides = slides.concat(clones);

    const pageCount = () => Math.ceil(slides.length / perView);

    // Count how many cards fit side by side, and make one dot per page
    function layout() {
      perView = Math.max(1, Math.round(track.clientWidth / slides[0].offsetWidth));
      dotsWrap.innerHTML = '';
      dots = Array.from({ length: pageCount() }, (_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Show page ' + (i + 1));
        dot.addEventListener('click', () => { stop(); goTo(i); });
        dotsWrap.appendChild(dot);
        return dot;
      });
      snapBack();
      current = Math.min(current, pageCount() - 1);
      moveTo(current * perView, false);
      goTo(current);
    }

    // Move the track so card number `index` is at the left edge
    function moveTo(index, animate) {
      track.style.transition = animate ? '' : 'none';
      track.style.transform = 'translateX(-' + allSlides[index].offsetLeft + 'px)';
      if (!animate) void track.offsetWidth;   // apply the jump before turning the animation back on
    }

    function snapBack() {
      if (!atClone) return;
      atClone = false;
      moveTo(0, false);
    }

    function goTo(page) {
      snapBack();
      const pages = pageCount();
      if (page >= pages) {
        // Past the last page: slide forward onto the copies, then snap to the real start
        current = 0;
        atClone = true;
        moveTo(pages * perView, true);
        if (getComputedStyle(track).transitionDuration === '0s') snapBack();
      } else if (page < 0) {
        // Before the first page: jump to the copies, then slide back to the last page
        current = pages - 1;
        moveTo(pages * perView, false);
        moveTo(current * perView, true);
      } else {
        current = page;
        moveTo(current * perView, true);
      }
      const first = current * perView;
      slides.forEach((slide, i) => {
        const visible = i >= first && i < first + perView;
        slide.setAttribute('aria-hidden', String(!visible));
        slide.querySelectorAll('a').forEach((a) => { a.tabIndex = visible ? 0 : -1; });
      });
      dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
      count.textContent = pad(current + 1) + ' / ' + pad(pageCount());
    }

    // Advances every 2 seconds; once someone clicks an arrow or dot, it stays where they put it
    const timer = setInterval(() => goTo(current + 1), 2000);
    function stop() { clearInterval(timer); }

    carousel.querySelector('.prev').addEventListener('click', () => { stop(); goTo(current - 1); });
    carousel.querySelector('.next').addEventListener('click', () => { stop(); goTo(current + 1); });

    track.addEventListener('transitionend', (event) => {
      if (event.target === track) snapBack();
    });

    // If a screenshot can't load, fall back to the placeholder image
    track.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', () => { img.src = 'public/images/placeholder.svg'; }, { once: true });
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 150);
    });

    layout();
  }

  /* 4. Footer year */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
