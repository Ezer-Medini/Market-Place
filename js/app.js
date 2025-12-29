// js/app.js
const STORE_KEY_CART = 'cart';
const STORE_KEY_USER = 'user';
const STORE_KEY_PRODUCTS = 'products';

function loadJSON(url) { return fetch(url).then(r => r.json()); }

const Cart = {
  get() { return JSON.parse(localStorage.getItem(STORE_KEY_CART) || '[]'); },
  set(items) { localStorage.setItem(STORE_KEY_CART, JSON.stringify(items)); },
  add(item) {
    const cart = Cart.get();
    const idx = cart.findIndex(i => i.id === item.id);
    if (idx >= 0) { cart[idx].qty += item.qty; } else { cart.push(item); }
    Cart.set(cart);
  },
  remove(id) { Cart.set(Cart.get().filter(i => i.id !== id)); },
  clear() { Cart.set([]); },
  total() { return Cart.get().reduce((s, i) => s + i.price * i.qty, 0); }
};

const Auth = {
  current() { return JSON.parse(localStorage.getItem(STORE_KEY_USER) || 'null'); },
  login(email) { localStorage.setItem(STORE_KEY_USER, JSON.stringify({ email })); },
  logout() { localStorage.removeItem(STORE_KEY_USER); }
};

function formatPrice(n) { return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n); }

function updateHeader() {
  const user = Auth.current();
  const cartCount = Cart.get().reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = cartCount);
  const authEl = document.querySelector('[data-auth-slot]');
  if (!authEl) return;
  authEl.innerHTML = user
    ? `<span class="badge">Connecté: ${user.email}</span> <a class="btn" id="logout">Se déconnecter</a>`
    : `<a class="btn" href="login.html">Connexion</a> <a class="btn" href="signup.html">Inscription</a>`;
  const logout = document.getElementById('logout');
  if (logout) logout.onclick = () => { Auth.logout(); updateHeader(); };
}

document.addEventListener('DOMContentLoaded', updateHeader);