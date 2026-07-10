/* ===========================================================
   SS Gadget & Exchange Shop — core script
   Shared header/footer, EN/BN language toggle, WhatsApp helpers,
   product rendering & filters, exchange form.
   =========================================================== */

const SHOP = {
  name: "SS Gadget & Exchange Shop",
  waNumber: "8801721928286",          // WhatsApp (Bangladesh intl format)
  phoneDisplay: "01721-928286",
  email: "ssgadget2024@gmail.com",
  mapsLink: "https://maps.app.goo.gl/ryEdCnwnVWEfo3Bm9",
  mapsEmbed: "https://maps.google.com/maps?q=SS+Gadget+%26+Exchange+Shop&z=16&output=embed",
  facebook: "#",
  addressEN: "Visit our shop — tap “Get Directions” for the exact location on Google Maps.",
  addressBN: "আমাদের দোকানে আসুন — সঠিক অবস্থানের জন্য “Get Directions” এ ট্যাপ করুন।",
};

const money = n => "৳" + Number(n).toLocaleString("en-BD");
const waLink = msg => `https://wa.me/${SHOP.waNumber}?text=${encodeURIComponent(msg)}`;

/* ---------------- Data loader (admin overrides) ----------------
   The admin panel saves edited content to localStorage under
   "ssg_data". If present, the site uses it; otherwise it falls back
   to the defaults in products.js. Export from admin -> replace
   products.js -> re-deploy to make changes public for everyone.     */
function getData() {
  try {
    const saved = localStorage.getItem("ssg_data");
    if (saved) {
      const d = JSON.parse(saved);
      return {
        phones: Array.isArray(d.phones) ? d.phones : PHONES,
        accessories: Array.isArray(d.accessories) ? d.accessories : ACCESSORIES,
      };
    }
  } catch (e) { /* ignore bad data, use defaults */ }
  return { phones: PHONES, accessories: ACCESSORIES };
}

/* ---------------- Language (EN / BN) ---------------- */
function getLang() { return localStorage.getItem("ssg_lang") || "en"; }
function applyLang(lang) {
  document.documentElement.lang = lang === "bn" ? "bn" : "en";
  document.querySelectorAll("[data-en]").forEach(el => {
    const val = el.getAttribute("data-" + lang);
    if (val !== null) el.textContent = val;
  });
  document.querySelectorAll("[data-en-ph]").forEach(el => {
    const val = el.getAttribute("data-" + lang + "-ph");
    if (val !== null) el.setAttribute("placeholder", val);
  });
  document.querySelectorAll(".lang-toggle button").forEach(b =>
    b.classList.toggle("active", b.dataset.lang === lang));
  localStorage.setItem("ssg_lang", lang);
}
function t(en, bn) { return getLang() === "bn" ? bn : en; }

/* ---------------- Header & Footer injection ---------------- */
function buildHeader(active) {
  const nav = [
    { href: "index.html",       en: "Home",        bn: "হোম" },
    { href: "shop.html",        en: "Shop Phones", bn: "ফোন কিনুন" },
    { href: "exchange.html",    en: "Exchange",    bn: "এক্সচেঞ্জ" },
    { href: "accessories.html", en: "Accessories & Repair", bn: "এক্সেসরিজ ও রিপেয়ার" },
    { href: "contact.html",     en: "Contact",     bn: "যোগাযোগ" },
  ];
  const links = nav.map(n =>
    `<li><a href="${n.href}" class="${active === n.href ? "active" : ""}" data-en="${n.en}" data-bn="${n.bn}">${n.en}</a></li>`
  ).join("");

  return `
  <div class="topbar">
    <div class="container">
      <div class="tb-left">
        <span data-en="🕐 Open: 10 AM – 9 PM (Sat–Thu)" data-bn="🕐 খোলা: সকাল ১০টা – রাত ৯টা (শনি–বৃহ)">🕐 Open: 10 AM – 9 PM (Sat–Thu)</span>
        <span class="hide-sm">✉️ <a href="mailto:${SHOP.email}">${SHOP.email}</a></span>
      </div>
      <div class="tb-right">
        <a href="tel:+${SHOP.waNumber}">📞 ${SHOP.phoneDisplay}</a>
      </div>
    </div>
  </div>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="logo">
        <div class="logo-mark">SS</div>
        <div class="logo-text">
          <b>SS Gadget</b>
          <span data-en="& Exchange Shop" data-bn="ও এক্সচেঞ্জ শপ">&amp; Exchange Shop</span>
        </div>
      </a>
      <nav class="main-nav"><ul>${links}</ul></nav>
      <div class="header-actions">
        <div class="lang-toggle">
          <button data-lang="en" onclick="applyLang('en')">EN</button>
          <button data-lang="bn" onclick="applyLang('bn')">বাং</button>
        </div>
        <a href="${waLink(t('Hello SS Gadget, I have a question.','আসসালামু আলাইকুম, আমার একটি প্রশ্ন আছে।'))}" target="_blank" class="btn btn-wa btn-sm" data-en="WhatsApp" data-bn="হোয়াটসঅ্যাপ">WhatsApp</a>
        <button class="hamburger" onclick="toggleMobileNav(true)" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>
  <div class="mobile-nav" id="mobileNav">
    <button class="close" onclick="toggleMobileNav(false)">×</button>
    <ul>${links}</ul>
    <a href="${waLink('Hello SS Gadget')}" target="_blank" class="btn btn-wa btn-block" style="margin-top:20px" data-en="Chat on WhatsApp" data-bn="হোয়াটসঅ্যাপে চ্যাট করুন">Chat on WhatsApp</a>
  </div>
  <div class="overlay" id="overlay" onclick="toggleMobileNav(false)"></div>`;
}

