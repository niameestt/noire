/* ========================================================================= */
/* NOIRÉ FRAGRANCES — BOUTIQUE APPLICATION & SEO ROUTING SCRIPT              */
/* ========================================================================= */

const PRODUCTS = [
  {
    id: 'rose-elegance',
    name: 'Rose Élégance',
    price: 120.00,
    category: 'Floral',
    bestseller: true,
    notes: 'Damask rose, peony, white musk',
    volume: '100 ml / 3.4 fl. oz.',
    image: 'rose-elegance.png',
    description: 'A luminous tribute to Grasse May rose petals bathed in morning dew, wrapped in sheer cashmere musk.'
  },
  {
    id: 'oud-majesty',
    name: 'Oud Majesty',
    price: 150.00,
    category: 'Woody',
    bestseller: true,
    notes: 'Agarwood, leather, smoked amber',
    volume: '100 ml / 3.4 fl. oz.',
    image: 'oud-majesty.png',
    description: 'Opulent dark resinous oud balanced with warm Atlas cedarwood, leather, and golden saffron threads.'
  },
  {
    id: 'vanilla-dream',
    name: 'Vanilla Dream',
    price: 130.00,
    category: 'Oriental',
    bestseller: true,
    notes: 'Bourbon vanilla, jasmine, tonka',
    volume: '100 ml / 3.4 fl. oz.',
    image: 'vanilla-dream.png',
    description: 'Velvety bourbon vanilla bean infused with night-blooming jasmine blossoms and roasted tonka bean.'
  },
  {
    id: 'bergamote-solaire',
    name: 'Bergamote Solaire',
    price: 115.00,
    category: 'Citrus',
    bestseller: false,
    notes: 'Calabrian bergamot, neroli, vetiver',
    volume: '100 ml / 3.4 fl. oz.',
    image: '3.jpg',
    description: 'Crisp Mediterranean bergamot zest illuminated by sun-warmed orange blossom and clean Haitian vetiver.'
  },
  {
    id: 'ambre-nocturne',
    name: 'Ambre Nocturne',
    price: 145.00,
    category: 'Oriental',
    bestseller: false,
    notes: 'Labdanum resin, tonka, cardamom',
    volume: '100 ml / 3.4 fl. oz.',
    image: '2.jpg',
    description: 'Sensual evening amber spiced with crushed green cardamom and roasted Venezuelan tonka.'
  },
  {
    id: 'santal-velours',
    name: 'Santal Velours',
    price: 138.00,
    category: 'Woody',
    bestseller: false,
    notes: 'Mysore sandalwood, iris, papyrus',
    volume: '100 ml / 3.4 fl. oz.',
    image: 'noire-santal.jpg',
    description: 'Creamy Australian and Mysore sandalwood layered with Florentine iris pallida and dry papyrus.'
  },
  {
    id: 'jasmin-imperiale',
    name: 'Jasmin Impériale',
    price: 128.00,
    category: 'Floral',
    bestseller: false,
    notes: 'Grasse jasmine, tuberose, benzoin',
    volume: '100 ml / 3.4 fl. oz.',
    image: 'noire-luxe-salon.png',
    description: 'Intoxicating white florals harvested at twilight, softened by warm Siamese benzoin tears.'
  },
  {
    id: 'cedrat-or',
    name: 'Cédrat d’Or',
    price: 118.00,
    category: 'Citrus',
    bestseller: false,
    notes: 'Corsican citron, mandarin, white cedar',
    volume: '100 ml / 3.4 fl. oz.',
    image: 'noire-luxe-patisserie.png',
    description: 'Sparkling golden citron peel balanced by crushed aromatic citrus leaves and crisp white wood.'
  }
];

