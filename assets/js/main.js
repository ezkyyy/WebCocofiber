/**
 * ============================================================================
 * [NAMA PERUSAHAAN COCOFIBER] - Interactive B2B Website Logic
 * ============================================================================
 */

(function () {
  'use strict';

  const DATA = window.COCOFIBER_DATA;
  if (!DATA) return;

  const state = {
    activeCategory: 'all',
    calcMode: 'container', // 'container' | 'weight'
    selectedGradeId: DATA.products[1]?.id || DATA.products[0].id
  };

  /* --------------------------------------------------------------------------
     Utility Helpers
     -------------------------------------------------------------------------- */
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatNumber(num, decimals = 1) {
    return Number(num).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function formatInt(num) {
    return Math.round(num).toLocaleString('en-US');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------------------------
     1. Header Scroll State, Scroll-Spy & Mobile Menu
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = qs('#site-header');
    const mobileBtn = qs('#mobile-menu-btn');
    const mobileMenu = qs('#mobile-menu');
    const iconOpen = qs('#menu-icon-open');
    const iconClose = qs('#menu-icon-close');
    const navLinks = qsa('.nav-link');
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('data-section');
        return id ? qs(`#${id}`) : null;
      })
      .filter(Boolean);

    function toggleMobileMenu(forceClose = false) {
      const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
      const shouldOpen = forceClose ? false : !isCurrentlyOpen;
      mobileMenu.classList.toggle('hidden', !shouldOpen);
      iconOpen.classList.toggle('hidden', shouldOpen);
      iconClose.classList.toggle('hidden', !shouldOpen);
      mobileBtn.setAttribute('aria-expanded', String(shouldOpen));
    }

    mobileBtn?.addEventListener('click', () => toggleMobileMenu());
    qsa('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });

    function updateHeaderOnScroll() {
      if (window.scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      // Scroll-spy calculation
      const scrollPos = window.scrollY + 130;
      let currentId = sections[0]?.id || 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      }

      navLinks.forEach((link) => {
        const isActive = link.getAttribute('data-section') === currentId;
        link.classList.toggle('active', isActive);
      });
    }

    window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
    updateHeaderOnScroll();
  }

  /* --------------------------------------------------------------------------
     2. Scroll Reveal Animation
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const items = qsa('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     3. Product Catalog Filtering, Rendering & Detail Modal
     -------------------------------------------------------------------------- */
  function renderFilterButtons() {
    const container = qs('#catalog-filters');
    if (!container) return;

    container.innerHTML = DATA.categories
      .map((cat) => {
        const isActive = cat.id === state.activeCategory;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            data-category="${escapeHtml(cat.id)}"
            class="filter-btn px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border ${
              isActive
                ? 'active border-espresso-900 bg-espresso-900 text-ivory-50'
                : 'border-ivory-200 bg-ivory-50 text-espresso-900 hover:border-gold-500'
            }"
          >
            ${escapeHtml(cat.label)}
          </button>
        `;
      })
      .join('');

    qsa('.filter-btn', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-category');
        renderFilterButtons();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = qs('#product-grid');
    const countEl = qs('#catalog-count');
    if (!grid) return;

    const filtered =
      state.activeCategory === 'all'
        ? DATA.products
        : DATA.products.filter((p) => p.category === state.activeCategory);

    if (countEl) countEl.textContent = String(filtered.length);

    grid.innerHTML = filtered
      .map(
        (product) => `
      <article
        class="product-card bg-ivory-50 rounded-2xl border border-ivory-200 overflow-hidden flex flex-col justify-between cursor-pointer"
        data-product-id="${escapeHtml(product.id)}"
      >
        <div>
          <!-- Image Header -->
          <div class="relative h-52 overflow-hidden bg-espresso-900">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.imageAlt)}"
              loading="lazy"
              class="product-card-img w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-transparent"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-espresso-950/85 text-gold-400 text-[11px] font-semibold border border-gold-500/40 backdrop-blur-sm">
                ${escapeHtml(product.categoryLabel)}
              </span>
              <span class="px-2.5 py-1 rounded-md bg-gold-500 text-espresso-950 text-[11px] font-bold shadow">
                ${escapeHtml(product.badge)}
              </span>
            </div>
            <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-ivory-100">
              <span class="font-medium">Origin: ${escapeHtml(product.specs.origin.split('(')[0].trim())}</span>
              <span class="text-gold-400 font-semibold">HS ${escapeHtml(product.specs.hsCode)}</span>
            </div>
          </div>

          <!-- Content & Specs -->
          <div class="p-5 sm:p-6 space-y-4">
            <div>
              <h3 class="font-display text-xl font-bold text-espresso-950 leading-snug">
                ${escapeHtml(product.name)}
              </h3>
              <p class="text-xs sm:text-sm text-cocoa-700 mt-1.5 line-clamp-2 leading-relaxed">
                ${escapeHtml(product.summary)}
              </p>
            </div>

            <!-- Technical Spec Table -->
            <dl class="bg-white rounded-xl border border-ivory-200 p-3.5 space-y-2 text-xs">
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">Grade / Type</dt>
                <dd class="font-semibold text-espresso-950 text-right">${escapeHtml(product.specs.gradeType)}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">Moisture Content</dt>
                <dd class="font-semibold text-espresso-950 text-right">${escapeHtml(product.specs.moistureContent)}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">Impurity / Dust</dt>
                <dd class="font-semibold text-espresso-950 text-right">${escapeHtml(product.specs.impurityDust)}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">Length / Bale Weight</dt>
                <dd class="font-semibold text-espresso-950 text-right">${escapeHtml(product.specs.fiberLength)} &bull; ${escapeHtml(product.specs.baleWeight.split('/')[0].trim())}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">MOQ</dt>
                <dd class="font-semibold text-gold-700 text-right">${escapeHtml(product.specs.moq)}</dd>
              </div>
              <div class="flex justify-between gap-3">
                <dt class="text-cocoa-700 shrink-0">Processing</dt>
                <dd class="font-medium text-espresso-950 text-right">${escapeHtml(product.specs.processing)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <!-- Card Actions -->
        <div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            class="btn-view-detail px-3.5 py-2.5 rounded-xl border border-espresso-900/25 bg-white text-espresso-950 text-xs font-bold hover:border-gold-500 hover:bg-ivory-100 transition-colors"
            data-product-id="${escapeHtml(product.id)}"
          >
            Lihat Detail
          </button>
          <button
            type="button"
            class="btn-inquire-grade px-3.5 py-2.5 rounded-xl bg-espresso-900 text-gold-400 text-xs font-bold hover:bg-gold-500 hover:text-espresso-950 transition-colors"
            data-product-id="${escapeHtml(product.id)}"
          >
            Inquire This Grade
          </button>
        </div>
      </article>
    `
      )
      .join('');

    // Wire events on cards & buttons
    qsa('.product-card', grid).forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-inquire-grade')) return;
        const pid = card.getAttribute('data-product-id');
        openProductModal(pid);
      });
    });

    qsa('.btn-inquire-grade', grid).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.getAttribute('data-product-id');
        prefillRfqWithProduct(pid);
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. Product Specification Detail Modal
     -------------------------------------------------------------------------- */
  function openProductModal(productId) {
    const product = DATA.products.find((p) => p.id === productId);
    const modal = qs('#product-modal');
    const modalBody = qs('#modal-body');
    if (!product || !modal || !modalBody) return;

    modalBody.innerHTML = `
      <div class="grid md:grid-cols-12 gap-6 items-start">
        <div class="md:col-span-5 space-y-4">
          <div class="rounded-xl overflow-hidden border border-ivory-200 shadow-sm">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.imageAlt)}"
              class="w-full h-56 object-cover"
            />
          </div>
          <div class="rounded-xl bg-espresso-950 text-white p-4 space-y-2 text-xs">
            <span class="text-gold-400 font-bold uppercase tracking-wider block">Container Loadability</span>
            <div class="flex justify-between border-b border-white/10 pb-1.5">
              <span class="text-ivory-200/80">20ft Standard Container</span>
              <strong class="text-white">~${product.containerLoad['20ft'].mt} MT (${product.containerLoad['20ft'].bales} units)</strong>
            </div>
            <div class="flex justify-between">
              <span class="text-ivory-200/80">40ft High Cube (HC)</span>
              <strong class="text-gold-400">~${product.containerLoad['40hc'].mt} MT (${product.containerLoad['40hc'].bales} units)</strong>
            </div>
          </div>
        </div>

        <div class="md:col-span-7 space-y-4">
          <div>
            <span class="inline-block px-3 py-1 rounded-full bg-ivory-100 text-gold-700 text-xs font-bold mb-2">
              ${escapeHtml(product.categoryLabel)} &bull; ${escapeHtml(product.badge)}
            </span>
            <h3 id="modal-product-title" class="font-display text-2xl font-bold text-espresso-950">
              ${escapeHtml(product.name)}
            </h3>
            <p class="text-sm text-cocoa-700 mt-2 leading-relaxed">
              ${escapeHtml(product.summary)}
            </p>
          </div>

          <div class="rounded-xl bg-ivory-50 border border-ivory-200 p-4 space-y-2 text-xs">
            <h4 class="font-bold uppercase tracking-wider text-espresso-900 mb-2">Technical Specification Sheet</h4>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Grade / Type</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.gradeType)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Moisture Content</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.moistureContent)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Impurity / Dust</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.impurityDust)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Fiber Length</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.fiberLength)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Bale / Unit Weight</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.baleWeight)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">MOQ</span>
              <span class="col-span-2 font-semibold text-gold-700">${escapeHtml(product.specs.moq)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Processing</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.processing)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2">
              <span class="text-cocoa-700">Origin &amp; HS Code</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.origin)} &bull; ${escapeHtml(product.specs.hsCode)}</span>
            </div>
          </div>

          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-espresso-900 mb-2">Primary Industrial Applications</h4>
            <div class="flex flex-wrap gap-2">
              ${product.applications
                .map(
                  (app) =>
                    `<span class="px-3 py-1 rounded-lg bg-white border border-ivory-200 text-xs font-medium text-cocoa-700">${escapeHtml(app)}</span>`
                )
                .join('')}
            </div>
          </div>

          <div class="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              id="modal-inquire-btn"
              class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-espresso-950 font-bold text-sm hover:from-gold-400 hover:to-gold-500 shadow-md transition-all"
            >
              <span>Inquire This Grade (Quick RFQ)</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    qs('#modal-inquire-btn')?.addEventListener('click', () => {
      closeModal('#product-modal');
      prefillRfqWithProduct(product.id);
    });
  }

  function closeModal(selector) {
    const modal = qs(selector);
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initModals() {
    qs('#modal-close-btn')?.addEventListener('click', () => closeModal('#product-modal'));
    qs('#product-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'product-modal') closeModal('#product-modal');
    });

    qs('#lightbox-close-btn')?.addEventListener('click', () => closeModal('#gallery-modal'));
    qs('#gallery-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'gallery-modal') closeModal('#gallery-modal');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('#product-modal');
        closeModal('#gallery-modal');
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Prefill RFQ Form Helper (from Catalog, Modal, or Calculator)
     -------------------------------------------------------------------------- */
  function populateRfqGradeDropdown() {
    const select = qs('#rfq-grade');
    if (!select) return;
    const options = DATA.products
      .map((p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.shortName)} (${escapeHtml(p.categoryLabel)})</option>`)
      .join('');
    select.insertAdjacentHTML('beforeend', options);
  }

  function prefillRfqWithProduct(productId, customVolumeText = '', customNoteText = '') {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;

    const gradeSelect = qs('#rfq-grade');
    const volumeInput = qs('#rfq-volume');
    const msgInput = qs('#rfq-message');
    const banner = qs('#rfq-autofill-banner');
    const bannerLabel = qs('#rfq-autofill-label');

    if (gradeSelect) {
      gradeSelect.value = product.name;
      gradeSelect.classList.remove('rfq-autofill-flash');
      void gradeSelect.offsetWidth;
      gradeSelect.classList.add('rfq-autofill-flash');
    }

    if (volumeInput) {
      volumeInput.value =
        customVolumeText ||
        `1 x 40ft HC (~${product.containerLoad['40hc'].mt} MT / ${product.containerLoad['40hc'].bales} units)`;
      volumeInput.classList.remove('rfq-autofill-flash');
      void volumeInput.offsetWidth;
      volumeInput.classList.add('rfq-autofill-flash');
    }

    if (msgInput && customNoteText) {
      msgInput.value = customNoteText;
    }

    if (banner && bannerLabel) {
      bannerLabel.textContent = product.name;
      banner.classList.remove('hidden');
      banner.classList.add('flex');
    }

    qs('#contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  /* --------------------------------------------------------------------------
     6. Interactive Container & Volume Estimator Calculator
     -------------------------------------------------------------------------- */
  function initCalculator() {
    const gradeSelect = qs('#calc-grade');
    const modeButtons = qsa('.calc-mode-btn');
    const panelContainer = qs('#calc-panel-container');
    const panelWeight = qs('#calc-panel-weight');
    const qtySlider = qs('#calc-container-qty');
    const qtyLabel = qs('#calc-container-qty-label');
    const unitSelect = qs('#calc-input-unit');
    const valInput = qs('#calc-input-value');
    const containerRadios = qsa('input[name="container-type"]');
    const transferBtn = qs('#calc-to-rfq-btn');

    if (!gradeSelect) return;

    gradeSelect.innerHTML = DATA.products
      .map(
        (p) =>
          `<option value="${escapeHtml(p.id)}" ${p.id === state.selectedGradeId ? 'selected' : ''}>
            ${escapeHtml(p.shortName)} — ${escapeHtml(p.specs.baleWeight.split('/')[0].trim())} / unit
          </option>`
      )
      .join('');

    let lastEstimateSummary = '';
    let lastEstimateVolume = '';

    function recalculate() {
      const product = DATA.products.find((p) => p.id === gradeSelect.value) || DATA.products[0];
      state.selectedGradeId = product.id;

      const resGrade = qs('#calc-res-grade');
      const resBadge = qs('#calc-res-badge');
      const resMt = qs('#calc-res-mt');
      const resKg = qs('#calc-res-kg');
      const resBales = qs('#calc-res-bales');
      const resBaleWeight = qs('#calc-res-bale-weight');
      const resContainers = qs('#calc-res-containers');
      const resUtil = qs('#calc-res-utilization');
      const resLeadtime = qs('#calc-res-leadtime');

      resGrade.textContent = product.shortName;
      resBaleWeight.textContent = `±${product.baleAvgKg} kg / ${product.category === 'curled' ? 'coil' : 'bal'}`;

      let totalMt = 0;
      let totalBales = 0;
      let containerText = '';
      let badgeText = '';
      let utilizationText = '';
      let leadTimeText = '';

      if (state.calcMode === 'container') {
        const cType = qs('input[name="container-type"]:checked')?.value || '40hc';
        const qty = Number(qtySlider.value) || 1;
        qtyLabel.textContent = `${qty} Kontainer`;

        const specLoad = product.containerLoad[cType];
        totalMt = specLoad.mt * qty;
        totalBales = specLoad.bales * qty;
        badgeText = cType === '40hc' ? '40ft HC' : '20ft Std';
        containerText = `${qty} x ${cType === '40hc' ? '40ft High Cube' : '20ft Standard'}`;
        utilizationText = cType === '40hc' ? '95% – 98% Max Load' : '90% – 94% Max Load';
        leadTimeText = qty <= 2 ? '10 – 15 Hari Kerja' : qty <= 5 ? '18 – 24 Hari Kerja' : '25 – 35 Hari Kerja';
      } else {
        const unit = unitSelect.value;
        const rawVal = Math.max(0.5, Number(valInput.value) || 1);

        if (unit === 'mt') {
          totalMt = rawVal;
          totalBales = Math.ceil((totalMt * 1000) / product.baleAvgKg);
        } else {
          totalBales = Math.round(rawVal);
          totalMt = (totalBales * product.baleAvgKg) / 1000;
        }

        const cap20 = product.containerLoad['20ft'].mt;
        const cap40 = product.containerLoad['40hc'].mt;

        if (totalMt <= cap20) {
          const pct = Math.min(100, Math.round((totalMt / cap20) * 100));
          badgeText = '20ft Fit';
          containerText = '1 x 20ft Standard';
          utilizationText = `${pct}% Kapasitas 20ft`;
          leadTimeText = '10 – 14 Hari Kerja';
        } else {
          const count40 = Math.ceil(totalMt / cap40);
          const pct = Math.min(100, Math.round((totalMt / (count40 * cap40)) * 100));
          badgeText = `${count40}x 40ft HC`;
          containerText = `${count40} x 40ft High Cube`;
          utilizationText = `${pct}% Kapasitas ${count40}x 40ft HC`;
          leadTimeText = count40 <= 2 ? '12 – 18 Hari Kerja' : '20 – 30 Hari Kerja';
        }
      }

      const unitLabel = product.category === 'curled' ? 'Coil' : 'Bal';
      resBadge.textContent = badgeText;
      resMt.textContent = `${formatNumber(totalMt, 1)} MT`;
      resKg.textContent = `${formatInt(totalMt * 1000)} kg net`;
      resBales.textContent = `${formatInt(totalBales)} ${unitLabel}`;
      resContainers.textContent = containerText;
      resUtil.textContent = utilizationText;
      resLeadtime.textContent = leadTimeText;

      lastEstimateVolume = `${containerText} (±${formatNumber(totalMt, 1)} MT / ${formatInt(totalBales)} ${unitLabel})`;
      lastEstimateSummary = `Estimasi kebutuhan dari kalkulator: ${product.name}, volume ${lastEstimateVolume}, estimasi utilisasi ${utilizationText}. Mohon penawaran FOB/CIF terbaik beserta jadwal kapal terdekat.`;
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.calcMode = btn.getAttribute('data-calc-mode');
        modeButtons.forEach((b) => {
          const isSelected = b.getAttribute('data-calc-mode') === state.calcMode;
          b.classList.toggle('bg-gold-500', isSelected);
          b.classList.toggle('text-espresso-950', isSelected);
          b.classList.toggle('border-gold-500', isSelected);
          b.classList.toggle('bg-espresso-950/70', !isSelected);
          b.classList.toggle('text-ivory-100', !isSelected);
          b.classList.toggle('border-gold-500/30', !isSelected);
        });
        panelContainer.classList.toggle('hidden', state.calcMode !== 'container');
        panelWeight.classList.toggle('hidden', state.calcMode !== 'weight');
        recalculate();
      });
    });

    gradeSelect.addEventListener('change', recalculate);
    qtySlider.addEventListener('input', recalculate);
    unitSelect.addEventListener('change', recalculate);
    valInput.addEventListener('input', recalculate);
    containerRadios.forEach((r) => r.addEventListener('change', recalculate));

    transferBtn?.addEventListener('click', () => {
      prefillRfqWithProduct(state.selectedGradeId, lastEstimateVolume, lastEstimateSummary);
    });

    recalculate();
  }

  /* --------------------------------------------------------------------------
     7. Gallery Grid & Lightbox
     -------------------------------------------------------------------------- */
  function initGallery() {
    const grid = qs('#gallery-grid');
    if (!grid) return;

    grid.innerHTML = DATA.gallery
      .map(
        (item) => `
      <figure
        class="gallery-card group relative rounded-2xl overflow-hidden bg-espresso-950 border border-ivory-200 shadow-sm hover:shadow-xl cursor-pointer transition-all"
        data-gallery-id="${escapeHtml(item.id)}"
      >
        <div class="h-64 overflow-hidden">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.title)}"
            loading="lazy"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div class="p-5 bg-white">
          <span class="text-[11px] font-bold uppercase tracking-wider text-gold-600">
            ${escapeHtml(item.category)}
          </span>
          <h3 class="font-display text-lg font-bold text-espresso-950 mt-1 group-hover:text-cocoa-700 transition-colors">
            ${escapeHtml(item.title)}
          </h3>
          <p class="text-xs text-cocoa-700 mt-1.5 leading-relaxed">
            ${escapeHtml(item.caption)}
          </p>
        </div>
      </figure>
    `
      )
      .join('');

    qsa('.gallery-card', grid).forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-gallery-id');
        const item = DATA.gallery.find((g) => g.id === id);
        if (!item) return;

        qs('#lightbox-img').src = item.image;
        qs('#lightbox-img').alt = item.title;
        qs('#lightbox-category').textContent = item.category;
        qs('#lightbox-title').textContent = item.title;
        qs('#lightbox-caption').textContent = item.caption;
        qs('#gallery-modal').classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. FAQ Interactive Accordion
     -------------------------------------------------------------------------- */
  function initFaqAccordion() {
    const container = qs('#faq-accordion');
    if (!container) return;

    container.innerHTML = DATA.faqs
      .map(
        (faq, idx) => `
      <div
        class="faq-item rounded-2xl border border-ivory-200 bg-ivory-50/70 transition-all"
        data-open="${idx === 0 ? 'true' : 'false'}"
      >
        <button
          type="button"
          class="faq-trigger w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
          aria-expanded="${idx === 0 ? 'true' : 'false'}"
        >
          <span class="font-display text-base sm:text-lg font-bold text-espresso-950">
            ${escapeHtml(faq.question)}
          </span>
          <span class="faq-chevron w-8 h-8 rounded-full bg-white border border-ivory-200 text-espresso-900 flex items-center justify-center shrink-0">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
        <div class="faq-content">
          <div class="faq-inner">
            <div class="px-6 pb-5 pt-0 text-sm text-cocoa-700 leading-relaxed border-t border-ivory-200/70 mt-1 pt-4">
              ${escapeHtml(faq.answer)}
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    qsa('.faq-trigger', container).forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const isOpen = item.getAttribute('data-open') === 'true';
        const nextState = !isOpen;
        item.setAttribute('data-open', String(nextState));
        trigger.setAttribute('aria-expanded', String(nextState));
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. RFQ Form Validation & Submission Feedback
     -------------------------------------------------------------------------- */
  function initRfqForm() {
    const form = qs('#rfq-form');
    const statusBox = qs('#rfq-status');
    const clearAutofillBtn = qs('#rfq-clear-autofill');
    const autofillBanner = qs('#rfq-autofill-banner');
    if (!form) return;

    clearAutofillBtn?.addEventListener('click', () => {
      qs('#rfq-grade').value = '';
      qs('#rfq-volume').value = '';
      autofillBanner.classList.add('hidden');
      autofillBanner.classList.remove('flex');
    });

    function setFieldError(fieldId, message) {
      const input = qs(`#${fieldId}`);
      const errorEl = qs(`[data-error-for="${fieldId}"]`);
      if (!input || !errorEl) return;

      if (message) {
        input.classList.add('border-red-500');
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
      } else {
        input.classList.remove('border-red-500');
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    }

    ['rfq-name', 'rfq-company', 'rfq-country', 'rfq-email', 'rfq-grade', 'rfq-volume'].forEach((id) => {
      qs(`#${id}`)?.addEventListener('input', () => setFieldError(id, ''));
      qs(`#${id}`)?.addEventListener('change', () => setFieldError(id, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = qs('#rfq-name').value.trim();
      const company = qs('#rfq-company').value.trim();
      const country = qs('#rfq-country').value.trim();
      const email = qs('#rfq-email').value.trim();
      const grade = qs('#rfq-grade').value.trim();
      const volume = qs('#rfq-volume').value.trim();
      const incoterms = qs('#rfq-incoterms').value.trim();
      const message = qs('#rfq-message').value.trim();

      let valid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name) {
        setFieldError('rfq-name', 'Mohon isi nama lengkap Anda.');
        valid = false;
      }
      if (!company) {
        setFieldError('rfq-company', 'Mohon isi nama perusahaan.');
        valid = false;
      }
      if (!country) {
        setFieldError('rfq-country', 'Mohon isi negara atau pelabuhan tujuan.');
        valid = false;
      }
      if (!email || !emailPattern.test(email)) {
        setFieldError('rfq-email', 'Mohon masukkan alamat email bisnis yang valid.');
        valid = false;
      }
      if (!grade) {
        setFieldError('rfq-grade', 'Silakan pilih grade cocofiber yang diminati.');
        valid = false;
      }
      if (!volume) {
        setFieldError('rfq-volume', 'Mohon cantumkan estimasi volume / jumlah kontainer.');
        valid = false;
      }

      if (!valid) {
        statusBox.className = 'rounded-xl p-4 text-sm bg-red-50 border border-red-200 text-red-800';
        statusBox.innerHTML = '<strong>Periksa kembali formulir:</strong> Beberapa kolom wajib belum diisi dengan benar.';
        statusBox.classList.remove('hidden');
        return;
      }

      // Generate interactive RFQ confirmation summary
      const refCode = `RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const summaryText = [
        `Reference: ${refCode}`,
        `Buyer: ${name} (${company})`,
        `Destination: ${country}`,
        `Email: ${email}`,
        `Product/Grade: ${grade}`,
        `Estimated Volume: ${volume}`,
        `Incoterms: ${incoterms}`,
        message ? `Notes: ${message}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      statusBox.className =
        'rounded-xl p-5 text-sm bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-3';
      statusBox.innerHTML = `
        <div class="flex items-start gap-3">
          <div class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <strong class="block text-base font-bold text-emerald-950">Permintaan Penawaran (RFQ) Berhasil Dicatat — ${escapeHtml(refCode)}</strong>
            <p class="text-xs sm:text-sm text-emerald-900 mt-1">
              Terima kasih, <strong>${escapeHtml(name)}</strong> dari <strong>${escapeHtml(company)}</strong>. Tim ekspor <strong>${escapeHtml(DATA.company.name)}</strong> akan menyiapkan penawaran resmi (${escapeHtml(incoterms)}) ke email <strong>${escapeHtml(email)}</strong> dalam 1x24 jam kerja.
            </p>
          </div>
        </div>
        <div class="bg-white/90 rounded-lg border border-emerald-200 p-3 text-xs text-espresso-950 space-y-1">
          <div><strong>Grade:</strong> ${escapeHtml(grade)}</div>
          <div><strong>Volume &amp; Term:</strong> ${escapeHtml(volume)} &bull; ${escapeHtml(incoterms)}</div>
          <div><strong>Tujuan:</strong> ${escapeHtml(country)}</div>
        </div>
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            id="copy-rfq-summary-btn"
            class="px-3.5 py-2 rounded-lg bg-espresso-900 text-gold-400 text-xs font-semibold hover:bg-espresso-950 transition-colors"
          >
            Salin Ringkasan RFQ
          </button>
          <span id="copy-rfq-feedback" class="text-xs text-emerald-800 font-medium hidden">Disalin ke clipboard!</span>
        </div>
      `;
      statusBox.classList.remove('hidden');

      qs('#copy-rfq-summary-btn')?.addEventListener('click', () => {
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(summaryText).then(() => {
            qs('#copy-rfq-feedback')?.classList.remove('hidden');
          });
        }
      });

      form.reset();
      autofillBanner.classList.add('hidden');
      autofillBanner.classList.remove('flex');
    });
  }

  /* --------------------------------------------------------------------------
     Initialize Application
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = qs('#footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initNavigation();
    initScrollReveal();
    renderFilterButtons();
    renderProducts();
    populateRfqGradeDropdown();
    initModals();
    initCalculator();
    initGallery();
    initFaqAccordion();
    initRfqForm();
  });
})();
