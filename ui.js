import { isValidEmail } from './utils.js';
export function initMobileMenu() { const toggleBtn = document.getElementById('toggle-btn'); const navMenu = document.querySelector('.nav'); if (toggleBtn && navMenu) { toggleBtn.addEventListener('click', function() { navMenu.classList.toggle('active'); }); } }
export function initCategoryFilter() {
  const filterBtns = document.querySelectorAll('.filter-buttons button');
  const cards = document.querySelectorAll('.cards .card');
  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      const category = btn.getAttribute('data-category');
      cards.forEach(function(card) { const cardCategory = card.getAttribute('data-category'); if (category === 'all' || cardCategory === category) { card.style.display = 'block'; } else { card.style.display = 'none'; } });
    });
  });
}
export function initLightbox() {
  const galleryImgs = document.querySelectorAll('.imgs img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('#lightbox .close');
  if (lightbox && lightboxImg) {
    galleryImgs.forEach(function(img) {
      img.addEventListener('click', function() {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
      });
    });
    if (closeBtn) { closeBtn.addEventListener('click', function() { lightbox.style.display = 'none'; }); } lightbox.addEventListener('click', function(e) { if (e.target === lightbox) { lightbox.style.display = 'none'; } });
  }
}
export function initFormValidation() {
  const form = document.querySelector('.contact-section form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const inputs = form.querySelectorAll('input, textarea');
      let valid = true;
      inputs.forEach(function(input) { if (input.value.trim() === '') { valid = false; } });
      const emailInput = form.querySelector('input[type="email"]');
      if (emailInput && !isValidEmail(emailInput.value)) { valid = false; }
      if (valid) { form.reset(); }
    });
  }
}