const JOURNAL_ARTICLES = [
  {
    category: 'RITUALS • 4 MIN READ',
    title: 'The Art of Scent Layering: Pairing Oud with Rose',
    image: 'bgexec_4h80n19cqv9qva8sc26eknzfbt.jpg',
    body: 'In haute parfumerie, layering is the secret to crafting a signature that belongs exclusively to you. Begin by misting Oud Majesty onto warm pulse points—wrists and the base of the throat—allowing its smoked agarwood and leather facets to anchor on the skin. Thirty seconds later, veil the same areas with Rose Élégance. The dewy Grasse May rose softens the intensity of the oud while the dark wood gives the petals luminous longevity into the evening.'
  },
  {
    category: 'INGREDIENTS • 5 MIN READ',
    title: 'Black Gold: Inside Our Madagascar Vanilla Curing',
    image: 'bgexec_3j9hphgxgh8wnbm4wv5fc9zw2w.jpg',
    body: 'Unlike synthetic vanillin, hand-cured Bourbon vanilla pods from Madagascar undergo an eight-month sun-sweating and oak-conditioning ritual. This patient transformation unlocks over two hundred aromatic compounds—leathery, balsamic, and subtly spiced—that form the warm, enveloping heart of Vanilla Dream.'
  },
  {
    category: 'PRESERVATION • 3 MIN READ',
    title: 'How to Store & Care for Your Extrait Flacons',
    image: 'bgexec_5m4ved0rg68qnr8n535c48a42j.jpg',
    body: 'Because NOIRÉ fragrances contain 22% natural botanical oils, they continue to mature gracefully over time when protected from ultraviolet light and sudden temperature shifts. Keep your architectural crystal flacon inside its obsidian coffret or on a shaded vanity shelf away from direct sunlight.'
  }
];

const ROUTE_SEO_META = {
  home: {
    title: 'NOIRÉ Fragrances | Luxury Perfume Collection — A Scent of Elegance',
    description: 'Discover NOIRÉ Fragrances — artisanal haute parfumerie crafted in Grasse and Paris. Explore Rose Élégance, Oud Majesty, and Vanilla Dream.'
  },
  shop: {
    title: 'Shop Complete Collection | NOIRÉ Fragrances — Haute Parfumerie',
    description: 'Browse our complete collection of 22% extraits de parfum across Floral, Woody, Citrus, and Oriental scent families.'
  },
  story: {
    title: 'Our Story & Heritage | Maison NOIRÉ Paris — Grasse',
    description: 'Explore the savoir-faire behind Maison NOIRÉ: single-origin botanical harvests, 90-day slow maceration, and hand-finished crystal flacons.'
  },
  journal: {
    title: 'Le Journal Olfactif | Scent Layering & Fragrance Essays — NOIRÉ',
    description: 'Read editorial essays on scent layering rituals, Madagascar vanilla curing, and caring for your extrait de parfum flacons.'
  },
  contact: {
    title: 'Client Concierge & Flagship Salon | Maison NOIRÉ Paris',
    description: 'Contact Maison NOIRÉ Paris at 18 Place Vendôme for bespoke fragrance consultations, private appointments, and order assistance.'
  },
  auth: {
    title: 'Privé Member Account | NOIRÉ Fragrances',
    description: 'Sign in or create your NOIRÉ Privé account to manage your scent wardrobe and encrypted card vault.'
  },
  terms: {
    title: 'Terms & Conditions | Maison NOIRÉ Fragrances',
    description: 'Read the Terms & Conditions governing artisanal fragrance purchases, international courier shipping, and returns at Maison NOIRÉ.'
  },
  privacy: {
    title: 'Privacy Policy & GDPR Charter | Maison NOIRÉ Fragrances',
    description: 'Learn how Maison NOIRÉ safeguards your personal data, olfactory preferences, and encrypted payment details under GDPR.'
  }
};

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

const state = {
  route: 'home',
  favorites: safeReadStorage('noire_favorites', ['rose-elegance']),
  cart: safeReadStorage('noire_cart', []),
  savedCards: safeReadStorage('noire_saved_cards', []),
  promoApplied: false,
  activeCategory: 'All',
  sortBy: 'featured',
  searchQuery: '',
  user: safeReadStorage('noire_user', null)
};

function saveState() {
  try {
    localStorage.setItem('noire_favorites', JSON.stringify(state.favorites));
    localStorage.setItem('noire_cart', JSON.stringify(state.cart));
    localStorage.setItem('noire_saved_cards', JSON.stringify(state.savedCards));
    localStorage.setItem('noire_user', JSON.stringify(state.user));
  } catch (e) {
    // Storage quota or private mode fallback
  }
}

function getCartTotals() {
  const rawSubtotal = state.cart.reduce((sum, entry) => {
    const p = PRODUCTS.find(item => item.id === entry.id);
    return sum + (p ? p.price * entry.qty : 0);
  }, 0);
  const finalTotal = state.promoApplied ? rawSubtotal * 0.7 : rawSubtotal;
  return { rawSubtotal, finalTotal };
}

