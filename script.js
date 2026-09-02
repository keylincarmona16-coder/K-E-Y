const legacyProducts = [
  { id: 1, name: 'Transit Shell Jacket', category: 'outerwear', price: 149, color: 'Olive / Graphite', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80', badge: 'NEW' },
  { id: 2, name: 'Form Knit Polo', category: 'tops', price: 89, color: 'Oat / Black', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=700&q=80' },
  { id: 3, name: 'Daily Pleat Trouser', category: 'bottoms', price: 115, color: 'Charcoal', image: 'https://images.unsplash.com/photo-1506629905607-d9c297d3b6ce?auto=format&fit=crop&w=700&q=80', badge: 'BESTSELLER' },
  { id: 4, name: 'Folded Carry Tote', category: 'objects', price: 55, color: 'Lime / Black', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80' },
  { id: 5, name: 'Motion Overshirt', category: 'outerwear', price: 125, color: 'Stone', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80' },
  { id: 6, name: 'Archive Logo Tee', category: 'tops', price: 49, color: 'Faded White', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80' },
  { id: 7, name: 'Utility Denim 02', category: 'bottoms', price: 109, color: 'Raw Indigo', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80' },
  { id: 8, name: 'Signal Cap', category: 'objects', price: 38, color: 'Black / Lime', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80', badge: 'LOW STOCK' }
];
const products = window.KEY_PRODUCTS || legacyProducts;

let cart = JSON.parse(localStorage.getItem('key-cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('key-wishlist') || '[]');
let activeCategory = 'all';
let query = '';
let sortNewest = false;
let favoritesOnly = false;
const $ = (selector) => document.querySelector(selector);
const money = (value) => `${value.toFixed(2).replace('.', ',')} EUR`;

function visibleProducts() {
  let result = products.filter((product) => (activeCategory === 'all' || product.category === activeCategory) && (!favoritesOnly || wishlist.includes(product.id)));
  if (query) result = result.filter((product) => `${product.name} ${product.color} ${product.category}`.toLowerCase().includes(query.toLowerCase()));
  return sortNewest ? [...result].reverse() : result;
}

function renderProducts() {
  const grid = $('#productGrid');
  const visible = visibleProducts();
  $('#emptyState').hidden = visible.length > 0;
  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <button class="wishlist ${wishlist.includes(product.id) ? 'liked' : ''}" data-wishlist="${product.id}" aria-label="${wishlist.includes(product.id) ? 'Quitar de favoritos' : 'Anadir a favoritos'}">${wishlist.includes(product.id) ? '♥' : '♡'}</button>
      </div>
      <div class="product-info"><h3>${product.name}</h3><div class="product-meta"><span>${product.color}</span><strong class="product-price">${money(product.price)}</strong></div></div>
      <button class="add-product" data-add="${product.id}">Anadir a la bolsa <span>+</span></button>
    </article>`).join('');
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  $('#cartCount').textContent = count;
  $('#drawerCount').textContent = `(${count})`;
  $('#cartTotal').textContent = money(total);
  $('#cartItems').innerHTML = cart.length ? cart.map((item) => `
    <div class="cart-line"><img src="${item.image}" alt="${item.name}"><div><h3>${item.name}</h3><p>${item.color}</p><div class="quantity"><button data-decrease="${item.id}" aria-label="Reducir cantidad">−</button><span>${item.quantity}</span><button data-increase="${item.id}" aria-label="Aumentar cantidad">+</button></div></div><button class="remove-line" data-remove="${item.id}" aria-label="Eliminar ${item.name}">×</button></div>`).join('') : '<div class="empty-state">Tu bolsa esta esperando una buena idea.</div>';
  localStorage.setItem('key-cart', JSON.stringify(cart));
}

function closeAllPanels(except = '') { if (except !== 'cart') { $('#cartDrawer').classList.remove('open'); $('#overlay').classList.remove('visible'); } if (except !== 'menu' && typeof sideMenu !== 'undefined') closeSideMenu(); if (except !== 'welcome') { $('#welcomeBanner').classList.remove('show'); $('#welcomeBanner').setAttribute('aria-hidden', 'true'); } if (except !== 'checkout') $('#checkoutModal').hidden = true; document.querySelector('.account-modal')?.setAttribute('hidden', ''); document.querySelector('.admin-access-modal')?.setAttribute('hidden', ''); if (except !== 'profile') document.querySelector('.profile-popover')?.classList.remove('visible'); if (!['account', 'admin', 'profile', 'welcome'].includes(except)) document.body.classList.remove('modal-open'); }
window.KEY_CLOSE_ALL_PANELS = closeAllPanels;
function toggleCart(open) { if (open) closeAllPanels('cart'); $('#cartDrawer').classList.toggle('open', open); $('#overlay').classList.toggle('visible', open); $('#cartDrawer').setAttribute('aria-hidden', String(!open)); }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }
function addToCart(id) { const product = products.find((item) => item.id === id); const existing = cart.find((item) => item.id === id); existing ? existing.quantity++ : cart.push({ ...product, quantity: 1 }); renderCart(); toggleCart(true); showToast(`${product.name} se ha anadido a tu bolsa`); }

$('#productGrid').addEventListener('click', (event) => {
  const add = event.target.closest('[data-add]');
  const like = event.target.closest('[data-wishlist]');
  if (add) addToCart(Number(add.dataset.add));
  if (like) { const id = Number(like.dataset.wishlist); wishlist = wishlist.includes(id) ? wishlist.filter((item) => item !== id) : [...wishlist, id]; localStorage.setItem('key-wishlist', JSON.stringify(wishlist)); $('#wishlistCount').textContent = wishlist.length; renderProducts(); showToast(wishlist.includes(id) ? 'Anadido a favoritos' : 'Quitado de favoritos'); }
});
$('#cartItems').addEventListener('click', (event) => {
  const id = Number(Object.entries(event.target.dataset).find(([key]) => ['increase', 'decrease', 'remove'].includes(key))?.[1]);
  if (!id) return;
  const item = cart.find((entry) => entry.id === id);
  if (event.target.dataset.increase) item.quantity++;
  if (event.target.dataset.decrease) item.quantity--;
  if (event.target.dataset.remove || item.quantity < 1) cart = cart.filter((entry) => entry.id !== id);
  renderCart();
});
$('#filterTabs').addEventListener('click', (event) => { const button = event.target.closest('[data-category]'); if (!button) return; activeCategory = button.dataset.category; document.querySelectorAll('#filterTabs button').forEach((tab) => tab.classList.remove('active')); button.classList.add('active'); renderProducts(); });
$('#sortButton').addEventListener('click', () => { sortNewest = !sortNewest; $('#sortButton').innerHTML = `Ordenar: ${sortNewest ? 'novedades' : 'destacados'} <span>⌄</span>`; renderProducts(); });
$('#searchToggle').addEventListener('click', () => { $('#searchBar').classList.add('open'); $('#searchInput').focus(); });
$('#closeSearch').addEventListener('click', () => $('#searchBar').classList.remove('open'));
$('#searchInput').addEventListener('input', (event) => { query = event.target.value; renderProducts(); });
$('#cartToggle').addEventListener('click', () => toggleCart(true));
$('#closeCart').addEventListener('click', () => toggleCart(false));
$('#overlay').addEventListener('click', () => toggleCart(false));
$('#checkoutButton').addEventListener('click', () => { if (!cart.length) return showToast('Anade algo a tu bolsa primero'); $('#checkoutModal').hidden = false; });
$('#closeModal').addEventListener('click', () => $('#checkoutModal').hidden = true);
$('#checkoutForm').addEventListener('submit', (event) => { event.preventDefault(); $('#checkoutModal').hidden = true; toggleCart(false); cart = []; renderCart(); showToast('Pedido recibido. Gracias por elegir K-E-Y.'); event.target.reset(); });
$('#newsletterForm').addEventListener('submit', (event) => { event.preventDefault(); $('#newsletterMessage').textContent = 'Listo. Revisa tu bandeja de entrada.'; event.target.reset(); });
$('#wishlistToggle').addEventListener('click', () => { activeCategory = 'all'; query = ''; $('#searchInput').value = ''; favoritesOnly = !favoritesOnly; renderProducts(); showToast(favoritesOnly ? 'Mostrando favoritos' : 'Mostrando todo'); });
const sideMenu = $('#sideMenu');
const menuOverlay = $('#menuOverlay');
const closeSideMenu = () => { sideMenu.classList.remove('open'); menuOverlay.classList.remove('visible'); sideMenu.setAttribute('aria-hidden', 'true'); $('#menuToggle').classList.remove('active'); $('#menuToggle').setAttribute('aria-expanded', 'false'); };
$('#menuToggle').addEventListener('click', () => { const open = !sideMenu.classList.contains('open'); if (open) closeAllPanels('menu'); sideMenu.classList.toggle('open', open); menuOverlay.classList.toggle('visible', open); sideMenu.setAttribute('aria-hidden', String(!open)); $('#menuToggle').classList.toggle('active', open); $('#menuToggle').setAttribute('aria-expanded', String(open)); });
$('#closeMenu').addEventListener('click', closeSideMenu); menuOverlay.addEventListener('click', closeSideMenu);
document.querySelectorAll('.side-menu a').forEach((link) => link.addEventListener('click', closeSideMenu));
$('#menuAccount').addEventListener('click', () => { closeSideMenu(); $('#accountToggle').click(); });
$('#menuFavorites').addEventListener('click', () => { closeSideMenu(); $('#wishlistToggle').click(); });
document.querySelectorAll('[data-category-link]').forEach((card) => card.addEventListener('click', () => { activeCategory = card.dataset.categoryLink; document.querySelectorAll('#filterTabs button').forEach((tab) => tab.classList.toggle('active', tab.dataset.category === activeCategory)); renderProducts(); document.querySelector('#shop').scrollIntoView({ behavior: 'smooth' }); }));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeAllPanels(); });
$('#wishlistCount').textContent = wishlist.length;
renderProducts();
renderCart();
