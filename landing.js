/* ============================================================
   MISTOU — landing page → Amazon
   Vente exclusive sur Amazon : chaque CTA mène à la fiche produit.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Lien boutique Amazon (à remplacer par les vraies fiches/ASIN) ---------- */
  const AMAZON_STORE = 'https://www.amazon.fr/'; // remplace par ta boutique / fiche principale

  /* ---------- Données produit ---------- */
  const SIZES = {
    M: { code: 'M',  name: 'Médium', who: 'Chats & petits chiens', weight: 'jusqu’à 15 kg', dim: '50 × 40 cm', price: 39, asin: AMAZON_STORE + 'dp/ASIN_MEDIUM' },
    L: { code: 'L',  name: 'Large',  who: 'Chiens moyens',         weight: '15 – 30 kg',     dim: '65 × 50 cm', price: 59, asin: AMAZON_STORE + 'dp/ASIN_LARGE'  },
    XL:{ code: 'XL', name: 'Grand',  who: 'Grands chiens',         weight: 'plus de 30 kg',  dim: '90 × 60 cm', price: 79, asin: AMAZON_STORE + 'dp/ASIN_GRAND'  },
  };

  const state = { size: 'L', format: 'single' };

  const euro = (n) => (Number.isInteger(n) ? n + ' €' : n.toFixed(2).replace('.', ',') + ' €');
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function unitPrice(sizeCode, format) {
    const base = SIZES[sizeCode].price;
    return format === 'duo' ? Math.round(base * 2 * 0.82) : base; // pack de 2 : -18 %
  }
  function duoSaving(sizeCode) {
    const base = SIZES[sizeCode].price;
    return base * 2 - Math.round(base * 2 * 0.82);
  }
  function currentLink() {
    const s = SIZES[state.size];
    return s.asin + (state.format === 'duo' ? '?pack=2' : '');
  }

  /* ============================================================
     Barre d'annonce — rotation douce
     ============================================================ */
  function initAnnounce() {
    const items = $$('.announce-item');
    if (items.length < 2) return;
    let i = 0;
    setInterval(() => {
      items[i].classList.remove('on');
      i = (i + 1) % items.length;
      items[i].classList.add('on');
    }, 4200);
  }

  /* ============================================================
     Header : ombre au scroll
     ============================================================ */
  function initHeader() {
    const header = $('#site-header');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ============================================================
     Reveal au scroll — infaillible (filet de sécurité inline)
     ============================================================ */
  function initReveal() {
    const els = $$('.reveal');
    function reveal(el) {
      el.classList.add('in');
      if (el.dataset.hand) $('.hand-underline')?.classList.add('drawn');
    }
    function check() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      els.forEach((el) => {
        if (el.classList.contains('in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) reveal(el);
      });
    }
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    window.addEventListener('load', check);
    // filet de sécurité : on finalise sans transition ce qui est déjà à l'écran
    // (les sections plus bas gardent leur apparition au scroll pour le récit)
    setTimeout(() => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh) { el.style.transition = 'none'; el.style.opacity = '1'; el.style.transform = 'none'; el.classList.add('in'); }
      });
    }, 1200);
  }

  /* ============================================================
     Sélecteur de taille + format → met à jour prix + lien Amazon
     ============================================================ */
  function renderSelector() {
    $$('.size-card').forEach((c) => {
      const on = c.dataset.size === state.size;
      c.classList.toggle('selected', on);
      c.setAttribute('aria-pressed', on);
    });
    $$('.format-card').forEach((c) => {
      const on = c.dataset.format === state.format;
      c.classList.toggle('selected', on);
      c.setAttribute('aria-pressed', on);
    });

    const unit = unitPrice(state.size, state.format);
    const s = SIZES[state.size];

    const priceEl = $('#buy-price');
    if (priceEl) priceEl.textContent = euro(unit);
    const subEl = $('#buy-sub');
    if (subEl) {
      subEl.textContent = state.format === 'duo'
        ? `Pack de 2 tapis ${s.name} · tu économises ${euro(duoSaving(state.size))}`
        : `Tapis ${s.name} · ${s.dim} · ${s.who}`;
    }
    $$('.format-card').forEach((c) => {
      const tag = c.querySelector('.format-save');
      if (tag && c.dataset.format === 'duo') tag.textContent = `− ${euro(duoSaving(state.size))}`;
    });

    // lien + libellé Amazon
    const link = currentLink();
    const label = `Voir le ${s.name} sur Amazon`;
    $$('[data-amazon-buy]').forEach((a) => { a.href = link; });
    const mainBtn = $('#buy-amazon-label');
    if (mainBtn) mainBtn.textContent = label;

    // barre mobile
    const mbPrice = $('#mb-price');
    if (mbPrice) mbPrice.textContent = euro(unit);
    const mbLink = $('#mb-amazon');
    if (mbLink) mbLink.href = link;
  }

  function initSelector() {
    $$('.size-card').forEach((c) =>
      c.addEventListener('click', () => { state.size = c.dataset.size; renderSelector(); }));
    $$('.format-card').forEach((c) =>
      c.addEventListener('click', () => { state.format = c.dataset.format; renderSelector(); }));
    // tous les CTA génériques pointent vers la boutique
    $$('[data-amazon-store]').forEach((a) => { a.href = AMAZON_STORE; });
    renderSelector();
  }

  /* ============================================================
     FAQ accordéon
     ============================================================ */
  function initFaq() {
    $$('.faq-item').forEach((item) => {
      const btn = item.querySelector('.faq-q');
      btn.addEventListener('click', () => {
        const open = item.classList.contains('open');
        $$('.faq-item').forEach((i) => { i.classList.remove('open'); i.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
        if (!open) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initAnnounce(); initHeader(); initReveal();
    initSelector(); initFaq();
  });
})();