function createProductCardHTML(product, delayIndex = 0) {
  const isFav = state.favorites.includes(product.id);
  const delayClass = delayIndex === 1 ? 'reveal-delay-1' : delayIndex === 2 ? 'reveal-delay-2' : delayIndex === 3 ? 'reveal-delay-3' : '';

  return `
    <article class="group flex flex-col bg-[#FCF9F5] arch-frame overflow-hidden border border-charcoal/[0.06] shadow-cardSoft hover:shadow-luxuryHover hover:-translate-y-1 transition-all duration-500 reveal-section is-visible ${delayClass}">
      <div class="relative w-full aspect-[3/3.8] overflow-hidden bg-sand/60">
        <img 
          src="${product.image}" 
          alt="${product.name}"
          loading="lazy"
          onclick="openProductQuickView('${product.id}')"
          class="w-full h-full object-cover object-center cursor-pointer transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div class="p-5 sm:p-6 bg-[#FCF9F5] flex-1 flex flex-col justify-between gap-4">
        <div class="cursor-pointer" onclick="openProductQuickView('${product.id}')">
          <span class="block text-[9px] font-semibold tracking-[0.24em] uppercase text-goldDeep mb-1.5">
            ${product.category}
          </span>
          <h3 class="font-serif text-[22px] leading-snug text-noir font-medium group-hover:text-goldDeep transition-colors">
            ${product.name}
          </h3>
          <p class="text-[11px] text-muted mt-1 leading-relaxed line-clamp-1">
            ${product.notes}
          </p>
        </div>

        <div class="pt-3 border-t border-charcoal/[0.08] flex items-center justify-between gap-2">
          <p class="text-sm font-semibold tracking-wide text-noir">
            $${product.price.toFixed(2)}
          </p>

          <div class="flex items-center gap-2">
            <button 
              type="button" 
              onclick="toggleFavorite('${product.id}', event)"
              aria-label="Save ${product.name} to favorites"
              class="w-9 h-9 rounded-full border transition-all duration-300 flex items-center justify-center shrink-0
                ${isFav 
                  ? 'bg-noir text-champagne border-noir' 
                  : 'border-charcoal/15 bg-white text-charcoal hover:bg-sand/70'
                }"
            >
              <svg class="w-3.5 h-3.5" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.8 4.8 7.2 4.8c2 0 3.7 1.1 4.8 2.7 1.1-1.6 2.8-2.7 4.8-2.7 3.4 0 5.6 3.2 4.4 6.5-1.7 4.5-9.2 9.2-9.2 9.2z" />
              </svg>
            </button>

            <button 
              type="button" 
              onclick="addToCart('${product.id}')"
              aria-label="Add ${product.name} to bag"
              class="w-9 h-9 rounded-full border border-charcoal/15 bg-white text-charcoal flex items-center justify-center shrink-0 hover:bg-noir hover:text-alabaster hover:border-noir transition-all duration-300 shadow-2xs"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 7.5h12l1 12.5H5L6 7.5z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 7.5V6a3 3 0 016 0v1.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderBestSellers() {
  const container = document.getElementById('bestsellers-grid-cards');
  if (!container) return;
  const bestsellers = PRODUCTS.filter(p => p.bestseller);
  container.innerHTML = bestsellers.map((p, idx) => createProductCardHTML(p, idx + 1)).join('');
}

function renderShopCatalog() {
  const container = document.getElementById('shop-catalog-grid');
  if (!container) return;
  let filtered = [...PRODUCTS];

  if (state.activeCategory !== 'All') {
    filtered = filtered.filter(p => p.category === state.activeCategory);
  }

  if (state.searchQuery.trim() !== '') {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.notes.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q)
    );
  }

  if (state.sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (state.sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (state.sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-16 space-y-3">
        <p class="font-serif text-2xl text-noir">No Fragrances Matched Your Selection</p>
        <p class="text-xs text-muted">Try clearing your search or selecting another olfactory family.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((p, idx) => createProductCardHTML(p, idx % 4)).join('');
}

function renderSavedCards() {
  const section = document.getElementById('saved-cards-section');
  const list = document.getElementById('saved-cards-list');
  if (!section || !list) return;

  if (state.savedCards.length === 0) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  list.innerHTML = state.savedCards.map((card, index) => `
    <div class="flex items-center justify-between p-3.5 rounded-2xl bg-[#FCF9F5] border border-charcoal/15 hover:border-goldDeep transition">
      <button type="button" onclick="selectSavedCard(${index})" class="flex items-center gap-3 text-left flex-1">
        <div class="w-9 h-6 rounded bg-noir text-champagne text-[9px] font-bold flex items-center justify-center tracking-wider">
          ${card.brand}
        </div>
        <div>
          <span class="text-xs font-semibold text-noir block">•••• •••• •••• ${card.last4}</span>
          <span class="text-[10px] text-muted uppercase">${card.holder} • Exp ${card.expiry}</span>
        </div>
      </button>
      <button type="button" onclick="removeSavedCard(${index})" aria-label="Remove saved card" class="text-xs text-muted hover:text-noir px-2">
        &times;
      </button>
    </div>
  `).join('');
}

function selectSavedCard(index) {
  const card = state.savedCards[index];
  if (!card) return;
  const holderInput = document.getElementById('card-input-holder');
  const numInput = document.getElementById('card-input-number');
  const expInput = document.getElementById('card-input-expiry');
  const cvvInput = document.getElementById('card-input-cvv');

  if (holderInput) holderInput.value = card.holder;
  if (numInput) numInput.value = `•••• •••• •••• ${card.last4}`;
  if (expInput) expInput.value = card.expiry;
  if (cvvInput) cvvInput.value = '888';

  const previewHolder = document.getElementById('card-preview-holder');
  const previewNum = document.getElementById('card-preview-number');
  const previewExp = document.getElementById('card-preview-expiry');
  const brandLabel = document.getElementById('card-brand-label');

  if (previewHolder) previewHolder.textContent = card.holder;
  if (previewNum) previewNum.textContent = `•••• •••• •••• ${card.last4}`;
  if (previewExp) previewExp.textContent = card.expiry;
  if (brandLabel) brandLabel.textContent = card.brand;

  showToast(`Selected saved card ending in ${card.last4}`);
}

function removeSavedCard(index) {
  state.savedCards.splice(index, 1);
  saveState();
  renderSavedCards();
  showToast('Card removed from vault');
}

function updateBadgesAndDrawers() {
  const cartBadge = document.getElementById('cart-badge');
  const totalCartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartBadge) cartBadge.textContent = totalCartQty;

  const wishBadge = document.getElementById('wishlist-badge');
  if (wishBadge) wishBadge.textContent = state.favorites.length;

  const wishContainer = document.getElementById('wishlist-items-container');
  if (wishContainer) {
    if (state.favorites.length === 0) {
      wishContainer.innerHTML = `
        <div class="text-center py-14 space-y-3">
          <p class="font-serif text-2xl text-noir">Your Scent Wardrobe is Empty</p>
          <p class="text-xs text-muted max-w-xs mx-auto">Tap the heart icon on any fragrance to curate your personal collection.</p>
        </div>
      `;
    } else {
      wishContainer.innerHTML = state.favorites.map(id => {
        const p = PRODUCTS.find(item => item.id === id);
        if (!p) return '';
        return `
          <div class="flex items-center gap-4 bg-[#FCF9F5] p-4 rounded-2xl border border-charcoal/[0.07] shadow-2xs">
            <img src="${p.image}" alt="${p.name}" class="w-16 h-22 object-cover rounded-t-full rounded-b-lg shrink-0" />
            <div class="flex-1 min-w-0">
              <span class="text-[9px] font-semibold tracking-[0.22em] uppercase text-goldDeep block">${p.category}</span>
              <h4 class="font-serif text-xl text-noir truncate">${p.name}</h4>
              <p class="text-[11px] text-muted truncate">${p.notes}</p>
              <span class="text-xs font-semibold text-noir mt-1 block">$${p.price.toFixed(2)}</span>
              <div class="mt-2.5 flex items-center gap-4">
                <button type="button" onclick="addToCart('${p.id}')" class="text-[10px] font-semibold uppercase tracking-[0.18em] text-noir bg-sand/80 hover:bg-noir hover:text-alabaster px-3 py-1.5 rounded-full transition">Move to Bag</button>
                <button type="button" onclick="toggleFavorite('${p.id}')" class="text-[10px] uppercase tracking-wider text-muted hover:text-noir">Remove</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  const cartContainer = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  const finalAmountEl = document.getElementById('checkout-final-amount');
  const { rawSubtotal, finalTotal } = getCartTotals();

  const progressBar = document.getElementById('shipping-progress-bar');
  const progressText = document.getElementById('shipping-progress-text');
  const pct = Math.min(100, (finalTotal / 150) * 100);
  if (progressBar) progressBar.style.width = `${pct}%`;
  if (progressText) {
    if (finalTotal >= 150) {
      progressText.textContent = 'Complimentary Parisian Express Delivery Unlocked';
    } else {
      const diff = (150 - finalTotal).toFixed(2);
      progressText.textContent = `Add $${diff} for complimentary Express Delivery`;
    }
  }

  if (cartContainer) {
    if (state.cart.length === 0) {
      cartContainer.innerHTML = `
        <div class="text-center py-14 space-y-3">
          <p class="font-serif text-2xl text-noir">Your Shopping Bag is Empty</p>
          <p class="text-xs text-muted max-w-xs mx-auto">Explore our Grasse extraits de parfum and select your signature scent.</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = '$0.00';
      if (finalAmountEl) finalAmountEl.textContent = '$0.00';
    } else {
      cartContainer.innerHTML = state.cart.map(entry => {
        const p = PRODUCTS.find(item => item.id === entry.id);
        if (!p) return '';
        return `
          <div class="flex items-center gap-4 bg-[#FCF9F5] p-4 rounded-2xl border border-charcoal/[0.07]">
            <img src="${p.image}" alt="${p.name}" class="w-16 h-22 object-cover rounded-t-full rounded-b-lg shrink-0" />
            <div class="flex-1 min-w-0">
              <span class="text-[9px] font-semibold tracking-[0.22em] uppercase text-goldDeep block">${p.category}</span>
              <h4 class="font-serif text-xl text-noir truncate">${p.name}</h4>
              <span class="text-xs text-muted block">$${p.price.toFixed(2)} • 100ml</span>
              <div class="mt-2.5 flex items-center gap-3">
                <button type="button" onclick="updateCartQty('${p.id}', -1)" class="w-6 h-6 rounded-full border border-charcoal/20 text-xs flex items-center justify-center hover:bg-sand">-</button>
                <span class="text-xs font-semibold">${entry.qty}</span>
                <button type="button" onclick="updateCartQty('${p.id}', 1)" class="w-6 h-6 rounded-full border border-charcoal/20 text-xs flex items-center justify-center hover:bg-sand">+</button>
              </div>
            </div>
            <button type="button" onclick="removeFromCart('${p.id}')" class="text-sm text-muted hover:text-noir px-2">&times;</button>
          </div>
        `;
      }).join('');

      if (subtotalEl) {
        subtotalEl.innerHTML = state.promoApplied 
          ? `<span class="text-xs line-through text-muted mr-2">$${rawSubtotal.toFixed(2)}</span>$${finalTotal.toFixed(2)}`
          : `$${finalTotal.toFixed(2)}`;
      }
      if (finalAmountEl) finalAmountEl.textContent = `$${finalTotal.toFixed(2)}`;
    }
  }
  renderSavedCards();
}

function updateAuthUI() {
  const dot = document.getElementById('user-auth-dot');
  const dashboard = document.getElementById('auth-member-dashboard');
  const formsWrapper = document.getElementById('auth-forms-wrapper');
  const welcomeHeading = document.getElementById('member-welcome-heading');

  if (state.user) {
    if (dot) dot.classList.remove('hidden');
    if (dashboard) dashboard.classList.remove('hidden');
    if (formsWrapper) formsWrapper.classList.add('hidden');
    if (welcomeHeading) welcomeHeading.textContent = `Welcome back, ${state.user.name || 'Guest'}`;
  } else {
    if (dot) dot.classList.add('hidden');
    if (dashboard) dashboard.classList.add('hidden');
    if (formsWrapper) formsWrapper.classList.remove('hidden');
  }
}

function switchCartStep(step) {
  const stepBag = document.getElementById('cart-step-bag');
  const stepCheckout = document.getElementById('cart-step-checkout');
  const eyebrow = document.getElementById('cart-drawer-eyebrow');
  const title = document.getElementById('cart-drawer-title');

  if (!stepBag || !stepCheckout) return;

  if (step === 'checkout') {
    if (state.cart.length === 0) {
      showToast('Your shopping bag is empty.');
      return;
    }
    stepBag.classList.add('hidden');
    stepCheckout.classList.remove('hidden');
    if (eyebrow) eyebrow.textContent = 'ENCRYPTED PAYMENT & CARD VAULT';
    if (title) title.textContent = 'Boutique Checkout';
  } else {
    stepCheckout.classList.add('hidden');
    stepBag.classList.remove('hidden');
    if (eyebrow) eyebrow.textContent = 'YOUR SELECTION';
    if (title) title.textContent = 'Shopping Bag';
  }
}

function toggleFavorite(productId, event) {
  if (event) event.stopPropagation();
  const idx = state.favorites.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);
  if (idx === -1) {
    state.favorites.push(productId);
    showToast(`${product ? product.name : 'Fragrance'} added to Favorites`);
  } else {
    state.favorites.splice(idx, 1);
    showToast('Removed from Favorites');
  }
  saveState();
  renderBestSellers();
  renderShopCatalog();
  updateBadgesAndDrawers();
}

function addToCart(productId) {
  const existing = state.cart.find(item => item.id === productId);
  const product = PRODUCTS.find(p => p.id === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: productId, qty: 1 });
  saveState();
  updateBadgesAndDrawers();
  showToast(`${product ? product.name : 'Perfume'} added to Shopping Bag`);
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(entry => entry.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(entry => entry.id !== productId);
  saveState();
  updateBadgesAndDrawers();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(entry => entry.id !== productId);
  saveState();
  updateBadgesAndDrawers();
}

function openProductQuickView(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;
  const modal = document.getElementById('editorial-modal');
  const content = document.getElementById('editorial-modal-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
      <div class="sm:col-span-5">
        <img src="${p.image}" alt="${p.name}" class="w-full h-64 object-cover arch-frame shadow-md" />
      </div>
      <div class="sm:col-span-7 space-y-3">
        <span class="text-[10px] font-semibold tracking-[0.25em] uppercase text-goldDeep">${p.category} • EAU DE PARFUM</span>
        <h3 class="font-serif text-3xl text-noir">${p.name}</h3>
        <p class="text-lg font-medium text-charcoal">$${p.price.toFixed(2)} <span class="text-xs text-muted font-normal">/ ${p.volume}</span></p>
        <p class="text-xs text-muted leading-relaxed">${p.description}</p>
        <div class="pt-3 flex items-center gap-3">
          <button type="button" onclick="addToCart('${p.id}'); closeModal();" class="flex-1 bg-noir text-alabaster py-3 rounded-full text-xs font-medium tracking-wider hover:bg-charcoal transition">Add to Bag</button>
          <button type="button" onclick="toggleFavorite('${p.id}')" class="px-4 py-3 rounded-full border border-charcoal/20 text-xs hover:bg-sand transition">♥</button>
        </div>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function openJournalArticle(index) {
  const article = JOURNAL_ARTICLES[index];
  if (!article) return;
  const modal = document.getElementById('editorial-modal');
  const content = document.getElementById('editorial-modal-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="space-y-5">
      <img src="${article.image}" alt="${article.title}" class="w-full h-56 object-cover rounded-2xl" />
      <div>
        <span class="text-[10px] font-semibold tracking-[0.26em] uppercase text-goldDeep">${article.category}</span>
        <h3 class="font-serif text-3xl text-noir mt-1 leading-tight">${article.title}</h3>
      </div>
      <p class="text-sm text-charcoal/85 leading-[1.85]">${article.body}</p>
    </div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  const modal = document.getElementById('editorial-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('luxury-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 3000);
}

function updateSEOForRoute(route) {
  const seo = ROUTE_SEO_META[route] || ROUTE_SEO_META.home;
  document.title = seo.title;
  const descTag = document.querySelector('meta[name="description"]');
  if (descTag) descTag.setAttribute('content', seo.description);
}

function navigateTo(route) {
  const validRoutes = ['home', 'shop', 'story', 'journal', 'contact', 'auth', 'terms', 'privacy'];
  const target = validRoutes.includes(route) ? route : 'home';
  state.route = target;

  document.querySelectorAll('.page-view').forEach(el => el.classList.add('hidden'));
  const activePage = document.getElementById(`page-${target}`);
  if (activePage) activePage.classList.remove('hidden');

  document.querySelectorAll('.nav-link-editorial').forEach(link => {
    if (link.dataset.route === target) link.classList.add('active', 'text-charcoal');
    else link.classList.remove('active');
  });

  updateSEOForRoute(target);
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileDrawer) mobileDrawer.classList.add('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(observeRevealSections, 60);
}

function updateFilterTabUI() {
  document.querySelectorAll('.shop-filter-btn').forEach(btn => {
    if (btn.dataset.filter === state.activeCategory) {
      btn.classList.add('bg-noir', 'text-alabaster');
      btn.classList.remove('bg-sand/70', 'text-charcoal');
    } else {
      btn.classList.remove('bg-noir', 'text-alabaster');
      btn.classList.add('bg-sand/70', 'text-charcoal');
    }
  });
}

function observeRevealSections() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-section').forEach(s => s.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal-section').forEach(section => observer.observe(section));
}

function handleScrollEffects() {
  const header = document.getElementById('main-header');
  const scrollTopBtn = document.getElementById('btn-scroll-top');

  if (header) {
    if (window.scrollY > 30) header.classList.add('shadow-sm');
    else header.classList.remove('shadow-sm');
  }

  if (scrollTopBtn) {
    if (window.scrollY > 320) {
      scrollTopBtn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
      scrollTopBtn.classList.add('opacity-100', 'translate-y-0');
    } else {
      scrollTopBtn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
      scrollTopBtn.classList.remove('opacity-100', 'translate-y-0');
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  renderBestSellers();
  renderShopCatalog();
  updateBadgesAndDrawers();
  updateAuthUI();
  observeRevealSections();

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) navigateTo(initialHash);

  window.addEventListener('hashchange', () => {
    const route = window.location.hash.replace('#', '') || 'home';
    if (route !== state.route) navigateTo(route);
  });

  document.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const route = el.dataset.route;
      window.location.hash = route;
      navigateTo(route);
    });
  });

  document.querySelectorAll('.category-jump-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.categoryFilter;
      updateFilterTabUI();
      renderShopCatalog();
      window.location.hash = 'shop';
      navigateTo('shop');
    });
  });

  document.querySelectorAll('.shop-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.filter;
      updateFilterTabUI();
      renderShopCatalog();
    });
  });

  const sortSelect = document.getElementById('shop-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderShopCatalog();
    });
  }

  const searchPanel = document.getElementById('search-bar-panel');
  const searchInput = document.getElementById('global-search-input');
  const searchToggle = document.getElementById('btn-search-toggle');
  const searchClose = document.getElementById('btn-search-close');

  if (searchToggle && searchPanel && searchInput) {
    searchToggle.addEventListener('click', () => {
      searchPanel.classList.toggle('hidden');
      if (!searchPanel.classList.contains('hidden')) searchInput.focus();
    });
  }
  if (searchClose && searchPanel) {
    searchClose.addEventListener('click', () => searchPanel.classList.add('hidden'));
  }
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      if (state.route !== 'shop') navigateTo('shop');
      renderShopCatalog();
    });
  }

  const mobileMenuBtn = document.getElementById('btn-mobile-menu');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });
  }

  const scrollTopBtn = document.getElementById('btn-scroll-top');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
  window.addEventListener('scroll', handleScrollEffects, { passive: true });

  const claimOfferBtn = document.getElementById('btn-claim-offer');
  if (claimOfferBtn) {
    claimOfferBtn.addEventListener('click', () => {
      state.promoApplied = true;
      updateBadgesAndDrawers();
      showToast('30% OFF Privilege Code NOIRE30 Activated!');
      window.location.hash = 'shop';
      navigateTo('shop');
    });
  }

  const cartDrawer = document.getElementById('cart-drawer-backdrop');
  const wishDrawer = document.getElementById('wishlist-drawer-backdrop');

  document.getElementById('btn-cart-toggle')?.addEventListener('click', () => {
    switchCartStep('bag');
    cartDrawer?.classList.remove('hidden');
  });
  document.getElementById('btn-close-cart')?.addEventListener('click', () => cartDrawer?.classList.add('hidden'));
  document.getElementById('btn-wishlist-toggle')?.addEventListener('click', () => wishDrawer?.classList.remove('hidden'));
  document.getElementById('btn-close-wishlist')?.addEventListener('click', () => wishDrawer?.classList.add('hidden'));

  document.getElementById('btn-move-all-to-bag')?.addEventListener('click', () => {
    if (state.favorites.length === 0) return showToast('Your favorites list is empty.');
    state.favorites.forEach(id => {
      const existing = state.cart.find(item => item.id === id);
      if (existing) existing.qty += 1;
      else state.cart.push({ id, qty: 1 });
    });
    saveState();
    updateBadgesAndDrawers();
    wishDrawer?.classList.add('hidden');
    switchCartStep('bag');
    cartDrawer?.classList.remove('hidden');
    showToast('All favorites moved to your Shopping Bag');
  });

  document.getElementById('btn-apply-promo')?.addEventListener('click', () => {
    state.promoApplied = true;
    updateBadgesAndDrawers();
    showToast('30% Discount Applied (NOIRE30)');
  });

  document.getElementById('btn-proceed-checkout')?.addEventListener('click', () => switchCartStep('checkout'));
  document.getElementById('btn-back-to-bag')?.addEventListener('click', () => switchCartStep('bag'));

  const cardNumInput = document.getElementById('card-input-number');
  const cardHolderInput = document.getElementById('card-input-holder');
  const cardExpiryInput = document.getElementById('card-input-expiry');

  if (cardNumInput) {
    cardNumInput.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '').substring(0, 16);
      let formatted = digits.replace(/(.{4})/g, '$1 ').trim();
      e.target.value = formatted;
      const preview = document.getElementById('card-preview-number');
      if (preview) preview.textContent = formatted || '•••• •••• •••• ••••';
      const brand = digits.startsWith('4') ? 'VISA' : digits.startsWith('5') ? 'MASTERCARD' : digits.startsWith('3') ? 'AMEX' : 'PRIVÉ CARD';
      const brandEl = document.getElementById('card-brand-label');
      if (brandEl) brandEl.textContent = brand;
    });
  }

  if (cardHolderInput) {
    cardHolderInput.addEventListener('input', (e) => {
      const preview = document.getElementById('card-preview-holder');
      if (preview) preview.textContent = e.target.value.toUpperCase() || 'CAMILLE LAURENT';
    });
  }

  if (cardExpiryInput) {
    cardExpiryInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '').substring(0, 4);
      if (val.length >= 3) val = val.slice(0, 2) + '/' + val.slice(2);
      e.target.value = val;
      const preview = document.getElementById('card-preview-expiry');
      if (preview) preview.textContent = val || 'MM/YY';
    });
  }

  const checkoutForm = document.getElementById('checkout-payment-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawNum = (cardNumInput?.value || '').replace(/\s+/g, '');
      const last4 = rawNum.slice(-4) || '8890';
      const holder = (cardHolderInput?.value || '').trim().toUpperCase() || 'CAMILLE LAURENT';
      const expiry = (cardExpiryInput?.value || '').trim() || '09/29';
      const brand = document.getElementById('card-brand-label')?.textContent || 'VISA';
      const shouldBind = document.getElementById('bind-card-checkbox')?.checked;

      if (shouldBind && !state.savedCards.some(c => c.last4 === last4)) {
        state.savedCards.push({ last4, holder, expiry, brand });
      }

      state.cart = [];
      saveState();
      updateBadgesAndDrawers();
      switchCartStep('bag');
      cartDrawer?.classList.add('hidden');
      showToast(shouldBind
        ? `Order confirmed! Card •••• ${last4} linked to your NOIRÉ account.`
        : 'Order confirmed! Thank you for choosing Maison NOIRÉ.'
      );
    });
  }

  // Auth Tabs & Forms
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (tabLogin && tabRegister && loginForm && registerForm) {
    tabLogin.addEventListener('click', () => {
      loginForm.classList.remove('hidden');
      registerForm.classList.add('hidden');
      tabLogin.classList.add('text-noir', 'border-b-2', 'border-noir');
      tabLogin.classList.remove('text-muted');
      tabRegister.classList.remove('text-noir', 'border-b-2', 'border-noir');
      tabRegister.classList.add('text-muted');
    });

    tabRegister.addEventListener('click', () => {
      registerForm.classList.remove('hidden');
      loginForm.classList.add('hidden');
      tabRegister.classList.add('text-noir', 'border-b-2', 'border-noir');
      tabRegister.classList.remove('text-muted');
      tabLogin.classList.remove('text-noir', 'border-b-2', 'border-noir');
      tabLogin.classList.add('text-muted');
    });
  }

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email')?.value || '';
    const name = email.split('@')[0] || 'Member';
    state.user = { name, email };
    saveState();
    updateAuthUI();
    showToast(`Welcome back to Maison NOIRÉ, ${name}`);
  });

  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name')?.value || 'Member';
    const email = document.getElementById('reg-email')?.value || '';
    state.user = { name, email };
    saveState();
    updateAuthUI();
    showToast(`Privé account created for ${name}`);
  });

  document.getElementById('btn-logout')?.addEventListener('click', () => {
    state.user = null;
    saveState();
    updateAuthUI();
    showToast('Signed out of your account');
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('contact-feedback')?.classList.remove('hidden');
      contactForm.reset();
      showToast('Inquiry sent to Maison NOIRÉ Concierge');
    });
  }

  document.getElementById('btn-close-modal')?.addEventListener('click', closeModal);
  document.getElementById('footer-newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Welcome to the NOIRÉ Fragrance Letter');
  });
});