function buildFooter() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col footer-about">
          <a href="index.html" class="logo">
            <div class="logo-mark">SS</div>
            <div class="logo-text"><b>SS Gadget</b><span data-en="& Exchange Shop" data-bn="ও এক্সচেঞ্জ শপ">&amp; Exchange Shop</span></div>
          </a>
          <p data-en="Your trusted shop for new & used smartphones, exchange deals, accessories and expert repair. All brands available." data-bn="নতুন ও ব্যবহৃত স্মার্টফোন, এক্সচেঞ্জ, এক্সেসরিজ এবং রিপেয়ারের বিশ্বস্ত দোকান। সকল ব্র্যান্ড পাওয়া যায়।">Your trusted shop for new &amp; used smartphones, exchange deals, accessories and expert repair.</p>
          <div class="footer-social">
            <a href="${SHOP.facebook}" target="_blank" title="Facebook">📘</a>
            <a href="${waLink('Hello SS Gadget')}" target="_blank" title="WhatsApp">💬</a>
            <a href="mailto:${SHOP.email}" title="Email">✉️</a>
          </div>
        </div>
        <div class="footer-col">
          <h5 data-en="Quick Links" data-bn="দ্রুত লিংক">Quick Links</h5>
          <ul>
            <li><a href="shop.html" data-en="Shop Phones" data-bn="ফোন কিনুন">Shop Phones</a></li>
            <li><a href="exchange.html" data-en="Exchange Your Phone" data-bn="ফোন এক্সচেঞ্জ">Exchange Your Phone</a></li>
            <li><a href="accessories.html" data-en="Accessories" data-bn="এক্সেসরিজ">Accessories</a></li>
            <li><a href="accessories.html#repair" data-en="Repair Service" data-bn="রিপেয়ার সার্ভিস">Repair Service</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5 data-en="Categories" data-bn="ক্যাটাগরি">Categories</h5>
          <ul>
            <li><a href="shop.html?condition=new" data-en="New Phones" data-bn="নতুন ফোন">New Phones</a></li>
            <li><a href="shop.html?condition=used" data-en="Used Phones" data-bn="ব্যবহৃত ফোন">Used Phones</a></li>
            <li><a href="shop.html?brand=Apple" data-en="iPhone" data-bn="আইফোন">iPhone</a></li>
            <li><a href="shop.html?brand=Samsung" data-en="Samsung" data-bn="স্যামসাং">Samsung</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5 data-en="Contact Us" data-bn="যোগাযোগ">Contact Us</h5>
          <ul class="footer-contact">
            <li><span>📞</span><a href="tel:+${SHOP.waNumber}">${SHOP.phoneDisplay}</a></li>
            <li><span>💬</span><a href="${waLink('Hello SS Gadget')}" target="_blank">WhatsApp: ${SHOP.phoneDisplay}</a></li>
            <li><span>✉️</span><a href="mailto:${SHOP.email}">${SHOP.email}</a></li>
            <li><span>📍</span><a href="${SHOP.mapsLink}" target="_blank" data-en="Get Directions" data-bn="লোকেশন দেখুন">Get Directions</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 ${SHOP.name}. <span data-en="All rights reserved." data-bn="সর্বস্বত্ব সংরক্ষিত।">All rights reserved.</span></span>
        <span data-en="Made with care for our customers 💙" data-bn="গ্রাহকদের জন্য যত্নসহকারে তৈরি 💙">Made with care for our customers 💙</span>
      </div>
    </div>
  </footer>`;
}

function buildFab() {
  return `<a href="${waLink(t('Hello SS Gadget, I want to know more.','আসসালামু আলাইকুম, আমি আরও জানতে চাই।'))}" target="_blank" class="fab-wa" title="Chat on WhatsApp">💬</a>`;
}

function toggleMobileNav(open) {
  document.getElementById("mobileNav")?.classList.toggle("open", open);
  document.getElementById("overlay")?.classList.toggle("show", open);
}

/* ---------------- Product card rendering ---------------- */
function productCard(p) {
  const discount = p.old && p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0;
  const condLabel = p.condition === "used" ? t("USED", "ব্যবহৃত") : t("NEW", "নতুন");
  const thumb = p.img
    ? `<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover">`
    : `<span class="emoji">${p.emoji || "📱"}</span>`;
  const orderMsg = t(
    `Hello SS Gadget, I want to order: ${p.name} (${p.spec}) — ${money(p.price)}.`,
    `আসসালামু আলাইকুম, আমি অর্ডার করতে চাই: ${p.name} (${p.spec}) — ${money(p.price)}।`
  );
  return `
  <div class="product-card">
    <div class="product-thumb">
      ${thumb}
      <span class="badge ${p.condition}">${condLabel}</span>
      ${discount ? `<span class="badge discount">-${discount}%</span>` : ""}
      <span class="brand-tag">${p.brand}</span>
    </div>
    <div class="product-info">
      <div class="p-name">${p.name}</div>
      <div class="p-spec">${p.spec}</div>
      <div class="p-price">
        <span class="now">${money(p.price)}</span>
        ${p.old ? `<span class="was">${money(p.old)}</span>` : ""}
      </div>
      <div class="p-actions">
        <a href="${waLink(orderMsg)}" target="_blank" class="btn btn-wa btn-sm" data-en="Order" data-bn="অর্ডার">Order</a>
        <a href="tel:+${SHOP.waNumber}" class="btn btn-outline btn-sm" data-en="Call" data-bn="কল">Call</a>
      </div>
    </div>
  </div>`;
}

