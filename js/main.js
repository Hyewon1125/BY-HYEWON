(() => {
  // =========================================
  // 1. Mobile Navigation Drawer
  // =========================================
  const mobileDrawer = document.getElementById("mobileDrawer");
  const openDrawerBtn = document.getElementById("openDrawerBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const drawerContactLink = document.getElementById("drawerContactLink");

  function setDrawerOpen(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    if (openDrawerBtn) openDrawerBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (openDrawerBtn) openDrawerBtn.addEventListener("click", () => setDrawerOpen(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", () => setDrawerOpen(false));
  if (drawerContactLink) drawerContactLink.addEventListener("click", () => setDrawerOpen(false));

  // =========================================
  // 2. Masonry Gallery & Category Filtering
  // =========================================
  const masonryGrid = document.getElementById("masonryGrid");
  if (!masonryGrid || typeof WORKS_DATA === "undefined") return;

  const countAllEl = document.getElementById("countAll");
  if (countAllEl) countAllEl.textContent = String(WORKS_DATA.length);

  const urlParams = new URLSearchParams(window.location.search);
  const initialFilter = (urlParams.get("filter") || "all").toLowerCase();
  let activeFilter = ["all", "photo", "illustration", "design"].includes(initialFilter)
    ? initialFilter
    : "all";
  let lastColCount = 0;

  function getColumnCount() {
    return window.innerWidth <= 560 ? 2 : 5;
  }

  function createCardElement(work, isMobile) {
    const link = document.createElement("a");
    link.className = "work-card";
    link.href = `work.html?id=${encodeURIComponent(work.id)}&filter=${encodeURIComponent(activeFilter)}`;

    const thumb = document.createElement("div");
    thumb.className = "work-thumb";
    const h = isMobile ? Math.max(150, Math.round(work.thumbHeight * 0.72)) : work.thumbHeight;
    thumb.style.height = `${h}px`;

    if (work.video) {
      const vid = document.createElement("video");
      vid.className = "work-thumb-img";
      vid.src = work.video;
      vid.autoplay = true;
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      if (work.image) vid.poster = work.image;
      if (work.cropFocus) vid.style.objectPosition = work.cropFocus;
      thumb.appendChild(vid);

      const vBadge = document.createElement("span");
      vBadge.className = "work-video-badge";
      vBadge.textContent = "▶ VIDEO";
      thumb.appendChild(vBadge);
    } else if (work.image) {
      const img = document.createElement("img");
      img.className = "work-thumb-img";
      img.src = work.image;
      img.alt = work.title;
      img.loading = "lazy";
      if (work.cropFocus) img.style.objectPosition = work.cropFocus;
      thumb.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "work-thumb-placeholder";
      ph.textContent = "[ CROP THUMBNAIL ]";
      thumb.appendChild(ph);
    }

    if (Array.isArray(work.slides) && work.slides.length > 1) {
      const sBadge = document.createElement("span");
      sBadge.className = "work-series-badge";
      sBadge.textContent = `1 / ${work.slides.length}`;
      thumb.appendChild(sBadge);
    }

    const overlay = document.createElement("div");
    overlay.className = "work-hover-overlay";
    const badge = document.createElement("span");
    badge.className = "work-hover-badge";
    badge.textContent = "View Project →";

    thumb.appendChild(overlay);
    thumb.appendChild(badge);

    const meta = document.createElement("div");
    meta.className = "work-meta";

    const title = document.createElement("span");
    title.className = "work-title";
    title.textContent = work.title;

    const tag = document.createElement("span");
    tag.className = "work-tag";
    tag.textContent = Array.isArray(work.tag) ? work.tag.join(" ") : (work.tag || "");

    meta.appendChild(title);
    meta.appendChild(tag);

    link.appendChild(thumb);
    link.appendChild(meta);
    return link;
  }

  function renderGallery() {
    const colCount = getColumnCount();
    const isMobile = colCount === 2;
    lastColCount = colCount;

    const filtered = activeFilter === "all"
      ? [...WORKS_DATA]
      : WORKS_DATA.filter(w => {
          const cats = Array.isArray(w.category) ? w.category : [w.category];
          return cats.some(c => String(c).toLowerCase() === activeFilter.toLowerCase());
        }).sort((a, b) => {
          const ya = parseInt(String(a.year || "0").slice(0, 4), 10) || 0;
          const yb = parseInt(String(b.year || "0").slice(0, 4), 10) || 0;
          return yb - ya;
        });

    masonryGrid.innerHTML = "";
    const cols = [];
    const colHeights = [];
    const rowGap = isMobile ? 48 : 60; // title + vertical gap estimate
    for (let i = 0; i < colCount; i++) {
      const col = document.createElement("div");
      col.className = "masonry-col";
      masonryGrid.appendChild(col);
      cols.push(col);
      colHeights.push(0);
    }

    filtered.forEach((work) => {
      // Place each card into the currently shortest column so the bottom edge stays balanced
      let minIdx = 0;
      for (let c = 1; c < colCount; c++) {
        if (colHeights[c] < colHeights[minIdx]) minIdx = c;
      }
      const card = createCardElement(work, isMobile);
      cols[minIdx].appendChild(card);
      const h = isMobile ? Math.max(150, Math.round(work.thumbHeight * 0.72)) : work.thumbHeight;
      colHeights[minIdx] += h + rowGap;
    });
  }

  // Filter chips
  const filterBtns = document.querySelectorAll(".filter-chip");
  function syncChipUI() {
    filterBtns.forEach(b => {
      const active = (b.dataset.filter || "all").toLowerCase() === activeFilter;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = (btn.dataset.filter || "all").toLowerCase();
      syncChipUI();
      // Keep URL query in sync cleanly without reloading
      const nextUrl = activeFilter === "all"
        ? "index.html"
        : `index.html?filter=${encodeURIComponent(activeFilter)}`;
      window.history.replaceState(null, "", nextUrl);
      renderGallery();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  syncChipUI();

  // Re-layout only when crossing the 560px Desktop/Mobile breakpoint
  window.addEventListener("resize", () => {
    const nextCols = getColumnCount();
    if (nextCols !== lastColCount) {
      renderGallery();
    }
  });

  // =========================================
  // 3. Back to Top Button
  // =========================================
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      backToTopBtn.classList.toggle("is-visible", window.scrollY > 360);
    }, { passive: true });
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  renderGallery();
})();
