/* ============================================================
   SHOC — Shared JavaScript
   Used by: index.html, list-products.html, confirmation-commande.html
   localStorage keys:
     shoc_session  →  { email, name } | null
     shoc_cart     →  [ { id, name, price, qty, img } ]
   ============================================================ */

'use strict';

/* ── Page loader ──────────────────────────────────────────── */
function hideLoader() {
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 300);
  }
}
window.addEventListener('load', hideLoader);

/* ── Auth helpers ─────────────────────────────────────────── */
const USERS = [
  { email: 'ahmed@gmail.com', password: 'ahmed123', name: 'Ahmed' },
  { email: 'aziz@gmail.com',  password: 'aziz123',  name: 'Aziz'  }
];

function getSession() {
  try { return JSON.parse(localStorage.getItem('shoc_session')); }
  catch { return null; }
}
function setSession(user) {
  localStorage.setItem('shoc_session', JSON.stringify({ email: user.email, name: user.name }));
}
function clearSession() {
  localStorage.removeItem('shoc_session');
}

/** Redirect to index if not logged in */
function requireAuth() {
  if (!getSession()) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

/* ── Cart helpers ─────────────────────────────────────────── */
function getCart() {
  try { return JSON.parse(localStorage.getItem('shoc_cart')) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem('shoc_cart', JSON.stringify(cart));
}
function clearCart() {
  localStorage.removeItem('shoc_cart');
}

/**
 * Add an item to the cart (or increase quantity if already present).
 * @param {{ id, name, price, qty, img }} item
 */
function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty = Math.min(10, existing.qty + item.qty);
  } else {
    cart.push({ ...item });
  }
  saveCart(cart);
  updateCartBadge();
}

/** Return total number of items (sum of all quantities) */
function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

/** Update the cart badge in the navbar */
function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const n = cartCount();
  badge.textContent = n;
  badge.style.display = n > 0 ? 'flex' : 'none';
  // Bump animation
  badge.classList.remove('bump');
  void badge.offsetWidth; // force reflow
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 300);
}

/* ── Mobile nav ──────────────────────────────────────────── */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav  = document.querySelector('.mobile-nav');
  const overlay    = document.querySelector('.nav-overlay');
  if (!hamburger || !mobileNav) return;

  function open() {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    if (overlay) overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? close() : open();
  });
  if (overlay) overlay.addEventListener('click', close);
}

/* ── Qty stepper ─────────────────────────────────────────── */
/**
 * Wire up all quantity steppers on the page.
 * Each stepper needs: data-product-id on a parent .card
 * Buttons: .qty-btn[data-dir="-1"|"1"], display: .qty-val
 */
function initSteppers() {
  document.querySelectorAll('.qty-stepper').forEach(stepper => {
    const minusBtn = stepper.querySelector('[data-dir="-1"]');
    const plusBtn  = stepper.querySelector('[data-dir="1"]');
    const valEl    = stepper.querySelector('.qty-val');
    if (!minusBtn || !plusBtn || !valEl) return;

    minusBtn.addEventListener('click', () => {
      const cur = parseInt(valEl.textContent, 10);
      if (cur > 1) valEl.textContent = cur - 1;
    });
    plusBtn.addEventListener('click', () => {
      const cur = parseInt(valEl.textContent, 10);
      if (cur < 10) valEl.textContent = cur + 1;
    });
  });
}

/* ── Toast notification ──────────────────────────────────── */
let _toastTimer = null;
function showToast(msg) {
  let toast = document.getElementById('shoc-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'shoc-toast';
    toast.className = 'toast';
    toast.innerHTML = '<div class="toast-icon">✓</div><span class="toast-msg"></span>';
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast-msg').textContent = msg;
  toast.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ── Logout helper ───────────────────────────────────────── */
function logout() {
  clearSession();
  window.location.href = 'index.html';
}

/* ── Run on every page ───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  updateCartBadge();

  // Wire up any logout buttons (class .btn-logout or .mob-logout)
  document.querySelectorAll('.btn-logout, .mob-logout').forEach(btn => {
    btn.addEventListener('click', logout);
  });

  // Cart icon → go to checkout
  const cartBtn = document.getElementById('cart-icon-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      window.location.href = 'confirmation-commande.html';
    });
  }
});