function renderProducts(list, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px" data-en="No phones match your filters." data-bn="কোনো ফোন খুঁজে পাওয়া যায়নি।">No phones match your filters.</p>`;
  applyLang(getLang());
}

/* ---------------- Shop page: filters ---------------- */
function initShop() {
  const grid = document.getElementById("shopGrid");
  if (!grid) return;
  const params = new URLSearchParams(location.search);
  const state = {
    brands: new Set(),
    conditions: new Set(),
    sort: "featured",
    search: "",
  };
  if (params.get("brand")) state.brands.add(params.get("brand"));
  if (params.get("condition")) state.conditions.add(params.get("condition"));

  // Build brand filter list dynamically
  const PHONE_DATA = getData().phones;
  const brands = [...new Set(PHONE_DATA.map(p => p.brand))].sort();
  const brandBox = document.getElementById("brandFilters");
  brandBox.innerHTML = brands.map(b =>
    `<label class="filter-opt"><input type="checkbox" value="${b}" ${state.brands.has(b) ? "checked" : ""} onchange="onFilterChange(this,'brand')">${b}</label>`
  ).join("");
  // pre-check condition boxes from URL
  document.querySelectorAll("[data-cond]").forEach(cb => {
    if (state.conditions.has(cb.value)) cb.checked = true;
  });

  window._shopState = state;
  window._applyShop = function () {
    let list = PHONE_DATA.filter(p => {
      if (state.brands.size && !state.brands.has(p.brand)) return false;
      if (state.conditions.size && !state.conditions.has(p.condition)) return false;
      if (state.search) {
        const q = state.search.toLowerCase();
        if (!(`${p.name} ${p.brand} ${p.spec}`.toLowerCase().includes(q))) return false;
      }
      return true;
    });
    if (state.sort === "low") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "high") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    document.getElementById("resultCount").textContent = list.length;
    renderProducts(list, "shopGrid");
  };
  window._applyShop();
}

