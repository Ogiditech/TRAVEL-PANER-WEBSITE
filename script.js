// ===== Aureum Voyages — Interactions =====
document.addEventListener('DOMContentLoaded', () => {

  /* Preloader */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => preloader.classList.add('hidden'));
  setTimeout(() => preloader.classList.add('hidden'), 1200);

  /* Footer year */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Sticky header */
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });

  /* Mobile nav */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('open')));

  /* Back to top */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Animated hero stats */
  const stats = document.querySelectorAll('.stat-num');
  const animateStats = () => {
    stats.forEach(stat => {
      const target = +stat.dataset.target;
      let current = 0;
      const step = Math.max(1, target / 60);
      const tick = () => {
        current += step;
        if (current >= target) { stat.textContent = target; return; }
        stat.textContent = Math.floor(current);
        requestAnimationFrame(tick);
      };
      tick();
    });
  };
  const statsObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateStats(); obs.disconnect(); }
    });
  }, { threshold: 0.4 });
  statsObserver.observe(document.querySelector('.hero-stats'));

  /* ===== Destinations data + render ===== */
  const destinations = [
    { name: 'Amanoi Private Island Retreat', tag: 'Vietnam', cat: 'island', img: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=900&auto=format&fit=crop' },
    { name: 'Chalet des Cimes', tag: 'Courchevel, French Alps', cat: 'alpine', img: 'https://images.unsplash.com/photo-1548134699-4f2612c2b452?q=80&w=900&auto=format&fit=crop' },
    { name: 'Palazzo Reale Suite', tag: 'Venice, Italy', cat: 'city', img: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=900&auto=format&fit=crop' },
    { name: 'Kalahari Private Concession', tag: 'Botswana', cat: 'safari', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=900&auto=format&fit=crop' },
    { name: 'Necker-Style Private Isle', tag: 'British Virgin Islands', cat: 'island', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop' },
    { name: 'Zermatt Peak Residence', tag: 'Swiss Alps', cat: 'alpine', img: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?q=80&w=900&auto=format&fit=crop' },
    { name: 'Imperial Tokyo Penthouse', tag: 'Tokyo, Japan', cat: 'city', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=900&auto=format&fit=crop' },
    { name: 'Serengeti Migration Camp', tag: 'Tanzania', cat: 'safari', img: 'https://images.unsplash.com/photo-1516569422940-953799fca62c?q=80&w=900&auto=format&fit=crop' },
  ];

  const destGrid = document.getElementById('destGrid');
  const renderDestinations = () => {
    destGrid.innerHTML = destinations.map(d => `
      <div class="dest-card" data-cat="${d.cat}">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
        <div class="dest-info">
          <span class="tag">${d.tag}</span>
          <h3>${d.name}</h3>
        </div>
      </div>
    `).join('');
  };
  renderDestinations();

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.dest-card').forEach(card => {
        card.classList.toggle('hide', filter !== 'all' && card.dataset.cat !== filter);
      });
    });
  });

  /* ===== Itinerary Planner ===== */
  const form = document.getElementById('plannerForm');
  const nightsInput = document.getElementById('pNights');
  const nightsOut = document.getElementById('pNightsOut');
  const budgetInput = document.getElementById('pBudget');
  const budgetOut = document.getElementById('pBudgetOut');
  const chips = document.querySelectorAll('.chip');
  const selectedChips = new Set();

  const formatUSD = (n) => '$' + Number(n).toLocaleString('en-US');

  nightsInput.addEventListener('input', () => {
    nightsOut.textContent = `${nightsInput.value} nights`;
    updateSummary();
  });
  budgetInput.addEventListener('input', () => {
    budgetOut.textContent = formatUSD(budgetInput.value);
    updateSummary();
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
      const key = chip.dataset.chip;
      selectedChips.has(key) ? selectedChips.delete(key) : selectedChips.add(key);
      updateSummary();
    });
  });

  const destSelect = document.getElementById('pDestination');
  ['pName', 'pTravelers', 'pStart'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateSummary);
  });
  destSelect.addEventListener('change', updateSummary);

  function tierFromBudget(budget) {
    if (budget >= 1000000) return 'Sovereign';
    if (budget >= 500000) return 'Platinum';
    if (budget >= 150000) return 'Signature';
    return 'Curated';
  }

  function updateSummary() {
    document.getElementById('sumName').textContent = document.getElementById('pName').value || '—';
    const destText = destSelect.options[destSelect.selectedIndex]?.text;
    document.getElementById('sumDest').textContent = destSelect.value ? destText : '—';
    document.getElementById('sumTravelers').textContent = document.getElementById('pTravelers').value || '—';
    document.getElementById('sumStart').textContent = document.getElementById('pStart').value || '—';
    document.getElementById('sumNights').textContent = `${nightsInput.value} nights`;
    document.getElementById('sumFocus').textContent = selectedChips.size
      ? [...selectedChips].join(', ')
      : '—';
    const budgetVal = +budgetInput.value;
    document.getElementById('sumBudget').textContent = formatUSD(budgetVal);
    document.getElementById('tierName').textContent = tierFromBudget(budgetVal);
  }
  updateSummary();

  /* Validation helper */
  function setFieldError(input, message) {
    const group = input.closest('.form-group');
    const msg = group.querySelector('.error-msg');
    if (message) {
      group.classList.add('error');
      msg.textContent = message;
    } else {
      group.classList.remove('error');
      msg.textContent = '';
    }
  }

  function validatePlanner() {
    let valid = true;
    const name = document.getElementById('pName');
    const email = document.getElementById('pEmail');
    const dest = document.getElementById('pDestination');
    const travelers = document.getElementById('pTravelers');
    const start = document.getElementById('pStart');

    if (!name.value.trim()) { setFieldError(name, 'Please enter your full name.'); valid = false; }
    else setFieldError(name, '');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) { setFieldError(email, 'Please enter a valid email address.'); valid = false; }
    else setFieldError(email, '');

    if (!dest.value) { setFieldError(dest, 'Please select a region.'); valid = false; }
    else setFieldError(dest, '');

    const tCount = +travelers.value;
    if (!tCount || tCount < 1 || tCount > 40) { setFieldError(travelers, 'Enter between 1 and 40 travelers.'); valid = false; }
    else setFieldError(travelers, '');

    if (!start.value) { setFieldError(start, 'Please choose a departure date.'); valid = false; }
    else if (new Date(start.value) < new Date(new Date().toDateString())) { setFieldError(start, 'Date cannot be in the past.'); valid = false; }
    else setFieldError(start, '');

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validatePlanner()) return;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting…';
    submitBtn.disabled = true;
    setTimeout(() => {
      submitBtn.textContent = 'Request Received ✓';
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        form.reset();
        selectedChips.clear();
        chips.forEach(c => c.classList.remove('selected'));
        nightsOut.textContent = '7 nights';
        budgetOut.textContent = '$250,000';
        updateSummary();
      }, 2200);
    }, 1200);
  });

  /* ===== Testimonials slider ===== */
  const track = document.getElementById('testimonialTrack');
  const testimonials = track.querySelectorAll('.testimonial');
  const dotsWrap = document.getElementById('sliderDots');
  let current = 0;

  testimonials.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('.dot');

  function goToSlide(index) {
    testimonials[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = index;
    testimonials[current].classList.add('active');
    dots[current].classList.add('active');
  }

  setInterval(() => {
    const next = (current + 1) % testimonials.length;
    goToSlide(next);
  }, 5500);

  /* ===== Contact form ===== */
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName');
    const email = document.getElementById('cEmail');
    const phone = document.getElementById('cPhone');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s().-]{7,20}$/;

    if (!name.value.trim() || !emailPattern.test(email.value.trim()) || !phonePattern.test(phone.value.trim())) {
      contactStatus.textContent = 'Please check your details and try again.';
      contactStatus.style.color = '#d15a5a';
      return;
    }
    contactStatus.style.color = 'var(--gold)';
    contactStatus.textContent = 'Thank you. A travel designer will contact you within 24 hours.';
    contactForm.reset();
  });

  /* Set default date input to tomorrow */
  const startInput = document.getElementById('pStart');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  startInput.min = tomorrow.toISOString().split('T')[0];

});
