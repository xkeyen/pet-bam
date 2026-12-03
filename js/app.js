/**
 * ============================================================
 * BAMBIPET PERÚ — LÓGICA MULTIPÁGINA (INICIO + TIENDA)
 * ============================================================
 * Vanilla JS puro (ES6+), sin frameworks ni dependencias.
 * Incluye: slider promocional, buscador global en header,
 * filtros por categoría y ofertas, favoritos, carrito persistente
 * entre páginas y checkout en Soles (S/) por WhatsApp.
 */
(function () {
  "use strict";

  const CONFIG = window.BAMBI_CONFIG || {};
  const PRODUCTS = window.BAMBI_PRODUCTS || [];
  const PAGE = document.body.dataset.page || "home";

  const STORAGE_KEYS = {
    CART: "bambipet_cart_v3",
    WISHLIST: "bambipet_wishlist_v3",
    CUSTOMER: "bambipet_customer_v3"
  };

  const CATEGORY_ICONS = {
    "Salud & Vitaminas": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9-9.5C1.5 7.7 4.2 4.5 7.5 4.5c2 0 3.5 1 4.5 2.5 1-1.5 2.5-2.5 4.5-2.5 3.3 0 6 3.2 4.5 7-2 5-9 9.5-9 9.5z"/><line x1="12" y1="10" x2="12" y2="16"/><line x1="9" y1="13" x2="15" y2="13"/></svg>`,
    Paseo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M12 11v4"/></svg>`,
    Descanso: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    Alimentación: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15h18l-2 5H5l-2-5z"/><path d="M7 15a5 5 0 0 1 10 0"/></svg>`,
    Juguetes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6c4.2 3.2 8.6 3.2 12.8 0"/><path d="M5.6 18.4c4.2-3.2 8.6-3.2 12.8 0"/></svg>`,
    Cuidado: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    Accesorios: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  };

  const state = {
    category: "Todos",
    search: "",
    sort: "featured",
    onlyWishlist: false,
    onlyOffers: false,
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    selectedVariants: {},
    modalProductId: null,
    modalVariant: null,
    modalQty: 1,
    lastWhatsAppUrl: "",
    lastWhatsAppMessage: "",
    activeSlide: 0
  };

  PRODUCTS.forEach((p) => {
    state.selectedVariants[p.id] = p.variants[0];
  });

  const el = {
    announcementText: document.getElementById("announcement-text"),
    navProductsCount: document.getElementById("nav-products-count"),
    headerSearchForm: document.getElementById("header-search-form"),
    headerSearchInput: document.getElementById("header-search-input"),

    // Home slider & sections
    heroSlider: document.getElementById("hero-slider"),
    sliderPrev: document.getElementById("slider-prev"),
    sliderNext: document.getElementById("slider-next"),
    sliderDots: document.getElementById("slider-dots"),
    heroWaBtn: document.getElementById("hero-wa-btn"),
    categoryCards: document.getElementById("category-cards"),
    featuredGrid: document.getElementById("featured-grid"),

    // Shop page elements
    shopTopCatNav: document.getElementById("shop-top-cat-nav"),
    filterPills: document.getElementById("filter-pills"),
    productGrid: document.getElementById("product-grid"),
    emptyCatalog: document.getElementById("empty-catalog"),
    resultsCounter: document.getElementById("results-counter"),
    activeCategoryKicker: document.getElementById("active-category-kicker"),
    activeCategoryTitle: document.getElementById("active-category-title"),
    searchInput: document.getElementById("search-input"),
    sortSelect: document.getElementById("sort-select"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),

    // Header actions
    wishlistNavBtn: document.getElementById("wishlist-filter-nav"),
    wishlistCountBadge: document.getElementById("wishlist-count-badge"),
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
      // Modo privado estricto
    }
  }

  function formatPrice(amount) {
    const symbol = CONFIG.currencySymbol ?? "S/ ";
    const decimals = CONFIG.decimals ?? 2;
    return `${symbol}${Number(amount).toFixed(decimals)}`;
  }

  function getWhatsAppBaseUrl(message) {
    const cleanPhone = String(CONFIG.whatsappNumber || "").replace(/[^\d]/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  function showToast(message) {
    if (!el.toastContainer) return;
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
      el.announcementText.innerHTML = `¡10% dto. en tu primera compra web! Usa el código <span class="promo-code-chip">PRIMERA10</span> al pedir por WhatsApp · Envío gratis desde <strong>${formatPrice(
        CONFIG.freeShippingThreshold
      )}</strong>`;
    }
    if (el.navProductsCount) el.navProductsCount.textContent = String(PRODUCTS.length);
    if (el.footerHours && CONFIG.storeHours) el.footerHours.textContent = CONFIG.storeHours;
    if (el.footerCity && CONFIG.cityLabel) el.footerCity.textContent = CONFIG.cityLabel;
    if (el.footerEmail && CONFIG.contactEmail) el.footerEmail.textContent = CONFIG.contactEmail;
    if (el.footerIg && CONFIG.instagramHandle) el.footerIg.textContent = CONFIG.instagramHandle;
    if (el.footerYear) el.footerYear.textContent = String(new Date().getFullYear());

    const savedCustomer = loadStorage(STORAGE_KEYS.CUSTOMER, {});
    if (el.custName && savedCustomer.name) el.custName.value = savedCustomer.name;
    if (el.custPet && savedCustomer.pet) el.custPet.value = savedCustomer.pet;
    if (el.custDelivery && savedCustomer.delivery) el.custDelivery.value = savedCustomer.delivery;
    if (el.custAddress && savedCustomer.address) el.custAddress.value = savedCustomer.address;
    if (el.custNotes && savedCustomer.notes) el.custNotes.value = savedCustomer.notes;
  }

  /* ========================================================================
     HERO SLIDER PROMOCIONAL (INICIO)
     ======================================================================== */
  function initHeroSlider() {
    if (!el.heroSlider) return;
    const slides = Array.from(el.heroSlider.querySelectorAll(".hero-slide"));
    const dots = Array.from(el.heroSlider.querySelectorAll(".slider-dot"));
    if (slides.length <= 1) return;

    function goToSlide(index) {
      state.activeSlide = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === state.activeSlide));
      dots.forEach((d, i) => d.classList.toggle("active", i === state.activeSlide));
    }

    if (el.sliderPrev) {
      el.sliderPrev.addEventListener("click", () => goToSlide(state.activeSlide - 1));
    }
    if (el.sliderNext) {
      el.sliderNext.addEventListener("click", () => goToSlide(state.activeSlide + 1));
    }
    if (el.sliderDots) {
      el.sliderDots.addEventListener("click", (e) => {
        const dot = e.target.closest("[data-slide]");
        if (dot) goToSlide(Number(dot.dataset.slide));
      });
    }

    let timer = setInterval(() => goToSlide(state.activeSlide + 1), 6500);
    el.heroSlider.addEventListener("mouseenter", () => clearInterval(timer));
    el.heroSlider.addEventListener("mouseleave", () => {
      timer = setInterval(() => goToSlide(state.activeSlide + 1), 6500);
    });
  }

  /* ========================================================================
     TARJETA DE PRODUCTO REUTILIZABLE (PRESENTACIÓN CONSERVADA)
     ======================================================================== */
  function buildProductCardHtml(product) {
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
  }

  /* ========================================================================
     INICIO (index.html)
     ======================================================================== */
  function renderCategoryShowcase() {
    if (!el.categoryCards) return;
    const categories = getCategories();
    el.categoryCards.innerHTML = categories
      .map(
        (cat) => `
      <a href="tienda.html?cat=${encodeURIComponent(cat.name)}" class="category-card">
        <span class="category-card-icon" aria-hidden="true">
          ${CATEGORY_ICONS[cat.name] || CATEGORY_ICONS.Accesorios}
        </span>
        <span class="category-card-name">${escapeHtml(cat.name)}</span>
        <span class="category-card-count">${cat.count} ${cat.count === 1 ? "producto" : "productos"}</span>
      </a>
    `
      )
      .join("");
  }

  function renderFeaturedProducts() {
    if (!el.featuredGrid) return;
    const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
    el.featuredGrid.innerHTML = featured.map(buildProductCardHtml).join("");
  }

  /* ========================================================================
     TIENDA (tienda.html)
     ======================================================================== */
  function readShopUrlParams() {
    if (PAGE !== "shop") return;
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("cat");
    const favParam = params.get("favoritos");
    const offerParam = params.get("ofertas");
    const queryParam = params.get("q");

    if (queryParam) {
      state.search = queryParam;
      if (el.searchInput) el.searchInput.value = queryParam;
      if (el.headerSearchInput) el.headerSearchInput.value = queryParam;
    }

    if (favParam === "1" || favParam === "true") {
      state.onlyWishlist = true;
      state.onlyOffers = false;
      state.category = "Todos";
    } else if (offerParam === "1" || offerParam === "true") {
      state.onlyOffers = true;
      state.onlyWishlist = false;
      state.category = "Todos";
    } else if (catParam) {
      const validCats = getCategories().map((c) => c.name);
      if (validCats.includes(catParam)) {
        state.category = catParam;
        state.onlyWishlist = false;
        state.onlyOffers = false;
      }
    }
  }

  function syncShopUrl() {
    if (PAGE !== "shop") return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("cat");
      url.searchParams.delete("favoritos");
      url.searchParams.delete("ofertas");
      url.searchParams.delete("q");
      if (state.onlyWishlist) url.searchParams.set("favoritos", "1");
      else if (state.onlyOffers) url.searchParams.set("ofertas", "1");
      else if (state.category !== "Todos") url.searchParams.set("cat", state.category);
      if (state.search.trim()) url.searchParams.set("q", state.search.trim());
      window.history.replaceState({}, "", url.toString());
    } catch {
      // file:// puede restringir replaceState
    }
  }

  function updateShopTopNavActive() {
    if (!el.shopTopCatNav) return;
    const links = el.shopTopCatNav.querySelectorAll("[data-top-cat]");
    links.forEach((link) => {
      const target = link.dataset.topCat;
      const active =
        (state.onlyOffers && target === "Ofertas") ||
        (!state.onlyOffers && !state.onlyWishlist && state.category === target);
      link.classList.toggle("active", active);
    });
  }

  function renderFilterPills() {
    if (!el.filterPills) return;
    const categories = ["Todos", ...getCategories().map((c) => c.name)];
    const offersCount = PRODUCTS.filter((p) => p.originalPrice).length;

    let html = categories
      .map((cat) => {
        const isActive = !state.onlyWishlist && !state.onlyOffers && state.category === cat;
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

    html += `
      <button
        type="button"
        role="tab"
        aria-selected="${state.onlyOffers}"
        class="filter-pill ${state.onlyOffers ? "active" : ""}"
        data-filter-offers="true"
      >
        Ofertas 🔥 (${offersCount})
      </button>
    `;

    if (state.onlyWishlist) {
      html += `
        <button type="button" class="filter-pill active" data-clear-wishlist-filter="true">
          ♥ Mis favoritos (${state.wishlist.length}) ✕
        </button>
      `;
    }

    el.filterPills.innerHTML = html;
    updateShopTopNavActive();
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (state.onlyWishlist && !state.wishlist.includes(product.id)) return false;
      if (state.onlyOffers && !product.originalPrice) return false;
      if (!state.onlyWishlist && !state.onlyOffers && state.category !== "Todos" && product.category !== state.category) {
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

  function renderShopProducts() {
    if (!el.productGrid) return;
    const products = getFilteredProducts();

    if (el.resultsCounter) {
      el.resultsCounter.textContent = `Mostrando ${products.length} ${
        products.length === 1 ? "producto" : "productos"
      }`;
    }

    if (el.activeCategoryKicker && el.activeCategoryTitle) {
      if (state.onlyWishlist) {
        el.activeCategoryKicker.textContent = "Tus elegidos";
        el.activeCategoryTitle.textContent = "Productos favoritos";
      } else if (state.onlyOffers) {
        el.activeCategoryKicker.textContent = "Descuentos activos";
        el.activeCategoryTitle.textContent = "Ofertas Web 🔥";
      } else if (state.category === "Todos") {
        el.activeCategoryKicker.textContent = "Catálogo completo";
        el.activeCategoryTitle.textContent = "Todos los productos";
      } else {
        el.activeCategoryKicker.textContent = "Categoría seleccionada";
        el.activeCategoryTitle.textContent = state.category;
      }
    }

    if (products.length === 0) {
      el.productGrid.innerHTML = "";
      if (el.emptyCatalog) el.emptyCatalog.hidden = false;
      return;
    }

    if (el.emptyCatalog) el.emptyCatalog.hidden = true;
    el.productGrid.innerHTML = products.map(buildProductCardHtml).join("");
  }

  function renderCurrentPageGrids() {
    if (PAGE === "shop") {
      renderFilterPills();
      renderShopProducts();
    } else {
      renderFeaturedProducts();
    }
  }

  /* ========================================================================
     FAVORITOS (WISHLIST)
     ======================================================================== */
  function updateWishlistUI() {
    const count = state.wishlist.length;
    if (el.wishlistCountBadge) {
      el.wishlistCountBadge.textContent = String(count);
      el.wishlistCountBadge.classList.toggle("hidden", count === 0);
    }
    if (el.wishlistNavBtn) {
      el.wishlistNavBtn.classList.toggle("active", PAGE === "shop" && state.onlyWishlist);
    }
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
    renderCurrentPageGrids();
  }

  /* ========================================================================
     CARRITO DE COMPRAS
     ======================================================================== */
  function getCartTotals() {
    const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const freeThreshold = Number(CONFIG.freeShippingThreshold || 180);
    const shipping =
      subtotal === 0 || subtotal >= freeThreshold ? 0 : Number(CONFIG.standardShippingCost || 15);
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
    if (!el.cartCount) return;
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
     WHATSAPP CHECKOUT (PERÚ · SOLES)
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
    const freeThreshold = Number(CONFIG.freeShippingThreshold || 180);
    const shipping = subtotal >= freeThreshold ? 0 : Number(CONFIG.standardShippingCost || 15);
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
      `🧾 *Resumen del pedido (Soles)*`,
      `• Subtotal: ${formatPrice(subtotal)}`,
      `• Envío: ${shipping === 0 ? "GRATIS 🎉" : formatPrice(shipping)}`,
      `• *Total estimado: ${formatPrice(total)}*`
    );

    const hasDetails = customerName || petName || address || notes || delivery;
    if (hasDetails) {
      lines.push("", `📋 *Datos de entrega*`);
      if (customerName) lines.push(`• Cliente: ${customerName}`);
      if (petName) lines.push(`• Mascota: ${petName} 🐶`);
      if (delivery) lines.push(`• Modalidad: ${delivery}`);
      if (address) lines.push(`• Distrito / Ciudad: ${address}`);
      if (notes) lines.push(`• Notas: ${notes}`);
    }

    lines.push("", "¿Me confirman disponibilidad y datos para pagar (Yape / Plin / transferencia)? ¡Gracias!");

    return lines.join("\n");
  }

  function triggerWhatsAppCheckout(itemsList) {
    if (!itemsList || itemsList.length === 0) return;

    persistCustomerFields();
    const message = buildOrderWhatsAppMessage(itemsList);
    const waUrl = getWhatsAppBaseUrl(message);

    state.lastWhatsAppMessage = message;
    state.lastWhatsAppUrl = waUrl;

    el.orderPreviewText.textContent = message;
    el.reopenWaLink.href = waUrl;
    closeCart();
    closeProductModal();
    el.checkoutModalBackdrop.hidden = false;
    document.body.classList.add("no-scroll");

    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  function openGeneralWhatsAppChat() {
    const msg = `🐾 ¡Hola ${CONFIG.storeName}! Estoy visitando su tienda online y quisiera asesoría para elegir productos para mi perro.`;
    window.open(getWhatsAppBaseUrl(msg), "_blank", "noopener,noreferrer");
  }

  function closeCheckoutModal() {
    el.checkoutModalBackdrop.hidden = true;
    document.body.classList.remove("no-scroll");
  }

  /* ========================================================================
     EVENT LISTENERS
     ======================================================================== */
  function attachProductGridEvents(gridContainer) {
    if (!gridContainer) return;
    gridContainer.addEventListener("click", (e) => {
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
        renderCurrentPageGrids();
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
  }

  function bindEvents() {
    // Buscador global en el header
    if (el.headerSearchForm && el.headerSearchInput) {
      el.headerSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = el.headerSearchInput.value.trim();
        if (PAGE === "shop") {
          state.search = q;
          if (el.searchInput) el.searchInput.value = q;
          syncShopUrl();
          renderShopProducts();
          document.getElementById("tienda").scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = q ? `tienda.html?q=${encodeURIComponent(q)}` : "tienda.html";
        }
      });

      if (PAGE === "shop") {
        el.headerSearchInput.addEventListener("input", (e) => {
          state.search = e.target.value;
          if (el.searchInput) el.searchInput.value = state.search;
          renderShopProducts();
        });
      }
    }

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

    // Grillas de productos
    attachProductGridEvents(el.featuredGrid);
    attachProductGridEvents(el.productGrid);

    // Eventos exclusivos de tienda.html
    if (PAGE === "shop") {
      el.filterPills.addEventListener("click", (e) => {
        const clearWish = e.target.closest("[data-clear-wishlist-filter]");
        if (clearWish) {
          state.onlyWishlist = false;
          updateWishlistUI();
          syncShopUrl();
          renderCurrentPageGrids();
          return;
        }

        const offerBtn = e.target.closest("[data-filter-offers]");
        if (offerBtn) {
          state.onlyOffers = !state.onlyOffers;
          state.onlyWishlist = false;
          if (state.onlyOffers) state.category = "Todos";
          updateWishlistUI();
          syncShopUrl();
          renderCurrentPageGrids();
          return;
        }

        const pill = e.target.closest("[data-filter-category]");
        if (!pill) return;
        state.onlyWishlist = false;
        state.onlyOffers = false;
        state.category = pill.dataset.filterCategory;
        updateWishlistUI();
        syncShopUrl();
        renderCurrentPageGrids();
      });

      el.searchInput.addEventListener("input", (e) => {
        state.search = e.target.value;
        if (el.headerSearchInput) el.headerSearchInput.value = state.search;
        renderShopProducts();
      });

      el.sortSelect.addEventListener("change", (e) => {
        state.sort = e.target.value;
        renderShopProducts();
      });

      el.resetFiltersBtn.addEventListener("click", () => {
        state.category = "Todos";
        state.search = "";
        state.sort = "featured";
        state.onlyWishlist = false;
        state.onlyOffers = false;
        el.searchInput.value = "";
        if (el.headerSearchInput) el.headerSearchInput.value = "";
        el.sortSelect.value = "featured";
        updateWishlistUI();
        syncShopUrl();
        renderCurrentPageGrids();
      });

      el.wishlistNavBtn.addEventListener("click", () => {
        state.onlyWishlist = !state.onlyWishlist;
        if (state.onlyWishlist) state.onlyOffers = false;
        updateWishlistUI();
        syncShopUrl();
        renderCurrentPageGrids();
      });
    }

    // Carrito
    el.openCartBtn.addEventListener("click", openCart);
    el.closeCartBtn.addEventListener("click", closeCart);
    el.cartBackdrop.addEventListener("click", closeCart);
    if (el.cartBrowseBtn && el.cartBrowseBtn.tagName === "BUTTON") {
      el.cartBrowseBtn.addEventListener("click", closeCart);
    }

    el.cartItems.addEventListener("click", (e) => {
      const dec = e.target.closest("[data-qty-dec]");
      if (dec) return updateCartItemQty(dec.dataset.qtyDec, -1);
      const inc = e.target.closest("[data-qty-inc]");
      if (inc) return updateCartItemQty(inc.dataset.qtyInc, 1);
      const rem = e.target.closest("[data-remove-cart]");
      if (rem) return removeCartItem(rem.dataset.removeCart);
    });

    el.clearCartBtn.addEventListener("click", clearCart);

    [el.custName, el.custPet, el.custDelivery, el.custAddress, el.custNotes].forEach((input) => {
      input.addEventListener("change", persistCustomerFields);
    });

    el.whatsappCheckoutBtn.addEventListener("click", () => triggerWhatsAppCheckout(state.cart));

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
        renderCurrentPageGrids();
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

    // Botones WhatsApp directos
    if (el.directWaBtn) el.directWaBtn.addEventListener("click", openGeneralWhatsAppChat);
    if (el.floatingWaBtn) el.floatingWaBtn.addEventListener("click", openGeneralWhatsAppChat);
    if (el.heroWaBtn) el.heroWaBtn.addEventListener("click", openGeneralWhatsAppChat);

    // Newsletter
    if (el.clubForm) {
      el.clubForm.addEventListener("submit", (e) => {
        e.preventDefault();
        el.clubForm.reset();
        showToast("¡Suscripción registrada! Usa PRIMERA10 en WhatsApp 🐾");
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.checkoutModalBackdrop.hidden) closeCheckoutModal();
        else if (!el.productModalBackdrop.hidden) closeProductModal();
        else if (!el.cartDrawer.hidden) closeCart();
      }
    });
  }

  function init() {
    hydrateBrandCopy();
    readShopUrlParams();
    initHeroSlider();
    renderCategoryShowcase();
    renderCurrentPageGrids();
    updateWishlistUI();
    renderCart();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