function onFilterChange(el, type) {
  const s = window._shopState;
  const set = type === "brand" ? s.brands : s.conditions;
  el.checked ? set.add(el.value) : set.delete(el.value);
  window._applyShop();
}
function onSortChange(el) { window._shopState.sort = el.value; window._applyShop(); }
function onSearchChange(el) { window._shopState.search = el.value; window._applyShop(); }
function clearFilters() {
  window._shopState.brands.clear();
  window._shopState.conditions.clear();
  window._shopState.search = "";
  document.querySelectorAll(".filters input[type=checkbox]").forEach(c => c.checked = false);
  const si = document.getElementById("searchInput"); if (si) si.value = "";
  window._applyShop();
}
function toggleFilters() { document.querySelector(".filters")?.classList.toggle("open"); }

/* ---------------- Exchange form ---------------- */
function initExchangeForm() {
  const form = document.getElementById("exchangeForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    const msg = t(
`*Phone Exchange / Trade-in Request*
━━━━━━━━━━━━━━━
Name: ${d.name}
Phone: ${d.phone}
Old phone: ${d.oldModel}
Condition: ${d.condition}
Storage/RAM: ${d.storage || "-"}
Want to buy: ${d.wantModel || "Not decided"}
Note: ${d.note || "-"}
━━━━━━━━━━━━━━━
Please give me an exchange quote.`,
`*ফোন এক্সচেঞ্জ / ট্রেড-ইন রিকোয়েস্ট*
━━━━━━━━━━━━━━━
নাম: ${d.name}
মোবাইল: ${d.phone}
পুরনো ফোন: ${d.oldModel}
কন্ডিশন: ${d.condition}
স্টোরেজ/র‍্যাম: ${d.storage || "-"}
যেটা কিনতে চাই: ${d.wantModel || "সিদ্ধান্ত নেইনি"}
নোট: ${d.note || "-"}
━━━━━━━━━━━━━━━
দয়া করে এক্সচেঞ্জ মূল্য জানান।`
    );
    showToast(t("Opening WhatsApp…", "হোয়াটসঅ্যাপ খোলা হচ্ছে…"));
    window.open(waLink(msg), "_blank");
  });
}

/* ---------------- Toast ---------------- */
function showToast(text) {
  let el = document.getElementById("toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; document.body.appendChild(el); }
  el.textContent = text; el.classList.add("show");
  clearTimeout(window._toastT);
  window._toastT = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------------- Boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const active = location.pathname.split("/").pop() || "index.html";
  const h = document.getElementById("header-root"); if (h) h.innerHTML = buildHeader(active);
  const f = document.getElementById("footer-root"); if (f) f.innerHTML = buildFooter();
  document.body.insertAdjacentHTML("beforeend", buildFab());

  // Render any page-declared product sections
  const DATA = getData();
  document.querySelectorAll("[data-render]").forEach(el => {
    const type = el.getAttribute("data-render");
    let list = [];
    if (type === "featured-phones") list = DATA.phones.filter(p => p.featured);
    else if (type === "used-phones") list = DATA.phones.filter(p => p.condition === "used").slice(0, 4);
    else if (type === "accessories") list = DATA.accessories;
    else if (type === "featured-accessories") list = DATA.accessories.filter(p => p.featured);
    renderProducts(list, el.id);
  });

  if (document.getElementById("repairGrid")) renderRepair();
  initShop();
  initExchangeForm();
  applyLang(getLang());
});

/* ---------------- Repair services render ---------------- */
function renderRepair() {
  const el = document.getElementById("repairGrid");
  el.innerHTML = REPAIR_SERVICES.map(s => `
    <div class="why-card">
      <div class="ic">${s.icon}</div>
      <h4 data-en="${s.en}" data-bn="${s.bn}">${s.en}</h4>
      <p data-en="${s.desc_en}" data-bn="${s.desc_bn}">${s.desc_en}</p>
    </div>`).join("");
  applyLang(getLang());
}
