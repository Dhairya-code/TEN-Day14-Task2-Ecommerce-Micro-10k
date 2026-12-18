import { generate10kCatalogue, validateToast } from './micro10kLogic.js';

const grid = document.getElementById('cards-grid');
const refreshBtn = document.getElementById('refresh-btn');
const perfStatus = document.getElementById('perf-status');
const toastPanel = document.getElementById('toast-panel');
const toastText = document.getElementById('toast-text');
let toastTimer = null;

function showToast(msg) {
  const res = validateToast(msg);
  if (!res.valid || !toastPanel || !toastText) return;
  toastText.textContent = res.text;
  toastPanel.classList.add('show');
  toastPanel.setAttribute('aria-hidden', 'false');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastPanel.classList.remove('show');
    toastPanel.setAttribute('aria-hidden', 'true');
  }, 2500);
}

function renderCatalogue() {
  const start = performance.now();
  const all = generate10kCatalogue(10000);
  const page = all.slice(0, 24);
  if (grid) {
    grid.innerHTML = page
      .map(
        (p) => `
        <article class="card">
          <h3>${p.name}</h3>
          <p class="card-meta">${p.id} • ${p.category}</p>
          <p class="card-meta"><strong>$${p.price.toFixed(2)}</strong></p>
          <button class="btn-micro add-btn" data-sku="${p.id}" style="margin-top:0.55rem;">Add to Cart</button>
        </article>`
      )
      .join('');

    grid.querySelectorAll('.add-btn').forEach((btn) => {
      btn.addEventListener('click', () => showToast(`Added ${btn.getAttribute('data-sku')} to cart`));
    });
  }
  const elapsed = (performance.now() - start).toFixed(2);
  if (perfStatus) perfStatus.textContent = `10,000 SKUs indexed • 24 rendered in ${elapsed} ms`;
}

refreshBtn?.addEventListener('click', () => {
  if (!grid) return;
  grid.innerHTML = Array.from({ length: 8 }, () => '<div class="skeleton" aria-hidden="true"></div>').join('');
  setTimeout(() => {
    renderCatalogue();
    showToast('10,000-SKU catalogue refreshed');
  }, 500);
});

renderCatalogue();
