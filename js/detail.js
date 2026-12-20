(() => {
  if (typeof WORKS_DATA === "undefined" || WORKS_DATA.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  const currentId = params.get("id");
  const activeFilter = (params.get("filter") || "all").toLowerCase();

  // Keep "← Back to Archive" returning to the exact category tab
  const backLink = document.querySelector(".header-back-link");
  if (backLink) {
    backLink.href = activeFilter === "all"
      ? "index.html"
      : `index.html?filter=${encodeURIComponent(activeFilter)}`;
  }

  // Navigate Previous / Next Project within the same filtered category
  const navList = activeFilter === "all"
    ? WORKS_DATA
    : WORKS_DATA.filter(w => {
        const cats = Array.isArray(w.category) ? w.category : [w.category];
        return cats.some(c => String(c).toLowerCase() === activeFilter);
      }).sort((a, b) => {
        const ya = parseInt(String(a.year || "0").slice(0, 4), 10) || 0;
        const yb = parseInt(String(b.year || "0").slice(0, 4), 10) || 0;
        return yb - ya;
      });

  const listToUse = navList.length > 0 ? navList : WORKS_DATA;
  let currentIndex = listToUse.findIndex(w => w.id === currentId);
  if (currentIndex === -1) currentIndex = 0;

  const work = listToUse[currentIndex];
  const prevIndex = (currentIndex - 1 + listToUse.length) % listToUse.length;
  const nextIndex = (currentIndex + 1) % listToUse.length;

  document.title = `${work.title} — BY HYEWON`;

  const imgEl = document.getElementById("detailImage");
  const videoEl = document.getElementById("detailVideo");
  const placeholderEl = document.getElementById("detailPlaceholder");
  const slidePrevBtn = document.getElementById("slidePrevBtn");
  const slideNextBtn = document.getElementById("slideNextBtn");
  const slideCounter = document.getElementById("slideCounter");

  const pillEl = document.getElementById("detailPill");
  const titleEl = document.getElementById("detailTitle");
  const descEl = document.getElementById("detailDesc");
  const catEl = document.getElementById("detailCategory");
  const yearEl = document.getElementById("detailYear");
  const medEl = document.getElementById("detailMedium");

  // Build slides list (uses work.slides if grouped, otherwise single media item)
  const slides = Array.isArray(work.slides) && work.slides.length > 0
    ? work.slides
    : [{ image: work.image || "", video: work.video || "" }];

  let slideIndex = 0;

  function renderSlide() {
    const slide = slides[slideIndex];

    // Reset media visibility
    if (videoEl) {
      videoEl.pause();
      videoEl.classList.remove("has-src");
      videoEl.removeAttribute("src");
      videoEl.load();
    }
    if (imgEl) {
      imgEl.classList.remove("has-src");
      imgEl.removeAttribute("src");
    }

    if (slide.video && videoEl) {
      videoEl.src = slide.video;
      if (slide.image) videoEl.poster = slide.image;
      videoEl.classList.add("has-src");
      if (placeholderEl) placeholderEl.style.display = "none";
    } else if (slide.image && imgEl) {
      imgEl.src = slide.image;
      imgEl.alt = slide.label || work.title;
      imgEl.classList.add("has-src");
      if (placeholderEl) placeholderEl.style.display = "none";
    } else {
      if (placeholderEl) placeholderEl.style.display = "flex";
    }

    if (slides.length > 1) {
      if (slidePrevBtn) slidePrevBtn.hidden = false;
      if (slideNextBtn) slideNextBtn.hidden = false;
      if (slideCounter) {
        slideCounter.hidden = false;
        slideCounter.textContent = `${slideIndex + 1} / ${slides.length}`;
      }
    }
  }

  renderSlide();

  if (slidePrevBtn) {
    slidePrevBtn.addEventListener("click", () => {
      slideIndex = (slideIndex - 1 + slides.length) % slides.length;
      renderSlide();
    });
  }
  if (slideNextBtn) {
    slideNextBtn.addEventListener("click", () => {
      slideIndex = (slideIndex + 1) % slides.length;
      renderSlide();
    });
  }

  const yearShort = work.year ? work.year.split(".")[0] : "2026";
  const tagText = Array.isArray(work.tag) ? work.tag.join(" ") : (work.tag || "");
  if (pillEl) pillEl.textContent = `${tagText} · ${yearShort}`;
  if (titleEl) titleEl.textContent = work.title;
  if (descEl) descEl.textContent = work.description;
  if (catEl) {
    const cats = Array.isArray(work.category) ? work.category : [work.category];
    const catNames = cats.map(c => {
      const lower = String(c).toLowerCase();
      if (lower === "photo") return "Photo";
      if (lower === "illustration") return "Illustration";
      if (lower === "design") return "Design";
      return c;
    });
    const extraTags = (Array.isArray(work.tag) ? work.tag : [work.tag || ""])
      .filter(t => t && !catNames.some(cn => cn.toLowerCase() === String(t).toLowerCase()));
    catEl.textContent = extraTags.length > 0
      ? `${catNames.join(", ")} · ${extraTags.join(" ")}`
      : catNames.join(", ");
  }
  if (yearEl) yearEl.textContent = work.year;
  if (medEl) medEl.textContent = work.medium;

  function goToIndex(idx) {
    const target = listToUse[idx];
    window.location.href = `work.html?id=${encodeURIComponent(target.id)}&filter=${encodeURIComponent(activeFilter)}`;
  }

  const prevBtn = document.getElementById("prevWorkBtn");
  const nextBtn = document.getElementById("nextWorkBtn");
  if (prevBtn) prevBtn.addEventListener("click", () => goToIndex(prevIndex));
  if (nextBtn) nextBtn.addEventListener("click", () => goToIndex(nextIndex));

  // Keyboard Left / Right arrow navigation
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goToIndex(prevIndex);
    else if (e.key === "ArrowRight") goToIndex(nextIndex);
  });
})();
