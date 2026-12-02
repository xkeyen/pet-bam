/**
 * ============================================================
 * BAMBI BOUTIQUE — LÓGICA INTERACTIVA DE TIENDA Y WHATSAPP
 * ============================================================
 * Vanilla JS puro (ES6+), sin frameworks ni dependencias.
 * Incluye: catálogo filtrable, búsqueda, vista rápida, variantes,
 * favoritos persistentes, carrito persistente y checkout por WhatsApp.
 */
(function () {
  "use strict";

  const CONFIG = window.BAMBI_CONFIG || {};
  const PRODUCTS = window.BAMBI_PRODUCTS || [];

  const STORAGE_KEYS = {
    CART: "bambi_boutique_cart_v1",
    WISHLIST: "bambi_boutique_wishlist_v1",
    CUSTOMER: "bambi_boutique_customer_v1"
  };

  // Iconos SVG minimalistas por categoría
  const CATEGORY_ICONS = {
    Paseo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M12 11v4"/></svg>`,
    Descanso: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    Alimentación: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15h18l-2 5H5l-2-5z"/><path d="M7 15a5 5 0 0 1 10 0"/></svg>`,
    Juguetes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6c4.2 3.2 8.6 3.2 12.8 0"/><path d="M5.6 18.4c4.2-3.2 8.6-3.2 12.8 0"/></svg>`,
    Cuidado: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    Accesorios: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  };

  // Estado reactivo de la aplicación
  const state = {
    category: "Todos",
    search: "",
    sort: "featured",
    onlyWishlist: false,
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    selectedVariants: {}, // { [productId]: variantString }
    modalProductId: null,
    modalVariant: null,
    modalQty: 1,
    lastWhatsAppUrl: "",
    lastWhatsAppMessage: ""
  };

  // Inicializar variante por defecto para cada producto
  PRODUCTS.forEach((p) => {
    state.selectedVariants[p.id] = p.variants[0];
  });

  // Referencias al DOM
  const el = {
    announcementText: document.getElementById("announcement-text"),
    categoryCards: document.getElementById("category-cards"),
    filterPills: document.getElementById("filter-pills"),
    productGrid: document.getElementById("product-grid"),
    emptyCatalog: document.getElementById("empty-catalog"),
    resultsCounter: document.getElementById("results-counter"),
    searchInput: document.getElementById("search-input"),
    sortSelect: document.getElementById("sort-select"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    viewAllCatLink: document.getElementById("view-all-cat-link"),
    wishlistNavBtn: document.getElementById("wishlist-filter-nav"),
    wishlistCountBadge: document.getElementById("wishlist-count-badge"),

    // Mobile menu
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileNav: document.getElementById("mobile-nav"),

    // Cart Drawer
    openCartBtn: document.getElementById("open-cart-btn"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    cartBackdrop: document.getElementById("cart-backdrop"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartCount: document.getElementById("cart-count"),
    cartItemsSubtitle: document.getElementById("cart-items-subtitle"),
    cartItems: document.getElementById("cart-items"),
    cartEmpty: document.getElementById("cart-empty"),
    cartBrowseBtn: document.getElementById("cart-browse-btn"),
    cartCustomerForm: document.getElementById("cart-customer-form"),
    cartFooter: document.getElementById("cart-footer"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartShipping: document.getElementById("cart-shipping"),
    cartTotal: document.getElementById("cart-total"),
    shippingMeterText: document.getElementById("shipping-meter-text"),
    shippingBarFill: document.getElementById("shipping-bar-fill"),
    whatsappCheckoutBtn: document.getElementById("whatsapp-checkout-btn"),
    clearCartBtn: document.getElementById("clear-cart-btn"),

    // Customer inputs
    custName: document.getElementById("cust-name"),
    custPet: document.getElementById("cust-pet"),
    custDelivery: document.getElementById("cust-delivery"),
    custAddress: document.getElementById("cust-address"),
    custNotes: document.getElementById("cust-notes"),

    // Product Quick View Modal
    productModalBackdrop: document.getElementById("product-modal-backdrop"),
    closeProductModal: document.getElementById("close-product-modal"),
    modalImg: document.getElementById("modal-product-img"),
    modalBadge: document.getElementById("modal-product-badge"),
    modalCategory: document.getElementById("modal-product-category"),
    modalRating: document.getElementById("modal-product-rating"),
    modalTitle: document.getElementById("modal-product-title"),
    modalPrice: document.getElementById("modal-product-price"),
    modalOriginalPrice: document.getElementById("modal-product-original-price"),
    modalDesc: document.getElementById("modal-product-desc"),
    modalHighlights: document.getElementById("modal-product-highlights"),
    modalVariantLabel: document.getElementById("modal-variant-label"),
    modalVariantOptions: document.getElementById("modal-variant-options"),
    modalQtyDec: document.getElementById("modal-qty-dec"),
    modalQtyInc: document.getElementById("modal-qty-inc"),
    modalQtyValue: document.getElementById("modal-qty-value"),
    modalAddCartBtn: document.getElementById("modal-add-cart-btn"),
    modalBuyWaBtn: document.getElementById("modal-buy-wa-btn"),

    // Checkout Confirmation Modal
    checkoutModalBackdrop: document.getElementById("checkout-modal-backdrop"),
    closeCheckoutModal: document.getElementById("close-checkout-modal"),
    orderPreviewText: document.getElementById("order-preview-text"),
    reopenWaLink: document.getElementById("reopen-wa-link"),
    copyOrderBtn: document.getElementById("copy-order-btn"),

    // Direct WA & Footer
    directWaBtn: document.getElementById("direct-whatsapp-btn"),
    floatingWaBtn: document.getElementById("floating-wa-btn"),
    clubForm: document.getElementById("club-form"),
    footerHours: document.getElementById("footer-hours"),
    footerCity: document.getElementById("footer-city"),
    footerEmail: document.getElementById("footer-email"),
    footerIg: document.getElementById("footer-ig"),
    footerYear: document.getElementById("footer-year"),
    toastContainer: document.getElementById("toast-container")
  };

  /* ========================================================================
     UTILIDADES
     ======================================================================== */
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignora si el navegador bloquea storage en modo privado estricto
    }
  }

  function formatPrice(amount) {
    const symbol = CONFIG.currencySymbol ?? "$";
    const decimals = CONFIG.decimals ?? 2;
    return `${symbol}${Number(amount).toFixed(decimals)}`;
  }

  function getWhatsAppBaseUrl(message) {
    const cleanPhone = String(CONFIG.whatsappNumber || "").replace(/[^\d]/g, "");
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 220ms ease";
      setTimeout(() => toast.remove(), 240);
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCategories() {
    const map = new Map();
    PRODUCTS.forEach((p) => {
      map.set(p.category, (map.get(p.category) || 0) + 1);
    });
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }

  function hydrateBrandCopy() {
    if (el.announcementText) {
      el.announcementText.innerHTML = `En pedidos superiores a <strong>${formatPrice(
        CONFIG.freeShippingThreshold
      )}</strong> · Compra fácil y atención directa por WhatsApp`;
    }
    if (el.footerHours && CONFIG.storeHours) el.footerHours.textContent = CONFIG.storeHours;
    if (el.footerCity && CONFIG.cityLabel) el.footerCity.textContent = CONFIG.cityLabel;
    if (el.footerEmail && CONFIG.contactEmail) el.footerEmail.textContent = CONFIG.contactEmail;
    if (el.footerIg && CONFIG.instagramHandle) el.footerIg.textContent = CONFIG.instagramHandle;
    if (el.footerYear) el.footerYear.textContent = String(new Date().getFullYear());

    // Restaurar datos del cliente guardados previamente
    const savedCustomer = loadStorage(STORAGE_KEYS.CUSTOMER, {});
    if (savedCustomer.name) el.custName.value = savedCustomer.name;
    if (savedCustomer.pet) el.custPet.value = savedCustomer.pet;
    if (savedCustomer.delivery) el.custDelivery.value = savedCustomer.delivery;
    if (savedCustomer.address) el.custAddress.value = savedCustomer.address;
    if (savedCustomer.notes) el.custNotes.value = savedCustomer.notes;
  }

  /* ========================================================================
     RENDER DE CATEGORÍAS Y FILTROS
     ======================================================================== */
  function renderCategoryShowcase() {
    const categories = getCategories();
    el.categoryCards.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" class="category-card" data-jump-category="${escapeHtml(cat.name)}">
        <span class="category-card-icon" aria-hidden="true">
          ${CATEGORY_ICONS[cat.name] || CATEGORY_ICONS.Accesorios}
        </span>
        <span class="category-card-name">${escapeHtml(cat.name)}</span>
        <span class="category-card-count">${cat.count} ${cat.count === 1 ? "producto" : "productos"}</span>
      </button>
    `
      )
      .join("");
  }

  function renderFilterPills() {
    const categories = ["Todos", ...getCategories().map((c) => c.name)];
    el.filterPills.innerHTML = categories
      .map((cat) => {
        const isActive = !state.onlyWishlist && state.category === cat;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="filter-pill ${isActive ? "active" : ""}"
            data-filter-category="${escapeHtml(cat)}"
          >
            ${escapeHtml(cat)}
          </button>
        `;
      })
      .join("");

    // Si está activo "Solo favoritos", agregar una pill visual
    if (state.onlyWishlist) {
      el.filterPills.innerHTML += `
        <button type="button" class="filter-pill active" data-clear-wishlist-filter="true">
          ♥ Mis favoritos (${state.wishlist.length}) ✕
        </button>
      `;
    }
  }

  /* ========================================================================
     RENDER DEL CATÁLOGO
     ======================================================================== */
  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    let list = PRODUCTS.filter((product) => {
      if (state.onlyWishlist && !state.wishlist.includes(product.id)) {
        return false;
      }
      if (!state.onlyWishlist && state.category !== "Todos" && product.category !== state.category) {
        return false;
      }
      if (query) {
        const haystack = `${product.name} ${product.category} ${product.shortDesc} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    switch (state.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      default:
        list.sort((a, b) => a.featuredOrder - b.featuredOrder);
        break;
    }

    return list;
  }

  function renderProducts() {
    const products = getFilteredProducts();
    el.resultsCounter.textContent = `Mostrando ${products.length} ${
      products.length === 1 ? "producto" : "productos"
    }`;

    if (products.length === 0) {
      el.productGrid.innerHTML = "";
      el.emptyCatalog.hidden = false;
      return;
    }

    el.emptyCatalog.hidden = true;

    el.productGrid.innerHTML = products
      .map((product) => {
        const isLiked = state.wishlist.includes(product.id);
        const currentVariant = state.selectedVariants[product.id] || product.variants[0];

        return `
          <article class="product-card" data-product-id="${escapeHtml(product.id)}">
            <div class="product-media" data-open-modal="${escapeHtml(product.id)}">
              ${
                product.badge
                  ? `<span class="product-badge ${escapeHtml(product.badgeType || "accent")}">${escapeHtml(
                      product.badge
                    )}</span>`
                  : ""
              }
              <button
                type="button"
                class="wishlist-btn ${isLiked ? "is-liked" : ""}"
                data-toggle-wishlist="${escapeHtml(product.id)}"
                aria-label="${isLiked ? "Quitar de favoritos" : "Guardar en favoritos"}"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>

              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />

              <button type="button" class="quick-view-pill" data-open-modal="${escapeHtml(product.id)}">
                Vista rápida
              </button>
            </div>

            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-category-tag">${escapeHtml(product.category)}</span>
                <span class="product-rating" title="${product.rating} de 5 (${product.reviews} reseñas)">
                  <span class="star" aria-hidden="true">★</span>
                  ${product.rating.toFixed(1)}
                </span>
              </div>

              <h3 class="product-title" data-open-modal="${escapeHtml(product.id)}">
                ${escapeHtml(product.name)}
              </h3>
              <p class="product-desc">${escapeHtml(product.shortDesc)}</p>

              <div class="product-variants-mini" aria-label="Seleccionar ${escapeHtml(product.variantsLabel)}">
                ${product.variants
                  .slice(0, 4)
                  .map(
                    (variant) => `
                  <button
                    type="button"
                    class="variant-chip-mini ${variant === currentVariant ? "selected" : ""}"
                    data-select-variant="${escapeHtml(variant)}"
                    data-product-id="${escapeHtml(product.id)}"
                  >
                    ${escapeHtml(variant.replace(/^Talla\s+/i, ""))}
                  </button>
                `
                  )
                  .join("")}
              </div>

              <div class="product-footer">
                <div class="price-stack">
                  <span class="price-current">${formatPrice(product.price)}</span>
                  ${
                    product.originalPrice
                      ? `<span class="price-old">${formatPrice(product.originalPrice)}</span>`
                      : ""
                  }
                </div>

                <button
                  type="button"
                  class="add-card-btn"
                  data-quick-add="${escapeHtml(product.id)}"
                >
                  + Agregar
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ========================================================================
     FAVORITOS (WISHLIST)
     ======================================================================== */
  function updateWishlistUI() {
    const count = state.wishlist.length;
    el.wishlistCountBadge.textContent = String(count);
    el.wishlistCountBadge.classList.toggle("hidden", count === 0);
    el.wishlistNavBtn.classList.toggle("active", state.onlyWishlist);
  }

  function toggleWishlist(productId) {
    const exists = state.wishlist.includes(productId);
    if (exists) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast("Quitado de tus favoritos");
    } else {
      state.wishlist.push(productId);
      showToast("Guardado en tus favoritos ♥");
    }
    saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateWishlistUI();
    renderFilterPills();
    renderProducts();
  }

  /* ========================================================================
     CARRITO DE COMPRAS
     ======================================================================== */
  function getCartTotals() {
    const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const freeThreshold = Number(CONFIG.freeShippingThreshold || 60);
    const shipping = subtotal === 0 || subtotal >= freeThreshold ? 0 : Number(CONFIG.standardShippingCost || 0);
    const total = subtotal + shipping;
    const remainingForFree = Math.max(0, freeThreshold - subtotal);
    const progressPct = Math.min(100, (subtotal / freeThreshold) * 100);

    return { itemCount, subtotal, shipping, total, remainingForFree, progressPct };
  }

  function addToCart(productId, variant, qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenVariant = variant || state.selectedVariants[productId] || product.variants[0];
    const key = `${productId}__${chosenVariant}`;
    const existing = state.cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: chosenVariant,
        qty
      });
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
    bumpCartBadge();
    showToast(`Agregado: ${product.name}`);
  }

  function updateCartItemQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.key !== key);
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast("Carrito vaciado");
  }

  function bumpCartBadge() {
    el.cartCount.classList.remove("bump");
    void el.cartCount.offsetWidth;
    el.cartCount.classList.add("bump");
    setTimeout(() => el.cartCount.classList.remove("bump"), 280);
  }

  function renderCart() {
    const { itemCount, subtotal, shipping, total, remainingForFree, progressPct } = getCartTotals();

    el.cartCount.textContent = String(itemCount);
    el.cartItemsSubtitle.textContent = `${itemCount} ${
      itemCount === 1 ? "artículo seleccionado" : "artículos seleccionados"
    }`;

    // Barra de envío gratis
    el.shippingBarFill.style.width = `${progressPct}%`;
    if (itemCount === 0) {
      el.shippingMeterText.classList.remove("unlocked");
      el.shippingBarFill.classList.remove("complete");
      el.shippingMeterText.innerHTML = `Envío gratis en pedidos desde <strong>${formatPrice(
        CONFIG.freeShippingThreshold
      )}</strong>`;
    } else if (remainingForFree > 0) {
      el.shippingMeterText.classList.remove("unlocked");
      el.shippingBarFill.classList.remove("complete");
      el.shippingMeterText.innerHTML = `¡Te faltan <strong>${formatPrice(
        remainingForFree
      )}</strong> para conseguir envío gratis!`;
    } else {
      el.shippingMeterText.classList.add("unlocked");
      el.shippingBarFill.classList.add("complete");
      el.shippingMeterText.textContent = "🎉 ¡Genial! Tu pedido incluye envío gratis";
    }

    const isEmpty = state.cart.length === 0;
    el.cartEmpty.hidden = !isEmpty;
    el.cartCustomerForm.hidden = isEmpty;
    el.cartFooter.hidden = isEmpty;

    if (isEmpty) {
      el.cartItems.innerHTML = "";
      return;
    }

    el.cartItems.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        <div class="cart-item-info">
          <div>
            <div class="cart-item-top">
              <h4 class="cart-item-title">${escapeHtml(item.name)}</h4>
              <button
                type="button"
                class="cart-item-remove"
                data-remove-cart="${escapeHtml(item.key)}"
                aria-label="Eliminar ${escapeHtml(item.name)}"
                title="Eliminar"
              >
                ✕
              </button>
            </div>
            <p class="cart-item-variant">${escapeHtml(item.variant)} · ${formatPrice(item.price)} c/u</p>
          </div>

          <div class="cart-item-bottom">
            <div class="mini-qty">
              <button type="button" data-qty-dec="${escapeHtml(item.key)}" aria-label="Restar">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-inc="${escapeHtml(item.key)}" aria-label="Sumar">+</button>
            </div>
            <span class="cart-item-subtotal">${formatPrice(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    el.cartSubtotal.textContent = formatPrice(subtotal);
    el.cartShipping.textContent = shipping === 0 ? "Gratis" : formatPrice(shipping);
    el.cartTotal.textContent = formatPrice(total);
  }

  function openCart() {
    el.cartBackdrop.hidden = false;
    el.cartDrawer.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function closeCart() {
    el.cartBackdrop.hidden = true;
    el.cartDrawer.hidden = true;
    if (el.productModalBackdrop.hidden && el.checkoutModalBackdrop.hidden) {
      document.body.classList.remove("no-scroll");
    }
  }

  /* ========================================================================
     MODAL VISTA RÁPIDA DE PRODUCTO
     ======================================================================== */
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.modalProductId = product.id;
    state.modalVariant = state.selectedVariants[product.id] || product.variants[0];
    state.modalQty = 1;

    el.modalImg.src = product.image;
    el.modalImg.alt = product.name;
    el.modalCategory.textContent = product.category;
    el.modalRating.textContent = `★ ${product.rating.toFixed(1)} (${product.reviews} reseñas)`;
    el.modalTitle.textContent = product.name;
    el.modalPrice.textContent = formatPrice(product.price);

    if (product.originalPrice) {
      el.modalOriginalPrice.textContent = formatPrice(product.originalPrice);
      el.modalOriginalPrice.classList.remove("hidden");
    } else {
      el.modalOriginalPrice.classList.add("hidden");
    }

    if (product.badge) {
      el.modalBadge.textContent = product.badge;
      el.modalBadge.className = `product-badge ${product.badgeType || "accent"}`;
    } else {
      el.modalBadge.className = "product-badge hidden";
    }

    el.modalDesc.textContent = product.description;
    el.modalHighlights.innerHTML = product.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    el.modalVariantLabel.textContent = `Elige ${product.variantsLabel.toLowerCase()}:`;
    renderModalVariants(product);
    el.modalQtyValue.textContent = String(state.modalQty);

    el.productModalBackdrop.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function renderModalVariants(product) {
    el.modalVariantOptions.innerHTML = product.variants
      .map(
        (variant) => `
      <button
        type="button"
        class="variant-option-btn ${variant === state.modalVariant ? "selected" : ""}"
        data-modal-variant="${escapeHtml(variant)}"
      >
        ${escapeHtml(variant)}
      </button>
    `
      )
      .join("");
  }

  function closeProductModal() {
    el.productModalBackdrop.hidden = true;
    state.modalProductId = null;
    if (el.cartDrawer.hidden && el.checkoutModalBackdrop.hidden) {
      document.body.classList.remove("no-scroll");
    }
  }

  /* ========================================================================
     GENERACIÓN DE PEDIDO Y REDIRECCIÓN A WHATSAPP
     ======================================================================== */
  function persistCustomerFields() {
    saveStorage(STORAGE_KEYS.CUSTOMER, {
      name: el.custName.value.trim(),
      pet: el.custPet.value.trim(),
      delivery: el.custDelivery.value,
      address: el.custAddress.value.trim(),
      notes: el.custNotes.value.trim()
    });
  }

  function buildOrderWhatsAppMessage(itemsList) {
    const customerName = el.custName.value.trim();
    const petName = el.custPet.value.trim();
    const delivery = el.custDelivery.value;
    const address = el.custAddress.value.trim();
    const notes = el.custNotes.value.trim();

    const subtotal = itemsList.reduce((sum, item) => sum + item.price * item.qty, 0);
    const freeThreshold = Number(CONFIG.freeShippingThreshold || 60);
    const shipping = subtotal >= freeThreshold ? 0 : Number(CONFIG.standardShippingCost || 0);
    const total = subtotal + shipping;

    const lines = [
      `🐾 *¡Hola ${CONFIG.storeName}!*`,
      `Me gustaría realizar el siguiente pedido:`,
      ""
    ];

    itemsList.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. *${item.name}*`,
        `   • Opción: ${item.variant}`,
        `   • Cantidad: ${item.qty} × ${formatPrice(item.price)} = *${formatPrice(
          item.price * item.qty
        )}*`
      );
    });

    lines.push(
      "",
      `🧾 *Resumen del pedido*`,
      `• Subtotal: ${formatPrice(subtotal)}`,
      `• Envío: ${shipping === 0 ? "GRATIS 🎉" : formatPrice(shipping)}`,
      `• *Total estimado: ${formatPrice(total)}*`
    );

    const hasDetails = customerName || petName || address || notes || delivery;
    if (hasDetails) {
      lines.push("", `📋 *Datos de entrega*`);
      if (customerName) lines.push(`• Cliente: ${customerName}`);
      if (petName) lines.push(`• Perrito: ${petName} 🐶`);
      if (delivery) lines.push(`• Modalidad: ${delivery}`);
      if (address) lines.push(`• Ciudad / Dirección: ${address}`);
      if (notes) lines.push(`• Notas: ${notes}`);
    }

    lines.push("", "¿Me confirman disponibilidad y método de pago? ¡Gracias!");

    return lines.join("\n");
  }

  function triggerWhatsAppCheckout(itemsList) {
    if (!itemsList || itemsList.length === 0) return;

    persistCustomerFields();
    const message = buildOrderWhatsAppMessage(itemsList);
    const waUrl = getWhatsAppBaseUrl(message);

    state.lastWhatsAppMessage = message;
    state.lastWhatsAppUrl = waUrl;

    // Mostrar modal de confirmación con vista previa del mensaje
    el.orderPreviewText.textContent = message;
    el.reopenWaLink.href = waUrl;
    closeCart();
    closeProductModal();
    el.checkoutModalBackdrop.hidden = false;
    document.body.classList.add("no-scroll");

    // Redirigir a WhatsApp en nueva pestaña
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  function openGeneralWhatsAppChat() {
    const msg = `🐾 ¡Hola ${CONFIG.storeName}! Estoy visitando la tienda online y me gustaría recibir asesoría para elegir un producto para mi perrito.`;
    window.open(getWhatsAppBaseUrl(msg), "_blank", "noopener,noreferrer");
  }

  function closeCheckoutModal() {
    el.checkoutModalBackdrop.hidden = true;
    document.body.classList.remove("no-scroll");
  }

  /* ========================================================================
     EVENT LISTENERS
     ======================================================================== */
  function bindEvents() {
    // Menú móvil
    el.mobileMenuBtn.addEventListener("click", () => {
      const isHidden = el.mobileNav.hidden;
      el.mobileNav.hidden = !isHidden;
      el.mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
    });

    el.mobileNav.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        el.mobileNav.hidden = true;
        el.mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Tarjetas de categorías -> saltar y filtrar tienda
    el.categoryCards.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-category]");
      if (!btn) return;
      state.onlyWishlist = false;
      state.category = btn.dataset.jumpCategory;
      updateWishlistUI();
      renderFilterPills();
      renderProducts();
      document.getElementById("tienda").scrollIntoView({ behavior: "smooth" });
    });

    el.viewAllCatLink.addEventListener("click", () => {
      state.onlyWishlist = false;
      state.category = "Todos";
      updateWishlistUI();
      renderFilterPills();
      renderProducts();
    });

    // Pills de filtro
    el.filterPills.addEventListener("click", (e) => {
      const clearWish = e.target.closest("[data-clear-wishlist-filter]");
      if (clearWish) {
        state.onlyWishlist = false;
        updateWishlistUI();
        renderFilterPills();
        renderProducts();
        return;
      }

      const pill = e.target.closest("[data-filter-category]");
      if (!pill) return;
      state.onlyWishlist = false;
      state.category = pill.dataset.filterCategory;
      updateWishlistUI();
      renderFilterPills();
      renderProducts();
    });

    // Búsqueda y ordenamiento
    el.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    el.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    el.resetFiltersBtn.addEventListener("click", () => {
      state.category = "Todos";
      state.search = "";
      state.sort = "featured";
      state.onlyWishlist = false;
      el.searchInput.value = "";
      el.sortSelect.value = "featured";
      updateWishlistUI();
      renderFilterPills();
      renderProducts();
    });

    // Botón de favoritos en header
    el.wishlistNavBtn.addEventListener("click", () => {
      state.onlyWishlist = !state.onlyWishlist;
      updateWishlistUI();
      renderFilterPills();
      renderProducts();
      document.getElementById("tienda").scrollIntoView({ behavior: "smooth" });
    });

    // Interacciones en la grilla de productos (delegación)
    el.productGrid.addEventListener("click", (e) => {
      const wishBtn = e.target.closest("[data-toggle-wishlist]");
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWishlist);
        return;
      }

      const variantBtn = e.target.closest("[data-select-variant]");
      if (variantBtn) {
        e.stopPropagation();
        const pid = variantBtn.dataset.productId;
        state.selectedVariants[pid] = variantBtn.dataset.selectVariant;
        renderProducts();
        return;
      }

      const addBtn = e.target.closest("[data-quick-add]");
      if (addBtn) {
        e.stopPropagation();
        const pid = addBtn.dataset.quickAdd;
        addToCart(pid, state.selectedVariants[pid], 1);
        addBtn.classList.add("added");
        addBtn.textContent = "✓ Agregado";
        setTimeout(() => {
          addBtn.classList.remove("added");
          addBtn.textContent = "+ Agregar";
        }, 950);
        return;
      }

      const openModalTarget = e.target.closest("[data-open-modal]");
      if (openModalTarget) {
        openProductModal(openModalTarget.dataset.openModal);
      }
    });

    // Carrito Drawer
    el.openCartBtn.addEventListener("click", openCart);
    el.closeCartBtn.addEventListener("click", closeCart);
    el.cartBackdrop.addEventListener("click", closeCart);
    el.cartBrowseBtn.addEventListener("click", () => {
      closeCart();
      document.getElementById("tienda").scrollIntoView({ behavior: "smooth" });
    });

    el.cartItems.addEventListener("click", (e) => {
      const dec = e.target.closest("[data-qty-dec]");
      if (dec) {
        updateCartItemQty(dec.dataset.qtyDec, -1);
        return;
      }
      const inc = e.target.closest("[data-qty-inc]");
      if (inc) {
        updateCartItemQty(inc.dataset.qtyInc, 1);
        return;
      }
      const rem = e.target.closest("[data-remove-cart]");
      if (rem) {
        removeCartItem(rem.dataset.removeCart);
      }
    });

    el.clearCartBtn.addEventListener("click", clearCart);

    [el.custName, el.custPet, el.custDelivery, el.custAddress, el.custNotes].forEach((input) => {
      input.addEventListener("change", persistCustomerFields);
    });

    el.whatsappCheckoutBtn.addEventListener("click", () => {
      triggerWhatsAppCheckout(state.cart);
    });

    // Modal Vista Rápida
    el.closeProductModal.addEventListener("click", closeProductModal);
    el.productModalBackdrop.addEventListener("click", (e) => {
      if (e.target === el.productModalBackdrop) closeProductModal();
    });

    el.modalVariantOptions.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-modal-variant]");
      if (!btn) return;
      state.modalVariant = btn.dataset.modalVariant;
      if (state.modalProductId) {
        state.selectedVariants[state.modalProductId] = state.modalVariant;
        const product = PRODUCTS.find((p) => p.id === state.modalProductId);
        if (product) renderModalVariants(product);
        renderProducts();
      }
    });

    el.modalQtyDec.addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        el.modalQtyValue.textContent = String(state.modalQty);
      }
    });

    el.modalQtyInc.addEventListener("click", () => {
      state.modalQty += 1;
      el.modalQtyValue.textContent = String(state.modalQty);
    });

    el.modalAddCartBtn.addEventListener("click", () => {
      if (!state.modalProductId) return;
      addToCart(state.modalProductId, state.modalVariant, state.modalQty);
      closeProductModal();
      openCart();
    });

    el.modalBuyWaBtn.addEventListener("click", () => {
      const product = PRODUCTS.find((p) => p.id === state.modalProductId);
      if (!product) return;
      triggerWhatsAppCheckout([
        {
          id: product.id,
          name: product.name,
          price: product.price,
          variant: state.modalVariant,
          qty: state.modalQty
        }
      ]);
    });

    // Modal Confirmación WhatsApp
    el.closeCheckoutModal.addEventListener("click", closeCheckoutModal);
    el.checkoutModalBackdrop.addEventListener("click", (e) => {
      if (e.target === el.checkoutModalBackdrop) closeCheckoutModal();
    });

    el.copyOrderBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(state.lastWhatsAppMessage);
        showToast("Resumen copiado al portapapeles");
      } catch {
        showToast("Selecciona el texto del resumen para copiarlo");
      }
    });

    // Botones directos de WhatsApp
    el.directWaBtn.addEventListener("click", openGeneralWhatsAppChat);
    el.floatingWaBtn.addEventListener("click", openGeneralWhatsAppChat);

    // Newsletter Club Bambi (visual)
    el.clubForm.addEventListener("submit", (e) => {
      e.preventDefault();
      el.clubForm.reset();
      showToast("¡Bienvenido al Club Bambi! 🐾");
    });

    // Cerrar drawers/modales con tecla Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.checkoutModalBackdrop.hidden) closeCheckoutModal();
        else if (!el.productModalBackdrop.hidden) closeProductModal();
        else if (!el.cartDrawer.hidden) closeCart();
      }
    });
  }

  /* ========================================================================
     INICIALIZACIÓN
     ======================================================================== */
  function init() {
    hydrateBrandCopy();
    renderCategoryShowcase();
    renderFilterPills();
    renderProducts();
    updateWishlistUI();
    renderCart();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
