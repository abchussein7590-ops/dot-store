// متجر DOT (دوت) — منطق التطبيق الكامل بجميع بيانات المتجر الحقيقية
// يدعم: 95 منتج، 393 صورة بمعرض لكل منتج، 6 أقسام (متعددة الانتماء)، العلامات التجارية،
// المتغيرات بأسعارها الفعلية، عروض الباقات، المنتجات المقترحة (Bump & Related)،
// 27 محافظة بكل مناطقها وأسعار شحنها، الكوبون، الدفع عند الاستلام وواتساب، والصفحات والسياسات.

(function () {
  "use strict";

  const STORAGE_KEYS = {
    cart: "dot_store_cart_v2",
    wishlist: "dot_store_wishlist_v2",
    orders: "dot_store_orders_v2",
    city: "dot_store_city_v2"
  };

  function getDefaultGovId() {
    const cairo = STORE_CONFIG.governorates.find((g) => g.id === "cairo");
    return cairo ? cairo.id : (STORE_CONFIG.governorates[0] ? STORE_CONFIG.governorates[0].id : "cairo");
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage errors
    }
  }

  const state = {
    activeCategory: "all",
    quickFilter: "all", // all | deals | bestseller | new
    activeBrand: "all",
    searchQuery: "",
    sortBy: "featured",
    selectedCityId: loadJSON(STORAGE_KEYS.city, getDefaultGovId()),
    cart: loadJSON(STORAGE_KEYS.cart, []), // [{ id, variant, unitPrice, qty, offerLabel, offerQty, offerTotal }]
    wishlist: loadJSON(STORAGE_KEYS.wishlist, []), // [productId]
    orders: loadJSON(STORAGE_KEYS.orders, []),
    activeProductModal: null,
    activeVariantObj: null,
    activeOfferObj: null,
    activeModalQty: 1,
    activeImageIdx: 0,
    checkoutMethod: "cod"
  };

  function getGovernorate(id) {
    return (
      STORE_CONFIG.governorates.find((g) => g.id === id) ||
      STORE_CONFIG.governorates.find((g) => g.name === id) ||
      STORE_CONFIG.governorates[0]
    );
  }

  // Normalize saved city id if needed
  state.selectedCityId = getGovernorate(state.selectedCityId).id;

  function formatPrice(amount) {
    return Number(amount || 0).toLocaleString("ar-EG");
  }

  function getCategory(id) {
    return CATEGORIES.find((c) => String(c.id) === String(id));
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => String(p.id) === String(id));
  }

  function calcDiscount(product) {
    if (!product.oldPrice || product.oldPrice <= product.price) return 0;
    return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  }

  function escapeHTML(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function productInCategory(product, catId) {
    if (catId === "all") return true;
    const ids = product.categoryIds && product.categoryIds.length ? product.categoryIds : [product.category];
    return ids.map(String).includes(String(catId));
  }

  function getCartItemLineTotal(item) {
    const p = getProduct(item.id);
    if (!p) return 0;
    if (item.offerQty && item.offerTotal && item.qty >= item.offerQty) {
      const bundles = Math.floor(item.qty / item.offerQty);
      const rem = item.qty % item.offerQty;
      return bundles * item.offerTotal + rem * (item.unitPrice || p.price);
    }
    return (item.unitPrice || p.price) * item.qty;
  }

  function getShippingForCity(subtotal, cityId, areaName) {
    const gov = getGovernorate(cityId || state.selectedCityId);
    const freeOver = gov.freeOver || STORE_CONFIG.freeShippingThreshold || 800;
    let baseCost = gov.cost || STORE_CONFIG.shippingFee || 85;
    if (areaName && gov.areas && gov.areas.length) {
      const foundArea = gov.areas.find((a) => a.name === areaName);
      if (foundArea && foundArea.cost != null) {
        baseCost = foundArea.cost;
      }
    }
    const cost = subtotal === 0 || subtotal >= freeOver ? 0 : baseCost;
    return {
      gov,
      cost,
      baseCost,
      freeOver,
      eta: gov.eta || "2-4 أيام",
      remainingForFree: Math.max(0, freeOver - subtotal)
    };
  }

  function getCartTotals(cityId, areaName) {
    let itemsCount = 0;
    let subtotal = 0;
    for (const item of state.cart) {
      const p = getProduct(item.id);
      if (!p) continue;
      itemsCount += item.qty;
      subtotal += getCartItemLineTotal(item);
    }
    const shipInfo = getShippingForCity(subtotal, cityId, areaName);
    return {
      itemsCount,
      subtotal,
      shipping: shipInfo.cost,
      freeOver: shipInfo.freeOver,
      eta: shipInfo.eta,
      gov: shipInfo.gov,
      total: subtotal + shipInfo.cost,
      remainingForFree: shipInfo.remainingForFree
    };
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 200ms ease";
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast(text);
    }
    ta.remove();
  }

  // عناصر الواجهة
  const el = {
    selectedCityLabel: document.getElementById("selectedCityLabel"),
    searchCategorySelect: document.getElementById("searchCategorySelect"),
    searchInput: document.getElementById("searchInput"),
    searchForm: document.getElementById("searchForm"),
    navCategoryStrip: document.getElementById("navCategoryStrip"),
    categoriesGrid: document.getElementById("categoriesGrid"),
    productsGrid: document.getElementById("productsGrid"),
    resultsSummary: document.getElementById("resultsSummary"),
    brandSelect: document.getElementById("brandSelect"),
    sortSelect: document.getElementById("sortSelect"),
    footerCategoriesList: document.getElementById("footerCategoriesList"),
    ordersCountBadge: document.getElementById("ordersCountBadge"),
    wishlistCountBadge: document.getElementById("wishlistCountBadge"),
    cartCountBadge: document.getElementById("cartCountBadge"),
    drawerCartCount: document.getElementById("drawerCartCount"),
    mCartBadge: document.getElementById("mCartBadge"),
    backdrop: document.getElementById("backdrop"),
    cartDrawerBody: document.getElementById("cartDrawerBody"),
    cartDrawerFooter: document.getElementById("cartDrawerFooter"),
    wishlistDrawerBody: document.getElementById("wishlistDrawerBody"),
    ordersDrawerBody: document.getElementById("ordersDrawerBody"),
    productModalBody: document.getElementById("productModalBody"),
    productModalTitle: document.getElementById("productModalTitle"),
    checkoutModalBody: document.getElementById("checkoutModalBody"),
    cityModalBody: document.getElementById("cityModalBody"),
    infoModalTitle: document.getElementById("infoModalTitle"),
    infoModalBody: document.getElementById("infoModalBody")
  };

  function initBrandAndSections() {
    document.getElementById("announcementText").textContent = STORE_CONFIG.announcement;
    document.getElementById("brandTagline").textContent = STORE_CONFIG.tagline;
    document.getElementById("heroEyebrow").textContent = STORE_CONFIG.heroEyebrow;
    document.getElementById("heroTitle").textContent = STORE_CONFIG.heroTitle;
    document.getElementById("heroDesc").textContent = STORE_CONFIG.heroSubtitle;
    document.getElementById("trustPhoneLabel").textContent = STORE_CONFIG.phone;

    const logoImg = document.getElementById("brandLogoImg");
    const footerLogoImg = document.getElementById("footerLogoImg");
    if (STORE_CONFIG.logo) {
      logoImg.src = STORE_CONFIG.logo;
      footerLogoImg.src = STORE_CONFIG.logo;
    } else {
      logoImg.style.display = "none";
      footerLogoImg.style.display = "none";
    }

    const heroImg = document.getElementById("heroImage");
    if (STORE_CONFIG.heroImage) {
      heroImg.src = STORE_CONFIG.heroImage;
    }

    // Coupon banner
    if (STORE_CONFIG.coupon && STORE_CONFIG.coupon.code) {
      const row = document.getElementById("couponBannerRow");
      row.style.display = "inline-flex";
      document.getElementById("couponTitleText").textContent = STORE_CONFIG.coupon.title + ":";
      document.getElementById("couponCodeVal").textContent = STORE_CONFIG.coupon.code;
      document.getElementById("copyCouponBtn").addEventListener("click", () => {
        copyText(STORE_CONFIG.coupon.code, `تم نسخ الكود: ${STORE_CONFIG.coupon.code}`);
      });
    }

    // Brands dropdown
    if (STORE_CONFIG.brands && STORE_CONFIG.brands.length) {
      el.brandSelect.innerHTML =
        `<option value="all">كل العلامات</option>` +
        STORE_CONFIG.brands
          .map((b) => `<option value="${escapeHTML(b)}">${escapeHTML(b)}</option>`)
          .join("");
    } else {
      el.brandSelect.style.display = "none";
    }

    // Banner Grid
    if (STORE_CONFIG.banners && STORE_CONFIG.banners.length) {
      document.getElementById("bannersSectionTitle").textContent = STORE_CONFIG.bannersTitle;
      document.getElementById("bannersSectionSubtitle").textContent = STORE_CONFIG.bannersSubtitle;
      document.getElementById("bannerGrid").innerHTML = STORE_CONFIG.banners
        .map(
          (b) => `
          <button type="button" class="promo-banner-card" data-card-cat="${escapeHTML(b.categoryId)}">
            <img src="${b.image}" alt="${escapeHTML(b.title)}" loading="lazy" />
            <div class="promo-banner-overlay">
              <strong>${escapeHTML(b.title)}</strong>
              <span>${escapeHTML(b.text)}</span>
              <em>اكتشف المجموعة ←</em>
            </div>
          </button>
        `
        )
        .join("");
    } else {
      document.getElementById("featuredBannersSection").style.display = "none";
    }

    // Philosophy
    const phil = STORE_PAGES.philosophy || {};
    document.getElementById("philosophyCard").innerHTML = `
      ${phil.image ? `<div class="philosophy-media"><img src="${phil.image}" alt="${escapeHTML(phil.title || "DOT")}" loading="lazy" /></div>` : ""}
      <div class="philosophy-content">
        <div class="section-eyebrow">${escapeHTML(phil.eyebrow || "THE DOT PHILOSOPHY")}</div>
        <h2>${escapeHTML(phil.title || "لأن العناية أسلوب حياة")}</h2>
        <p>${escapeHTML(phil.body || "")}</p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="philShopBtn">تسوق المجموعة</button>
          <button type="button" class="btn btn-outline" id="philAboutBtn">اعرف أكثر عن DOT</button>
        </div>
      </div>
    `;
    document.getElementById("philShopBtn").addEventListener("click", () => {
      document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("philAboutBtn").addEventListener("click", () => openInfoModal("about"));

    // Why DOT features
    const feats = STORE_PAGES.features || {};
    if (feats.items && feats.items.length) {
      document.getElementById("whyGrid").innerHTML = feats.items
        .map(
          (f) => `
          <div class="why-card">
            <span class="why-icon">${escapeHTML(f.icon || "✦")}</span>
            <strong>${escapeHTML(f.title || "")}</strong>
            <span>${escapeHTML(f.text || "")}</span>
          </div>
        `
        )
        .join("");
    }

    // FAQ
    const faqList = document.getElementById("faqList");
    faqList.innerHTML = (STORE_PAGES.faq || [])
      .map(
        (item, idx) => `
        <details class="faq-item" ${idx === 0 ? "open" : ""}>
          <summary>${escapeHTML(item.q)}</summary>
          <div class="faq-answer">${escapeHTML(item.a)}</div>
        </details>
      `
      )
      .join("");

    // Footer Contact & Social
    const contact = STORE_PAGES.contact || {};
    document.getElementById("footerContactList").innerHTML = `
      <li><a href="tel:${escapeHTML(contact.phone)}">📞 ${escapeHTML(contact.phone)}</a></li>
      <li><a href="https://wa.me/${escapeHTML(contact.whatsapp)}" target="_blank" rel="noopener noreferrer">💬 واتساب: ${escapeHTML(contact.phone)}</a></li>
      <li><a href="mailto:${escapeHTML(contact.email)}">✉️ ${escapeHTML(contact.email)}</a></li>
      ${contact.facebook ? `<li><a href="${escapeHTML(contact.facebook)}" target="_blank" rel="noopener noreferrer">🌐 صفحة فيسبوك</a></li>` : ""}
    `;
    if (contact.facebook) {
      document.getElementById("footerSocialRow").innerHTML = `
        <a href="${escapeHTML(contact.facebook)}" target="_blank" rel="noopener noreferrer" class="social-pill">فيسبوك</a>
        <a href="https://wa.me/${escapeHTML(contact.whatsapp)}" target="_blank" rel="noopener noreferrer" class="social-pill wa">واتساب</a>
      `;
    }
    if (STORE_PAGES.about && STORE_PAGES.about[0] && STORE_PAGES.about[0].body) {
      document.getElementById("footerAboutText").textContent = STORE_PAGES.about[0].body;
    }
  }

  function initCategoriesUI() {
    el.searchCategorySelect.innerHTML =
      `<option value="all">كل الأقسام</option>` +
      CATEGORIES.map((c) => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.shortName)}</option>`).join("");

    el.footerCategoriesList.innerHTML = CATEGORIES.map(
      (c) => `<li><button type="button" data-select-cat="${escapeHTML(c.id)}">${escapeHTML(c.name)} (${c.productCount})</button></li>`
    ).join("");

    renderNavStrip();
    renderCategoriesGrid();
  }

  function renderNavStrip() {
    const dealsActive = state.quickFilter === "deals" && state.activeCategory === "all";
    el.navCategoryStrip.innerHTML =
      `<button type="button" class="nav-pill ${state.activeCategory === "all" && state.quickFilter === "all" ? "active" : ""}" data-nav-cat="all">كل المنتجات (${PRODUCTS.length})</button>` +
      `<button type="button" class="nav-pill deals-pill ${dealsActive ? "active" : ""}" id="navDealsBtn">العروض</button>` +
      CATEGORIES.map(
        (c) =>
          `<button type="button" class="nav-pill ${state.activeCategory === c.id ? "active" : ""}" data-nav-cat="${escapeHTML(c.id)}">${escapeHTML(c.shortName)}</button>`
      ).join("") +
      `<span class="cod-ribbon">الدفع عند الاستلام • شحن مجاني فوق 800 ج.م</span>`;
  }

  function renderCategoriesGrid() {
    el.categoriesGrid.innerHTML = CATEGORIES.map((c) => {
      const count = PRODUCTS.filter((p) => productInCategory(p, c.id)).length;
      const isActive = String(state.activeCategory) === String(c.id);
      return `
        <button type="button" class="category-card ${isActive ? "active" : ""}" data-card-cat="${escapeHTML(c.id)}">
          <div class="category-thumb">
            <img src="${c.image}" alt="${escapeHTML(c.name)}" loading="lazy" />
          </div>
          <div class="category-meta">
            <strong>${escapeHTML(c.name)}</strong>
            <span>${escapeHTML(c.description)}</span>
            <em class="category-count">${count} ${count === 1 ? "منتج" : "منتج"}</em>
          </div>
        </button>
      `;
    }).join("");
  }

  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (!productInCategory(p, state.activeCategory)) return false;
      if (state.quickFilter === "deals" && !p.isDeal && calcDiscount(p) === 0 && !(p.offers && p.offers.length)) return false;
      if (state.quickFilter === "bestseller" && !p.isBestseller) return false;
      if (state.quickFilter === "new" && !p.isNew) return false;
      if (state.activeBrand !== "all" && p.brand !== state.activeBrand) return false;
      if (q) {
        const catNames = (p.categoryIds || [p.category])
          .map((cid) => getCategory(cid))
          .filter(Boolean)
          .map((c) => c.name)
          .join(" ");
        const hay = `${p.name} ${p.brand || ""} ${p.descriptionText || ""} ${catNames} ${p.badge || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (state.sortBy) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "discount":
        list = [...list].sort((a, b) => calcDiscount(b) - calcDiscount(a));
        break;
      default:
        break;
    }

    return list;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    const cat = state.activeCategory !== "all" ? getCategory(state.activeCategory) : null;
    let label = cat ? `قسم: <strong>${escapeHTML(cat.name)}</strong>` : "عرض <strong>كل الأقسام</strong>";
    if (state.activeBrand !== "all") {
      label += ` • علامة: <strong>${escapeHTML(state.activeBrand)}</strong>`;
    }
    if (state.searchQuery.trim()) {
      label += ` — بحث: "<strong>${escapeHTML(state.searchQuery.trim())}</strong>"`;
    }
    el.resultsSummary.innerHTML = `${label} (${list.length} منتج)`;

    if (!list.length) {
      el.productsGrid.innerHTML = `
        <div class="empty-state">
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.6" style="margin:0 auto;">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <h3>لا توجد منتجات مطابقة لبحثك</h3>
          <p>جرّب تعديل كلمة البحث أو اختيار قسم آخر لعرض جميع منتجات متجر DOT.</p>
          <button type="button" class="btn btn-dark" id="resetFiltersBtn">إعادة عرض كل المنتجات</button>
        </div>
      `;
      document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);
      return;
    }

    el.productsGrid.innerHTML = list
      .map((p) => {
        const discount = calcDiscount(p);
        const category = getCategory(p.category);
        const inWish = state.wishlist.includes(p.id);
        const hasOffer = p.offers && p.offers.length > 0;
        const imgCount = p.images ? p.images.length : 1;
        return `
          <article class="product-card" data-product-id="${escapeHTML(p.id)}">
            <div class="product-image-wrap" data-open-product="${escapeHTML(p.id)}">
              <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" />
              <div class="product-badges">
                ${p.badge ? `<span class="badge badge-dark">${escapeHTML(p.badge)}</span>` : ""}
                ${discount > 0 ? `<span class="badge badge-deal">خصم ${discount}%</span>` : ""}
                ${hasOffer ? `<span class="badge badge-teal">${escapeHTML(p.offers[0].label || "عرض باقة")}</span>` : ""}
              </div>
              ${imgCount > 1 ? `<span class="photo-count-pill">📷 ${imgCount}</span>` : ""}
              <button
                type="button"
                class="wish-btn ${inWish ? "active" : ""}"
                data-toggle-wish="${escapeHTML(p.id)}"
                aria-label="${inWish ? "إزالة من المفضلة" : "إضافة للمفضلة"}"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${inWish ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>

            <div class="product-body">
              <div class="product-category-label">
                ${escapeHTML(category ? category.shortName : "")}
                ${p.brand && p.brand !== "الاكثر مبيعا" ? ` • ${escapeHTML(p.brand)}` : ""}
              </div>
              <h3 class="product-title" data-open-product="${escapeHTML(p.id)}">${escapeHTML(p.name)}</h3>
              ${p.warranty ? `<div class="warranty-mini">✓ ${escapeHTML(p.warranty)}</div>` : ""}
              <div class="price-row">
                <span class="price-current">${formatPrice(p.price)}</span>
                <span class="price-currency">${STORE_CONFIG.currency}</span>
                ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)} ${STORE_CONFIG.currency}</span>` : ""}
              </div>
              <div class="delivery-note">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>متوفر • دفع عند الاستلام</span>
              </div>
              <div class="product-footer">
                <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-add-cart="${escapeHTML(p.id)}">أضف للسلة</button>
                <button type="button" class="btn btn-outline btn-sm" data-open-product="${escapeHTML(p.id)}">التفاصيل</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function selectCategory(catId, shouldScroll = true) {
    state.activeCategory = String(catId);
    if (state.activeCategory !== "all") state.quickFilter = "all";
    el.searchCategorySelect.value = state.activeCategory;
    updateQuickFilterButtons();
    renderNavStrip();
    renderCategoriesGrid();
    renderProducts();
    if (shouldScroll) {
      document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function updateQuickFilterButtons() {
    document.querySelectorAll("[data-quick]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.quick === state.quickFilter);
    });
  }

  function resetFilters() {
    state.activeCategory = "all";
    state.quickFilter = "all";
    state.activeBrand = "all";
    state.searchQuery = "";
    state.sortBy = "featured";
    el.searchInput.value = "";
    el.searchCategorySelect.value = "all";
    el.brandSelect.value = "all";
    el.sortSelect.value = "featured";
    updateQuickFilterButtons();
    renderNavStrip();
    renderCategoriesGrid();
    renderProducts();
  }

  function updateBadges() {
    const totals = getCartTotals();
    el.cartCountBadge.textContent = totals.itemsCount;
    el.drawerCartCount.textContent = totals.itemsCount;
    el.mCartBadge.textContent = totals.itemsCount;
    el.wishlistCountBadge.textContent = state.wishlist.length;
    el.ordersCountBadge.textContent = state.orders.length;
    el.selectedCityLabel.textContent = getGovernorate(state.selectedCityId).name;
  }

  function addToCart(productId, options = {}) {
    const product = getProduct(productId);
    if (!product) return;
    const variantObj = options.variantObj || (product.variants && product.variants[0]) || null;
    const variantLabel = variantObj ? variantObj.label : "";
    const unitPrice = options.overrideUnitPrice != null
      ? options.overrideUnitPrice
      : (variantObj ? variantObj.price : product.price);
    const qty = options.qty || 1;
    const offer = options.offer || null;

    const existing = state.cart.find(
      (i) => i.id === product.id && i.variant === variantLabel && (i.unitPrice || product.price) === unitPrice
    );
    if (existing) {
      existing.qty = Math.min(product.maxQty || 10, existing.qty + qty);
      if (offer) {
        existing.offerLabel = offer.label;
        existing.offerQty = offer.qty;
        existing.offerTotal = offer.total;
      }
    } else {
      state.cart.push({
        id: product.id,
        variant: variantLabel,
        unitPrice,
        qty: Math.min(product.maxQty || 10, qty),
        offerLabel: offer ? offer.label : "",
        offerQty: offer ? offer.qty : 0,
        offerTotal: offer ? offer.total : 0
      });
    }
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateBadges();
    renderCartDrawer();
    showToast(`تمت إضافة "${product.name.slice(0, 26)}${product.name.length > 26 ? "..." : ""}" للسلة`);
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    const product = getProduct(item.id);
    const nextQty = item.qty + delta;
    if (nextQty <= 0) {
      state.cart.splice(index, 1);
    } else {
      item.qty = Math.min(product ? product.maxQty || 10 : 10, nextQty);
    }
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateBadges();
    renderCartDrawer();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateBadges();
    renderCartDrawer();
  }

  function toggleWishlist(productId) {
    const pid = String(productId);
    const idx = state.wishlist.indexOf(pid);
    if (idx === -1) {
      state.wishlist.push(pid);
      showToast("تم الحفظ في قائمة المفضلة");
    } else {
      state.wishlist.splice(idx, 1);
      showToast("تمت الإزالة من المفضلة");
    }
    saveJSON(STORAGE_KEYS.wishlist, state.wishlist);
    updateBadges();
    renderProducts();
    renderWishlistDrawer();
  }

  const overlays = ["cartDrawer", "wishlistDrawer", "ordersDrawer", "productModal", "checkoutModal", "cityModal", "infoModal"];

  function closeAllOverlays() {
    overlays.forEach((id) => {
      const node = document.getElementById(id);
      if (node) node.classList.remove("open");
    });
    el.backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function openOverlay(id) {
    closeAllOverlays();
    document.getElementById(id).classList.add("open");
    el.backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function renderCartDrawer() {
    const totals = getCartTotals();

    if (!state.cart.length) {
      el.cartDrawerBody.innerHTML = `
        <div class="empty-state" style="border:none; padding:42px 10px;">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.5" style="margin:0 auto;">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <h3>سلة التسوق فارغة حالياً</h3>
          <p>أضف منتجات من الأقسام الجاهزة لمتابعة طلبك بسهولة.</p>
          <button type="button" class="btn btn-primary" data-close="cartDrawer">ابدأ التسوق</button>
        </div>
      `;
      el.cartDrawerFooter.innerHTML = "";
      return;
    }

    const progressPct = Math.min(100, Math.round((totals.subtotal / totals.freeOver) * 100));
    const progressText =
      totals.remainingForFree === 0
        ? "مبروك! حصلت على شحن مجاني لطلبك 🎉"
        : `أضف بقيمة ${formatPrice(totals.remainingForFree)} ${STORE_CONFIG.currency} للحصول على شحن مجاني`;

    el.cartDrawerBody.innerHTML = `
      <div class="shipping-progress">
        <div>${progressText}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>
      </div>
      ${state.cart
        .map((item, idx) => {
          const p = getProduct(item.id);
          if (!p) return "";
          const lineTotal = getCartItemLineTotal(item);
          const bundleApplied = item.offerQty && item.offerTotal && item.qty >= item.offerQty;
          return `
            <div class="cart-item">
              <div class="cart-item-img"><img src="${p.image}" alt="${escapeHTML(p.name)}" /></div>
              <div>
                <h4 class="cart-item-title">${escapeHTML(p.name)}</h4>
                ${item.variant ? `<div class="cart-item-variant">الاختيار: ${escapeHTML(item.variant)}</div>` : ""}
                ${bundleApplied ? `<div class="offer-applied-tag">✓ ${escapeHTML(item.offerLabel)}</div>` : ""}
                <div class="cart-item-bottom">
                  <div class="qty-stepper">
                    <button type="button" data-qty-dec="${idx}" aria-label="تقليل الكمية">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-qty-inc="${idx}" aria-label="زيادة الكمية">+</button>
                  </div>
                  <strong>${formatPrice(lineTotal)} ${STORE_CONFIG.currency}</strong>
                  <button type="button" class="remove-item-btn" data-remove-cart="${idx}">حذف</button>
                </div>
              </div>
            </div>
          `;
        })
        .join("")}
    `;

    el.cartDrawerFooter.innerHTML = `
      <div class="summary-row"><span>المجموع الفرعي</span><span>${formatPrice(totals.subtotal)} ${STORE_CONFIG.currency}</span></div>
      <div class="summary-row"><span>الشحن (${escapeHTML(totals.gov.name)} • ${escapeHTML(totals.eta)})</span><span>${totals.shipping === 0 ? "مجاني" : `${formatPrice(totals.shipping)} ${STORE_CONFIG.currency}`}</span></div>
      <div class="summary-row total"><span>الإجمالي</span><span>${formatPrice(totals.total)} ${STORE_CONFIG.currency}</span></div>
      <button type="button" class="btn btn-primary btn-full" id="proceedCheckoutBtn">إتمام الطلب (الدفع عند الاستلام)</button>
    `;

    document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);
  }

  function renderWishlistDrawer() {
    if (!state.wishlist.length) {
      el.wishlistDrawerBody.innerHTML = `
        <div class="empty-state" style="border:none; padding:42px 10px;">
          <h3>لا توجد منتجات في المفضلة</h3>
          <p>اضغط على أيقونة القلب لحفظ المنتجات التي تعجبك والرجوع لها لاحقاً.</p>
        </div>
      `;
      return;
    }

    el.wishlistDrawerBody.innerHTML = state.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return "";
        return `
          <div class="cart-item">
            <div class="cart-item-img"><img src="${p.image}" alt="${escapeHTML(p.name)}" /></div>
            <div>
              <h4 class="cart-item-title">${escapeHTML(p.name)}</h4>
              <div class="cart-item-variant">${formatPrice(p.price)} ${STORE_CONFIG.currency}</div>
              <div class="cart-item-bottom">
                <button type="button" class="btn btn-primary btn-sm" data-add-cart="${escapeHTML(p.id)}">أضف للسلة</button>
                <button type="button" class="remove-item-btn" data-toggle-wish="${escapeHTML(p.id)}">إزالة</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderOrdersDrawer() {
    if (!state.orders.length) {
      el.ordersDrawerBody.innerHTML = `
        <div class="empty-state" style="border:none; padding:42px 10px;">
          <h3>لم تقم بتسجيل أي طلب بعد</h3>
          <p>بعد تأكيد طلبك (دفع عند الاستلام أو عبر واتساب) ستجد تفاصيله محفوظة هنا.</p>
        </div>
      `;
      return;
    }

    el.ordersDrawerBody.innerHTML = state.orders
      .map(
        (order) => `
          <div class="order-card">
            <div class="order-card-head">
              <strong>طلب #${escapeHTML(order.orderNumber)}</strong>
              <span class="status-pill">${order.method === "whatsapp" ? "مُرسل عبر واتساب" : "الدفع عند الاستلام"}</span>
            </div>
            <div style="font-size:0.8rem; color:#4b5c54; margin-bottom:6px;">
              ${escapeHTML(order.date)} • ${escapeHTML(order.customer.city)} ${order.customer.area ? `(${escapeHTML(order.customer.area)})` : ""} — ${escapeHTML(order.customer.name)}
            </div>
            <ul style="margin:0 0 8px; padding-right:18px; font-size:0.82rem;">
              ${order.items
                .map(
                  (i) =>
                    `<li>${escapeHTML(i.name)} × ${i.qty} ${i.variant ? `(${escapeHTML(i.variant)})` : ""} — ${formatPrice(i.lineTotal || i.price * i.qty)} ${STORE_CONFIG.currency}</li>`
                )
                .join("")}
            </ul>
            ${order.coupon ? `<div style="font-size:0.78rem; color:var(--teal); font-weight:700; margin-bottom:6px;">كود الخصم: ${escapeHTML(order.coupon)}</div>` : ""}
            <div style="display:flex; justify-content:space-between; font-size:0.88rem; font-weight:900; border-top:1px solid var(--border); padding-top:7px;">
              <span>الإجمالي عند الاستلام</span>
              <span>${formatPrice(order.total)} ${STORE_CONFIG.currency}</span>
            </div>
          </div>
        `
      )
      .join("");
  }

  // مودال تفاصيل المنتج مع المعرض الكامل والمتغيرات والعروض والأسئلة والمنتجات المقترحة
  function openProductModal(productId) {
    const p = getProduct(productId);
    if (!p) return;
    state.activeProductModal = p;
    state.activeVariantObj = (p.variants && p.variants.find((v) => v.available)) || (p.variants && p.variants[0]) || null;
    state.activeOfferObj = null;
    state.activeModalQty = p.minQty || 1;
    state.activeImageIdx = 0;

    const category = getCategory(p.category);
    const images = p.images && p.images.length ? p.images : [p.image];
    const currentPrice = state.activeVariantObj ? state.activeVariantObj.price : p.price;
    const discount = p.oldPrice && p.oldPrice > currentPrice ? Math.round(((p.oldPrice - currentPrice) / p.oldPrice) * 100) : 0;
    const related = (p.relatedIds || []).map((id) => getProduct(id)).filter(Boolean);

    el.productModalTitle.textContent = category ? category.name : "تفاصيل المنتج";

    el.productModalBody.innerHTML = `
      <div class="product-modal-grid">
        <div class="gallery-col">
          <div class="modal-img-box">
            <img id="modalMainImg" src="${images[0]}" alt="${escapeHTML(p.name)}" />
          </div>
          ${
            images.length > 1
              ? `<div class="gallery-thumbs" id="modalThumbs">
                  ${images
                    .map(
                      (img, idx) => `
                      <button type="button" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-thumb-idx="${idx}">
                        <img src="${img}" alt="${escapeHTML(p.name)} - صورة ${idx + 1}" loading="lazy" />
                      </button>
                    `
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
        <div>
          <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
            ${p.brand ? `<span class="badge badge-dark">${escapeHTML(p.brand)}</span>` : ""}
            ${p.badge ? `<span class="badge badge-teal">${escapeHTML(p.badge)}</span>` : ""}
            ${discount > 0 ? `<span class="badge badge-deal" id="modalDiscountBadge">وفر ${discount}%</span>` : ""}
          </div>
          <h3 style="margin:0 0 8px; font-size:1.25rem; font-weight:900; line-height:1.4;">${escapeHTML(p.name)}</h3>
          <div class="price-row" style="margin-bottom:10px;">
            <span class="price-current" style="font-size:1.55rem;" id="modalPriceVal">${formatPrice(currentPrice)}</span>
            <span class="price-currency">${STORE_CONFIG.currency}</span>
            ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)} ${STORE_CONFIG.currency}</span>` : ""}
          </div>
          ${p.warranty ? `<div class="warranty-box">🛡️ الضمان: <strong>${escapeHTML(p.warranty)}</strong></div>` : ""}

          ${
            p.variants && p.variants.length
              ? `
            <div class="variant-group">
              <label>اختر النوع / اللون / المقاس:</label>
              <div class="variant-options" id="modalVariantOptions">
                ${p.variants
                  .map(
                    (v, i) =>
                      `<button type="button" class="variant-pill ${state.activeVariantObj === v ? "active" : ""}" data-variant-idx="${i}" ${!v.available ? "disabled" : ""}>
                        ${escapeHTML(v.label)} — ${formatPrice(v.price)} ${STORE_CONFIG.currency}
                      </button>`
                  )
                  .join("")}
              </div>
            </div>
          `
              : ""
          }

          ${
            p.offers && p.offers.length
              ? `
            <div class="offer-box-list">
              <label>عروض التوفير المتاحة:</label>
              ${p.offers
                .map(
                  (o, i) => `
                  <button type="button" class="offer-select-card" data-offer-idx="${i}">
                    <strong>${escapeHTML(o.label)}</strong>
                    <span>${o.qty} قطع بـ ${formatPrice(o.total)} ${STORE_CONFIG.currency} بدلاً من ${formatPrice(currentPrice * o.qty)} ${STORE_CONFIG.currency}</span>
                  </button>
                `
                )
                .join("")}
            </div>
          `
              : ""
          }

          <div style="display:flex; align-items:center; gap:10px; margin:16px 0;">
            <div class="qty-stepper" style="height:44px;">
              <button type="button" id="modalQtyDec" style="width:36px; height:42px;">−</button>
              <span id="modalQtyVal" style="min-width:34px;">${state.activeModalQty}</span>
              <button type="button" id="modalQtyInc" style="width:36px; height:42px;">+</button>
            </div>
            <button type="button" class="btn btn-primary" style="flex:1; height:44px;" id="modalAddBtn">أضف للسلة</button>
          </div>

          <div class="delivery-note" style="margin-bottom:12px;">
            <span>✓ متوفر • شحن خلال 2-4 أيام • دفع عند الاستلام</span>
          </div>

          ${
            p.bump
              ? `
            <div class="bump-card">
              <img src="${p.bump.image}" alt="${escapeHTML(p.bump.name)}" />
              <div style="flex:1; min-width:0;">
                <div class="bump-eyebrow">أضفه مع طلبك</div>
                <strong>${escapeHTML(p.bump.name)}</strong>
                <div class="bump-price">
                  ${formatPrice(p.bump.price)} ${STORE_CONFIG.currency}
                  ${p.bump.original > p.bump.price ? `<span class="price-old">${formatPrice(p.bump.original)} ${STORE_CONFIG.currency}</span>` : ""}
                  ${p.bump.discount > 0 ? `<span class="badge badge-deal">خصم ${p.bump.discount}%</span>` : ""}
                </div>
              </div>
              <button type="button" class="btn btn-dark btn-sm" id="modalAddBumpBtn">+ أضف</button>
            </div>
          `
              : ""
          }

          ${
            p.descriptionHtml
              ? `<div class="product-rich-desc"><h4>وصف المنتج</h4><div>${p.descriptionHtml}</div></div>`
              : ""
          }

          ${
            p.faqs && p.faqs.length
              ? `<div class="product-faqs">
                  <h4>مواصفات وتفاصيل إضافية</h4>
                  ${p.faqs
                    .map(
                      (f) => `
                      <details class="faq-item mini" open>
                        <summary>${escapeHTML(f.q)}</summary>
                        <div class="faq-answer">${f.aHtml}</div>
                      </details>
                    `
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
      </div>

      ${
        related.length
          ? `<div class="related-section">
              <h4>منتجات مشابهة قد تعجبك</h4>
              <div class="related-grid">
                ${related
                  .map(
                    (r) => `
                    <button type="button" class="related-card" data-open-product="${escapeHTML(r.id)}">
                      <img src="${r.image}" alt="${escapeHTML(r.name)}" loading="lazy" />
                      <strong>${escapeHTML(r.name)}</strong>
                      <span>${formatPrice(r.price)} ${STORE_CONFIG.currency}</span>
                    </button>
                  `
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    `;

    // Gallery thumbs
    el.productModalBody.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.thumbIdx);
        state.activeImageIdx = idx;
        document.getElementById("modalMainImg").src = images[idx];
        el.productModalBody.querySelectorAll("[data-thumb-idx]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    // Variants
    el.productModalBody.querySelectorAll("[data-variant-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.variantIdx);
        state.activeVariantObj = p.variants[idx];
        el.productModalBody.querySelectorAll("[data-variant-idx]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("modalPriceVal").textContent = formatPrice(state.activeVariantObj.price);
      });
    });

    // Offers
    el.productModalBody.querySelectorAll("[data-offer-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.offerIdx);
        const already = btn.classList.contains("active");
        el.productModalBody.querySelectorAll("[data-offer-idx]").forEach((b) => b.classList.remove("active"));
        if (already) {
          state.activeOfferObj = null;
          state.activeModalQty = 1;
        } else {
          state.activeOfferObj = p.offers[idx];
          btn.classList.add("active");
          state.activeModalQty = state.activeOfferObj.qty;
        }
        document.getElementById("modalQtyVal").textContent = state.activeModalQty;
      });
    });

    // Qty controls
    document.getElementById("modalQtyDec").addEventListener("click", () => {
      state.activeModalQty = Math.max(p.minQty || 1, state.activeModalQty - 1);
      document.getElementById("modalQtyVal").textContent = state.activeModalQty;
    });
    document.getElementById("modalQtyInc").addEventListener("click", () => {
      state.activeModalQty = Math.min(p.maxQty || 10, state.activeModalQty + 1);
      document.getElementById("modalQtyVal").textContent = state.activeModalQty;
    });

    document.getElementById("modalAddBtn").addEventListener("click", () => {
      addToCart(p.id, {
        variantObj: state.activeVariantObj,
        qty: state.activeModalQty,
        offer: state.activeOfferObj
      });
      closeAllOverlays();
      openOverlay("cartDrawer");
    });

    const bumpBtn = document.getElementById("modalAddBumpBtn");
    if (bumpBtn && p.bump) {
      bumpBtn.addEventListener("click", () => {
        addToCart(p.bump.id, { overrideUnitPrice: p.bump.price, qty: 1 });
      });
    }

    openOverlay("productModal");
    document.querySelector("#productModal .modal-card").scrollTop = 0;
  }

  function renderAreaOptions(govId, selectedArea = "") {
    const gov = getGovernorate(govId);
    const areas = gov.areas || [];
    if (!areas.length) return `<option value="المركز الرئيسي">المركز الرئيسي</option>`;
    return areas
      .map(
        (a) =>
          `<option value="${escapeHTML(a.name)}" ${a.name === selectedArea ? "selected" : ""}>${escapeHTML(a.name)}</option>`
      )
      .join("");
  }

  function openCheckoutModal() {
    if (!state.cart.length) {
      showToast("السلة فارغة — أضف منتجات أولاً");
      return;
    }
    const totals = getCartTotals();
    state.checkoutMethod = "cod";

    el.checkoutModalBody.innerHTML = `
      <div class="cod-notice">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="flex-shrink:0; margin-top:2px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        <div><strong>الدفع عند الاستلام:</strong> ادفع نقداً بعد استلام طلبك وفحصه، أو أرسل الطلب مباشرة عبر واتساب على الرقم <strong>${escapeHTML(STORE_CONFIG.phone)}</strong>.</div>
      </div>

      <form id="checkoutForm">
        <div class="order-method-cards">
          <button type="button" class="method-card active" data-method="cod">
            <strong>الدفع عند الاستلام</strong>
            <span>تأكيد الطلب وحفظه في طلباتي</span>
          </button>
          <button type="button" class="method-card" data-method="whatsapp">
            <strong>إرسال عبر واتساب</strong>
            <span>تجهيز رسالة الطلب تلقائياً</span>
          </button>
        </div>

        <div class="form-grid">
          <div class="form-field">
            <label for="custName">الاسم الكامل *</label>
            <input id="custName" type="text" required placeholder="مثال: أحمد محمد" />
          </div>
          <div class="form-field">
            <label for="custPhone">رقم الهاتف *</label>
            <input id="custPhone" type="tel" required placeholder="01xxxxxxxxx" />
          </div>
          <div class="form-field">
            <label for="custCity">المحافظة *</label>
            <select id="custCity" required>
              ${STORE_CONFIG.governorates
                .map(
                  (g) =>
                    `<option value="${escapeHTML(g.id)}" ${g.id === state.selectedCityId ? "selected" : ""}>${escapeHTML(g.name)} (${g.cost} ${STORE_CONFIG.currency})</option>`
                )
                .join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="custArea">المنطقة / المركز *</label>
            <select id="custArea" required>
              ${renderAreaOptions(state.selectedCityId)}
            </select>
          </div>
          <div class="form-field full">
            <label for="custAddress">العنوان بالتفصيل *</label>
            <input id="custAddress" type="text" required placeholder="اسم الشارع، رقم العمارة، الدور، الشقة" />
          </div>
          <div class="form-field">
            <label for="custCoupon">كود الخصم (اختياري)</label>
            <input id="custCoupon" type="text" placeholder="${STORE_CONFIG.coupon ? escapeHTML(STORE_CONFIG.coupon.code) : "مثال: WELCOME10"}" />
          </div>
          <div class="form-field">
            <label for="custNotes">ملاحظات للمندوب (اختياري)</label>
            <input id="custNotes" type="text" placeholder="أفضل وقت للتواصل..." />
          </div>
        </div>

        <div id="checkoutSummaryBox" style="background:var(--surface-alt); border:1px solid var(--border); border-radius:12px; padding:12px 14px; margin:8px 0 16px;">
          <div class="summary-row"><span>عدد المنتجات</span><span>${totals.itemsCount} منتج</span></div>
          <div class="summary-row"><span>قيمة الطلب</span><span>${formatPrice(totals.subtotal)} ${STORE_CONFIG.currency}</span></div>
          <div class="summary-row"><span>الشحن (${escapeHTML(totals.gov.name)} • ${escapeHTML(totals.eta)})</span><span id="chkShipVal">${totals.shipping === 0 ? "مجاني" : `${formatPrice(totals.shipping)} ${STORE_CONFIG.currency}`}</span></div>
          <div class="summary-row total" style="margin-bottom:0;"><span>الإجمالي عند الاستلام</span><span id="chkTotalVal">${formatPrice(totals.total)} ${STORE_CONFIG.currency}</span></div>
        </div>

        <button type="submit" class="btn btn-primary btn-full" id="confirmOrderBtn">تأكيد الطلب (الدفع عند الاستلام)</button>
      </form>
    `;

    const citySel = document.getElementById("custCity");
    const areaSel = document.getElementById("custArea");

    function updateCheckoutSummary() {
      const t = getCartTotals(citySel.value, areaSel.value);
      document.getElementById("checkoutSummaryBox").innerHTML = `
        <div class="summary-row"><span>عدد المنتجات</span><span>${t.itemsCount} منتج</span></div>
        <div class="summary-row"><span>قيمة الطلب</span><span>${formatPrice(t.subtotal)} ${STORE_CONFIG.currency}</span></div>
        <div class="summary-row"><span>الشحن (${escapeHTML(t.gov.name)} • ${escapeHTML(t.eta)})</span><span>${t.shipping === 0 ? "مجاني" : `${formatPrice(t.shipping)} ${STORE_CONFIG.currency}`}</span></div>
        <div class="summary-row total" style="margin-bottom:0;"><span>الإجمالي عند الاستلام</span><span>${formatPrice(t.total)} ${STORE_CONFIG.currency}</span></div>
      `;
    }

    citySel.addEventListener("change", () => {
      areaSel.innerHTML = renderAreaOptions(citySel.value);
      updateCheckoutSummary();
    });
    areaSel.addEventListener("change", updateCheckoutSummary);

    el.checkoutModalBody.querySelectorAll("[data-method]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.checkoutMethod = btn.dataset.method;
        el.checkoutModalBody.querySelectorAll("[data-method]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const submitBtn = document.getElementById("confirmOrderBtn");
        if (state.checkoutMethod === "whatsapp") {
          submitBtn.textContent = "تأكيد وإرسال الطلب عبر واتساب";
          submitBtn.className = "btn btn-whatsapp btn-full";
        } else {
          submitBtn.textContent = "تأكيد الطلب (الدفع عند الاستلام)";
          submitBtn.className = "btn btn-primary btn-full";
        }
      });
    });

    document.getElementById("checkoutForm").addEventListener("submit", handleOrderSubmit);
    openOverlay("checkoutModal");
  }

  function handleOrderSubmit(e) {
    e.preventDefault();
    const cityId = document.getElementById("custCity").value;
    const areaName = document.getElementById("custArea").value;
    const totals = getCartTotals(cityId, areaName);
    const gov = getGovernorate(cityId);
    const customer = {
      name: document.getElementById("custName").value.trim(),
      phone: document.getElementById("custPhone").value.trim(),
      city: gov.name,
      cityId: gov.id,
      area: areaName,
      address: document.getElementById("custAddress").value.trim(),
      notes: document.getElementById("custNotes").value.trim()
    };
    const coupon = document.getElementById("custCoupon").value.trim().toUpperCase();

    if (!customer.name || !customer.phone || !customer.address) {
      showToast("يرجى استكمال بيانات التوصيل المطلوبة");
      return;
    }

    const orderNumber = "DOT-" + String(Date.now()).slice(-6);
    const itemsSnapshot = state.cart.map((item) => {
      const p = getProduct(item.id);
      const lineTotal = getCartItemLineTotal(item);
      return {
        id: item.id,
        name: p ? p.name : "",
        price: item.unitPrice || (p ? p.price : 0),
        variant: item.variant,
        qty: item.qty,
        lineTotal,
        offerLabel: item.offerLabel || ""
      };
    });

    const newOrder = {
      orderNumber,
      date: new Date().toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" }),
      customer,
      coupon,
      items: itemsSnapshot,
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      total: totals.total,
      method: state.checkoutMethod
    };

    state.orders.unshift(newOrder);
    state.selectedCityId = gov.id;
    state.cart = [];
    saveJSON(STORAGE_KEYS.orders, state.orders);
    saveJSON(STORAGE_KEYS.city, state.selectedCityId);
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateBadges();
    renderCartDrawer();
    renderOrdersDrawer();

    const lines = [
      `مرحباً متجر DOT، أرغب في تأكيد طلب رقم #${orderNumber}`,
      `الاسم: ${customer.name}`,
      `الهاتف: ${customer.phone}`,
      `العنوان: ${customer.city} - ${customer.area} - ${customer.address}`,
      coupon ? `كود الخصم: ${coupon} (برجاء التأكيد)` : "",
      customer.notes ? `ملاحظات: ${customer.notes}` : "",
      "---- المنتجات ----",
      ...itemsSnapshot.map(
        (i) =>
          `- ${i.name}${i.variant ? ` (${i.variant})` : ""} × ${i.qty} = ${formatPrice(i.lineTotal)} ${STORE_CONFIG.currency}${i.offerLabel ? ` [${i.offerLabel}]` : ""}`
      ),
      `الشحن (${gov.name} - ${totals.eta}): ${totals.shipping === 0 ? "مجاني" : `${formatPrice(totals.shipping)} ${STORE_CONFIG.currency}`}`,
      `الإجمالي عند الاستلام: ${formatPrice(totals.total)} ${STORE_CONFIG.currency}`
    ].filter(Boolean);
    const whatsappURL = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;

    el.checkoutModalBody.innerHTML = `
      <div class="order-success-box">
        <div class="success-circle">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 style="margin:0 0 6px; font-size:1.3rem; font-weight:900;">تم تسجيل طلبك بنجاح!</h3>
        <p style="margin:0 0 12px; color:var(--text-muted); font-size:0.9rem;">
          رقم الطلب: <strong>#${orderNumber}</strong><br />
          الإجمالي عند الاستلام: <strong>${formatPrice(totals.total)} ${STORE_CONFIG.currency}</strong>
          ${coupon ? `<br />كود الخصم المسجل: <strong>${escapeHTML(coupon)}</strong>` : ""}
        </p>
        <p style="margin:0 0 18px; color:var(--text-subtle); font-size:0.83rem;">
          أرسل نسخة من الطلب مباشرة لواتساب المتجر لتأكيد الشحن فوراً.
        </p>
        <div style="display:flex; flex-direction:column; gap:10px; max-width:340px; margin:0 auto;">
          <a href="${whatsappURL}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">إرسال الطلب عبر واتساب</a>
          <button type="button" class="btn btn-dark btn-full" id="viewOrdersAfterSuccessBtn">عرض طلباتي</button>
          <button type="button" class="btn btn-outline btn-full" data-close="checkoutModal">مواصلة التسوق</button>
        </div>
      </div>
    `;

    document.getElementById("viewOrdersAfterSuccessBtn").addEventListener("click", () => {
      renderOrdersDrawer();
      openOverlay("ordersDrawer");
    });

    showToast(`تم تسجيل الطلب #${orderNumber} بنجاح`);
  }

  function openCityModal() {
    el.cityModalBody.innerHTML = `
      <p style="margin:0 0 12px; font-size:0.88rem; color:var(--text-muted);">
        اختر محافظتك لعرض تكلفة الشحن وموعد التوصيل المتوقع (شحن مجاني فوق ${formatPrice(STORE_CONFIG.freeShippingThreshold)} ${STORE_CONFIG.currency}):
      </p>
      <div class="city-grid">
        ${STORE_CONFIG.governorates
          .map(
            (g) =>
              `<button type="button" class="city-option-btn ${g.id === state.selectedCityId ? "active" : ""}" data-pick-city="${escapeHTML(g.id)}">
                <strong>${escapeHTML(g.name)}</strong>
                <span>${g.cost} ${STORE_CONFIG.currency} • ${escapeHTML(g.eta)}</span>
              </button>`
          )
          .join("")}
      </div>
    `;
    el.cityModalBody.querySelectorAll("[data-pick-city]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCityId = btn.dataset.pickCity;
        saveJSON(STORAGE_KEYS.city, state.selectedCityId);
        updateBadges();
        renderCartDrawer();
        closeAllOverlays();
        showToast(`تم تحديث التوصيل إلى: ${getGovernorate(state.selectedCityId).name}`);
      });
    });
    openOverlay("cityModal");
  }

  function openInfoModal(type) {
    if (type === "about") {
      el.infoModalTitle.textContent = "عن متجر DOT";
      el.infoModalBody.innerHTML = (STORE_PAGES.about || [])
        .map(
          (s) => `
          <div class="info-block">
            ${s.eyebrow ? `<div class="section-eyebrow">${escapeHTML(s.eyebrow)}</div>` : ""}
            <h3>${escapeHTML(s.title)}</h3>
            <p>${escapeHTML(s.body)}</p>
          </div>
        `
        )
        .join("");
    } else if (type === "returns") {
      const r = STORE_PAGES.returns || {};
      el.infoModalTitle.textContent = r.title || "الاستبدال والاسترجاع";
      el.infoModalBody.innerHTML = `
        <p style="margin-top:0; font-size:0.92rem; color:var(--text-muted);">${escapeHTML(r.intro || "")}</p>
        <h3 style="margin:14px 0 8px;">خطوات الاستبدال</h3>
        <div class="steps-list">
          ${(r.steps || [])
            .map(
              (st, idx) => `
              <div class="step-item">
                <span class="step-num">${idx + 1}</span>
                <div><strong>${escapeHTML(st.title)}</strong><span>${escapeHTML(st.text)}</span></div>
              </div>
            `
            )
            .join("")}
        </div>
        <h3 style="margin:16px 0 8px;">الشروط</h3>
        <ul class="conditions-list">
          ${(r.conditions || []).map((c) => `<li>${escapeHTML(c)}</li>`).join("")}
        </ul>
      `;
    } else if (type === "contact") {
      const c = STORE_PAGES.contact || {};
      el.infoModalTitle.textContent = c.title || "تواصل معنا";
      el.infoModalBody.innerHTML = `
        <p style="margin-top:0; font-size:0.92rem; color:var(--text-muted);">${escapeHTML(c.intro || "")}</p>
        <div class="contact-cards">
          <a href="https://wa.me/${escapeHTML(c.whatsapp)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">💬 محادثة واتساب مباشرة (${escapeHTML(c.phone)})</a>
          <a href="tel:${escapeHTML(c.phone)}" class="btn btn-primary btn-full">📞 اتصال هاتفي: ${escapeHTML(c.phone)}</a>
          <a href="mailto:${escapeHTML(c.email)}" class="btn btn-outline btn-full">✉️ البريد الإلكتروني: ${escapeHTML(c.email)}</a>
          ${c.facebook ? `<a href="${escapeHTML(c.facebook)}" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-full">🌐 صفحتنا على فيسبوك</a>` : ""}
        </div>
      `;
    }
    openOverlay("infoModal");
  }

  function startDealsCountdown() {
    const endKey = "dot_store_deals_end_v2";
    let endTime = Number(sessionStorage.getItem(endKey));
    if (!endTime || endTime <= Date.now()) {
      endTime = Date.now() + (8 * 3600 + 42 * 60 + 19) * 1000;
      sessionStorage.setItem(endKey, String(endTime));
    }

    function tick() {
      let diff = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      const h = Math.floor(diff / 3600);
      diff %= 3600;
      const m = Math.floor(diff / 60);
      const s = diff % 60;
      const hEl = document.getElementById("cdHours");
      const mEl = document.getElementById("cdMinutes");
      const sEl = document.getElementById("cdSeconds");
      if (hEl) hEl.textContent = String(h).padStart(2, "0");
      if (mEl) mEl.textContent = String(m).padStart(2, "0");
      if (sEl) sEl.textContent = String(s).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  function bindEvents() {
    el.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.searchQuery = el.searchInput.value;
      state.activeCategory = el.searchCategorySelect.value;
      renderNavStrip();
      renderCategoriesGrid();
      renderProducts();
      document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    el.searchInput.addEventListener("input", () => {
      state.searchQuery = el.searchInput.value;
      renderProducts();
    });

    el.searchCategorySelect.addEventListener("change", () => {
      selectCategory(el.searchCategorySelect.value, false);
    });

    el.brandSelect.addEventListener("change", () => {
      state.activeBrand = el.brandSelect.value;
      renderProducts();
    });

    el.sortSelect.addEventListener("change", () => {
      state.sortBy = el.sortSelect.value;
      renderProducts();
    });

    document.querySelectorAll("[data-quick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quickFilter = btn.dataset.quick;
        updateQuickFilterButtons();
        renderNavStrip();
        renderProducts();
      });
    });

    document.getElementById("logoBtn").addEventListener("click", (e) => {
      e.preventDefault();
      resetFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("heroDealsBtn").addEventListener("click", () => {
      state.activeCategory = "all";
      state.quickFilter = "deals";
      updateQuickFilterButtons();
      renderNavStrip();
      renderCategoriesGrid();
      renderProducts();
      document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.getElementById("showAllCategoriesBtn").addEventListener("click", () => selectCategory("all", true));
    document.getElementById("cityTriggerBtn").addEventListener("click", openCityModal);
    document.getElementById("cartBtn").addEventListener("click", () => {
      renderCartDrawer();
      openOverlay("cartDrawer");
    });
    document.getElementById("wishlistBtn").addEventListener("click", () => {
      renderWishlistDrawer();
      openOverlay("wishlistDrawer");
    });
    document.getElementById("ordersBtn").addEventListener("click", () => {
      renderOrdersDrawer();
      openOverlay("ordersDrawer");
    });

    // Footer & FAQ links
    document.getElementById("footerOrdersLink").addEventListener("click", () => {
      renderOrdersDrawer();
      openOverlay("ordersDrawer");
    });
    document.getElementById("footerWishlistLink").addEventListener("click", () => {
      renderWishlistDrawer();
      openOverlay("wishlistDrawer");
    });
    document.getElementById("footerAboutLink").addEventListener("click", () => openInfoModal("about"));
    document.getElementById("footerReturnsLink").addEventListener("click", () => openInfoModal("returns"));
    document.getElementById("footerContactLink").addEventListener("click", () => openInfoModal("contact"));
    document.getElementById("openReturnsFromFaq").addEventListener("click", () => openInfoModal("returns"));

    // Mobile nav
    document.getElementById("mNavHome").addEventListener("click", () => {
      resetFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.getElementById("mNavCats").addEventListener("click", () => {
      document.getElementById("categoriesSection").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("mNavInfo").addEventListener("click", () => openInfoModal("contact"));
    document.getElementById("mNavCart").addEventListener("click", () => {
      renderCartDrawer();
      openOverlay("cartDrawer");
    });

    el.backdrop.addEventListener("click", closeAllOverlays);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) {
        closeAllOverlays();
        return;
      }
      const navCat = e.target.closest("[data-nav-cat]");
      if (navCat) {
        state.quickFilter = "all";
        selectCategory(navCat.dataset.navCat, true);
        return;
      }
      if (e.target.closest("#navDealsBtn")) {
        state.activeCategory = "all";
        state.quickFilter = "deals";
        updateQuickFilterButtons();
        renderNavStrip();
        renderCategoriesGrid();
        renderProducts();
        document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const cardCat = e.target.closest("[data-card-cat]");
      if (cardCat) {
        selectCategory(cardCat.dataset.cardCat, true);
        return;
      }
      const footerCat = e.target.closest("[data-select-cat]");
      if (footerCat) {
        selectCategory(footerCat.dataset.selectCat, true);
        return;
      }
      const wishBtn = e.target.closest("[data-toggle-wish]");
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }
      const addBtn = e.target.closest("[data-add-cart]");
      if (addBtn) {
        e.stopPropagation();
        const p = getProduct(addBtn.dataset.addCart);
        if (p && p.variants && p.variants.length > 1) {
          openProductModal(p.id);
        } else {
          addToCart(addBtn.dataset.addCart);
        }
        return;
      }
      const openProd = e.target.closest("[data-open-product]");
      if (openProd) {
        openProductModal(openProd.dataset.openProduct);
        return;
      }
      const qtyDec = e.target.closest("[data-qty-dec]");
      if (qtyDec) {
        updateCartQty(Number(qtyDec.dataset.qtyDec), -1);
        return;
      }
      const qtyInc = e.target.closest("[data-qty-inc]");
      if (qtyInc) {
        updateCartQty(Number(qtyInc.dataset.qtyInc), 1);
        return;
      }
      const removeBtn = e.target.closest("[data-remove-cart]");
      if (removeBtn) {
        removeCartItem(Number(removeBtn.dataset.removeCart));
      }
    });
  }

  function init() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    initBrandAndSections();
    initCategoriesUI();
    renderProducts();
    updateBadges();
    bindEvents();
    startDealsCountdown();
  }

  init();
})();
