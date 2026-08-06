const WHATSAPP_NUMBER = '96898952956';

const products = [
  { id: 1, name: 'بدلة رسمية كلاسيكية', category: 'suits', categoryLabel: 'بدلات', price: 89, image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'دشداشة عمانية فاخرة', category: 'thobes', categoryLabel: 'دشاديش', price: 39, image: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'قميص أبيض بقصة حديثة', category: 'shirts', categoryLabel: 'قمصان', price: 18, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'أزرار أكمام راقية', category: 'accessories', categoryLabel: 'إكسسوارات', price: 12, image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'بدلة أعمال كحلية', category: 'suits', categoryLabel: 'بدلات', price: 95, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'قميص قطني أزرق', category: 'shirts', categoryLabel: 'قمصان', price: 21, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85' },
  { id: 7, name: 'ربطة عنق حريرية', category: 'accessories', categoryLabel: 'إكسسوارات', price: 9, image: 'https://images.unsplash.com/photo-1589756823695-278bc923f962?auto=format&fit=crop&w=900&q=85' },
  { id: 8, name: 'دشداشة للمناسبات', category: 'thobes', categoryLabel: 'دشاديش', price: 46, image: 'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=900&q=85' }
];

let activeFilter = 'all';
let cart = JSON.parse(localStorage.getItem('khalid-cart') || '[]');

const productGrid = document.querySelector('#productGrid');
const cartDrawer = document.querySelector('#cartDrawer');
const cartItems = document.querySelector('#cartItems');
const cartCount = document.querySelector('#cartCount');
const cartTotal = document.querySelector('#cartTotal');

function money(value) {
  return `${value.toFixed(3)} ر.ع`;
}

function renderProducts() {
  const visible = activeFilter === 'all' ? products : products.filter((product) => product.category === activeFilter);
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
      <div class="product-body">
        <p>${product.categoryLabel}</p>
        <div class="product-title-row"><h3>${product.name}</h3><span class="price">${money(product.price)}</span></div>
        <button class="add-btn" data-add="${product.id}">أضف إلى السلة</button>
      </div>
    </article>
  `).join('');
}

function saveCart() {
  localStorage.setItem('khalid-cart', JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...products.find((product) => product.id === id), quantity: 1 });
  saveCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  cartItems.innerHTML = cart.length ? cart.map((item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div><strong>${item.name}</strong><p>الكمية: ${item.quantity}</p><span>${money(item.price * item.quantity)}</span></div>
      <button class="remove" data-remove="${item.id}">حذف</button>
    </div>
  `).join('') : '<div class="empty">السلة فارغة حاليًا</div>';
}

function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function checkout() {
  if (!cart.length) return;
  const lines = cart.map((item) => `• ${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  window.open(whatsappUrl(`مرحبًا، أود طلب المنتجات التالية:\n\n${lines.join('\n')}\n\nالإجمالي: ${money(total)}`), '_blank', 'noopener');
}

document.querySelector('#filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach((item) => item.classList.toggle('active', item === button));
  renderProducts();
});

document.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add]');
  const removeButton = event.target.closest('[data-remove]');
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (removeButton) removeFromCart(Number(removeButton.dataset.remove));
});

document.querySelector('#openCart').addEventListener('click', openCart);
document.querySelector('#closeCart').addEventListener('click', closeCart);
document.querySelector('#checkoutWhatsapp').addEventListener('click', checkout);
cartDrawer.addEventListener('click', (event) => { if (event.target === cartDrawer) closeCart(); });

document.querySelector('#bookWhatsapp').href = whatsappUrl('مرحبًا، أود حجز موعد لخدمة التفصيل.');
document.querySelector('#contactWhatsapp').href = whatsappUrl('مرحبًا، أود الاستفسار عن منتجات خالد للأزياء الرجالية.');
document.querySelector('#year').textContent = new Date().getFullYear();

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
renderProducts();
renderCart();
