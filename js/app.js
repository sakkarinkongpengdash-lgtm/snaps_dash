/**
 * DAS STUDIO — Interactive Portfolio Engine
 * Renders all content from window.PORTFOLIO_CONFIG (js/config.js)
 */

(() => {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  let activeCategory = "all";
  let activeSubCategory = "all";
  let currentProject = null;
  let currentImageIdx = 0;
  let toastTimer = null;

  // Platform SVG Icons (Crisp, Zero External Icon Library Needed)
  const CONTACT_ICONS = {
    line: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>`,
    instagram: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    tiktok: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
    facebook: `<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z"/></svg>`,
    phone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    calendar: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    email: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`
  };

  const COPY_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;

  // =========================================================================
  // 1. HYDRATE STATIC BRAND & BOOKING CONTENT
  // =========================================================================
  function hydrateBrand() {
    const { brand, booking } = cfg;

    setText("navLogoMain", brand.logoText);
    setText("navLogoSub", brand.logoSubtext);
    setText("footerLogoMain", brand.logoText);
    setText("footerLogoSub", brand.logoSubtext);
    setText("footerOwner", brand.ownerName);

    setText("heroAvailability", brand.availabilityText);
    setText("heroLocation", brand.location);
    setText("heroEyebrow", brand.eyebrow);
    setText("heroTitle1", brand.heroTitleLine1);
    setText("heroTitle2", brand.heroTitleLine2);
    setText("heroSubtitle", brand.heroSubtitle);

    const heroImg = document.getElementById("heroImage");
    if (heroImg && brand.heroImage) heroImg.src = brand.heroImage;
    initHeroSlideshow();

    // Booking links across the entire site
    document.querySelectorAll(".booking-link").forEach((el) => {
      el.href = booking.url;
    });
    document.querySelectorAll(".booking-short-label").forEach((el) => {
      el.textContent = booking.shortLabel;
    });
    document.querySelectorAll(".booking-full-label").forEach((el) => {
      el.textContent = booking.buttonLabel;
    });

    setText("bookingEyebrow", booking.bannerEyebrow);
    setText("bookingTitle", booking.bannerTitle);
    setText("bookingDesc", booking.bannerDescription);

    // About section
    setText("aboutTitle", brand.aboutTitle);
    const aboutP = document.getElementById("aboutParagraphs");
    if (aboutP) {
      aboutP.innerHTML = brand.aboutParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
    const aboutStats = document.getElementById("aboutStats");
    if (aboutStats) {
      aboutStats.innerHTML = brand.stats
        .map(
          (s) => `
          <div class="stat-card">
            <div class="stat-value">${escapeHtml(s.value)}</div>
            <div>
              <div class="stat-label">${escapeHtml(s.label)}</div>
              <div class="stat-detail">${escapeHtml(s.detail)}</div>
            </div>
          </div>`
        )
        .join("");
    }

    // Direct verified Line link in floating dock
    const lineContact = cfg.contacts.find((c) => c.id === "line");
    const dockLine = document.getElementById("dockLineLink");
    if (dockLine && lineContact) {
      dockLine.href = lineContact.url;
      dockLine.target = "_blank";
      dockLine.rel = "noopener noreferrer";
      dockLine.innerHTML = `<span>ทัก Line</span>`;
    }

    setText("currentYear", String(new Date().getFullYear()));
  }

  // =========================================================================
  // 1.5 AUTO-SLIDING DARK CINEMA HERO COVER
  // =========================================================================
  function initHeroSlideshow() {
    const slidesWrap = document.getElementById("heroSlides");
    const hud = document.getElementById("heroSlideHud");
    const slides = cfg.brand.heroSlides;
    if (!slidesWrap || !slides || slides.length < 2) return;

    const intervalMs = cfg.brand.heroSlideIntervalMs || 5000;
    let activeIdx = 0;
    let slideTimer = null;

    slidesWrap.innerHTML = slides
      .map(
        (s, idx) => `
          <div class="hero-slide ${idx === 0 ? "active" : ""}" data-slide-idx="${idx}">
            <img
              src="${escapeHtml(s.src)}"
              alt=""
              class="hero-bg-img"
              style="object-position: ${escapeHtml(s.position || "center center")}"
            />
          </div>
        `
      )
      .join("");

    if (hud) {
      hud.style.setProperty("--slide-duration", `${intervalMs}ms`);
      hud.innerHTML = `
        <div class="hero-slide-caption" id="heroSlideCaption">${escapeHtml(slides[0].caption || "")}</div>
        <div class="hero-slide-bars" id="heroSlideBars">
          ${slides
            .map(
              (s, idx) =>
                `<button type="button" class="hero-slide-bar ${idx === 0 ? "active" : ""}" data-idx="${idx}" aria-label="ดูภาพหน้าปกที่ ${idx + 1}"></button>`
            )
            .join("")}
        </div>
      `;
    }

    const slideEls = slidesWrap.querySelectorAll(".hero-slide");
    const captionEl = document.getElementById("heroSlideCaption");
    const barEls = hud ? hud.querySelectorAll(".hero-slide-bar") : [];

    function goToSlide(nextIdx) {
      activeIdx = (nextIdx + slides.length) % slides.length;
      slideEls.forEach((el, i) => {
        el.classList.toggle("active", i === activeIdx);
      });
      if (captionEl) {
        const num = String(activeIdx + 1).padStart(2, "0");
        const total = String(slides.length).padStart(2, "0");
        const label = slides[activeIdx].caption ? ` • ${slides[activeIdx].caption}` : "";
        captionEl.textContent = `${num}/${total}${label}`;
      }
      barEls.forEach((bar, i) => {
        bar.classList.remove("active", "done");
        // Force reflow so the fill animation restarts cleanly on the active bar
        void bar.offsetWidth;
        if (i < activeIdx) bar.classList.add("done");
        if (i === activeIdx) bar.classList.add("active");
      });
    }

    function startTimer() {
      clearInterval(slideTimer);
      slideTimer = setInterval(() => goToSlide(activeIdx + 1), intervalMs);
    }

    barEls.forEach((bar) => {
      bar.addEventListener("click", () => {
        goToSlide(Number(bar.dataset.idx));
        startTimer();
      });
    });

    // Pause auto-slide when browser tab is hidden so animation stays in sync
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearInterval(slideTimer);
      else startTimer();
    });

    goToSlide(0);
    startTimer();
  }

  // =========================================================================
  // 2. PORTFOLIO CATEGORY FILTERS & GRID
  // =========================================================================
  function renderFilters() {
    const bar = document.getElementById("filterBar");
    if (!bar) return;

    bar.innerHTML = cfg.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? cfg.projects.length
            : cfg.projects.filter((p) => p.category === cat.id).length;
        const isActive = cat.id === activeCategory;
        return `
          <button
            type="button"
            class="filter-tab ${isActive ? "active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-category="${cat.id}"
          >
            <span>${escapeHtml(cat.label)}</span>
            <span class="filter-count">${count}</span>
          </button>
        `;
      })
      .join("");

    bar.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        activeSubCategory = "all";
        renderFilters();
        renderSubFilters();
        renderWorks();
      });
    });

    renderSubFilters();
  }

  function renderSubFilters() {
    const subBar = document.getElementById("subFilterBar");
    if (!subBar) return;

    const photoSubs = cfg.photoSubCategories || [];
    const shouldShow = (activeCategory === "all" || activeCategory === "photo") && photoSubs.length > 0;

    if (!shouldShow) {
      subBar.classList.add("hidden");
      subBar.innerHTML = "";
      return;
    }

    subBar.classList.remove("hidden");
    const photoProjects = cfg.projects.filter((p) => p.category === "photo");

    const pillsHtml = photoSubs
      .map((sub) => {
        const count =
          sub.id === "all"
            ? photoProjects.length
            : photoProjects.filter((p) => p.subCategory === sub.id).length;
        const isActive =
          sub.id === "all"
            ? activeCategory === "photo" && activeSubCategory === "all"
            : activeCategory === "photo" && activeSubCategory === sub.id;
        return `
          <button
            type="button"
            class="subfilter-pill ${isActive ? "active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-sub="${escapeHtml(sub.id)}"
          >
            <span>${escapeHtml(sub.label)}</span>
            ${count > 0 ? `<span class="subfilter-count">${count}</span>` : ""}
          </button>
        `;
      })
      .join("");

    subBar.innerHTML = `<span class="subfilter-label mono">หมวดรูปภาพ:</span>${pillsHtml}`;

    subBar.querySelectorAll(".subfilter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = "photo";
        activeSubCategory = pill.dataset.sub;
        renderFilters();
        renderWorks();
      });
    });
  }

  function renderWorks() {
    const grid = document.getElementById("worksGrid");
    if (!grid) return;

    let filtered = cfg.projects;
    if (activeCategory !== "all") {
      filtered = filtered.filter((p) => p.category === activeCategory);
    }
    if (activeCategory === "photo" && activeSubCategory !== "all") {
      filtered = filtered.filter((p) => p.subCategory === activeSubCategory);
    }

    if (!filtered.length) {
      const subObj = (cfg.photoSubCategories || []).find((s) => s.id === activeSubCategory);
      const catName = subObj ? subObj.label : "หมวดนี้";
      const line = cfg.contacts.find((c) => c.id === "line");
      grid.innerHTML = `
        <div class="empty-category-card">
          <h3>เปิดรับคิวถ่ายภาพแนว “${escapeHtml(catName)}”</h3>
          <p>กำลังอัปเดตภาพตัวอย่างเพิ่มเติมบนหน้าเว็บ สามารถทักขอดูตัวอย่างงานหรือเช็กคิวว่างได้ทันทีครับ</p>
          <div class="empty-category-actions">
            <a href="${escapeHtml(cfg.booking.url)}" class="btn btn-gold btn-sm" target="_blank" rel="noopener noreferrer">เช็กคิวว่าง / จองคิว ↗</a>
            ${line ? `<a href="${escapeHtml(line.url)}" class="btn btn-glass btn-sm" target="_blank" rel="noopener noreferrer">ทัก Line ขอดูตัวอย่าง</a>` : ""}
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((project, idx) => {
        // In 'all' view preserve editorial rhythm; in filtered view use clean balanced columns
        let spanClass = project.layoutSpan || "col-4";
        if (activeCategory !== "all") {
          if (filtered.length === 1) spanClass = "col-6";
          else if (filtered.length === 2) spanClass = "col-6";
          else if (filtered.length === 4 && activeCategory === "video") spanClass = "col-3";
          else if (filtered.length === 4 && activeCategory === "photo" && activeSubCategory !== "all") spanClass = "col-6";
          else spanClass = "col-4";
        }

        const aspectClass =
          activeCategory !== "all" && filtered.length === 1 && project.category !== "photo" && project.category !== "video"
            ? "aspect-landscape"
            : project.aspect || "aspect-landscape";

        const imgPosStyle = project.objectPosition
          ? `style="object-position: ${escapeHtml(project.objectPosition)}"`
          : "";

        const playBadge =
          project.category === "video"
            ? `<div class="video-play-indicator" aria-hidden="true">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"></polygon></svg>
               </div>`
            : "";

        const galleryCount =
          project.gallery && project.gallery.length > 1
            ? `<span class="work-gallery-count">${project.gallery.length} ภาพ</span>`
            : "";

        const videoLayer = project.videoSrc
          ? `<video
               class="work-video"
               src="${escapeHtml(project.videoSrc)}"
               poster="${escapeHtml(project.cover)}"
               muted
               loop
               playsinline
               autoplay
               preload="metadata"
               ${imgPosStyle}
             ></video>
             <button
               type="button"
               class="video-sound-btn"
               aria-label="เปิดหรือปิดเสียงวิดีโอ"
               title="เปิด/ปิดเสียง"
             >🔇</button>`
          : "";

        return `
          <article
            class="work-card ${spanClass} ${aspectClass}"
            data-project-id="${escapeHtml(project.id)}"
            tabindex="0"
            role="button"
            aria-label="${escapeHtml(project.categoryLabel)}"
            style="animation-delay: ${idx * 45}ms"
          >
            <div class="work-media">
              <img src="${escapeHtml(project.cover)}" alt="${escapeHtml(project.categoryLabel)}" loading="lazy" ${imgPosStyle} />
              ${videoLayer}
              <div class="work-media-overlay"></div>
              ${galleryCount}
              <span class="work-bottom-tag">${escapeHtml(project.categoryLabel)}</span>
              ${playBadge}
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".work-card").forEach((card) => {
      const openHandler = () => {
        const proj = cfg.projects.find((p) => p.id === card.dataset.projectId);
        if (proj) openProjectModal(proj);
      };
      card.addEventListener("click", (e) => {
        if (e.target.closest(".video-sound-btn")) return;
        openHandler();
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      // Setup native HTML5 autoplay video with graceful fallback if MP4 not added yet
      const video = card.querySelector(".work-video");
      const soundBtn = card.querySelector(".video-sound-btn");
      if (video) {
        const markVideoReady = () => {
          card.classList.add("video-ready");
          video.play().catch(() => {});
        };
        if (video.readyState >= 2) markVideoReady();
        video.addEventListener("loadeddata", markVideoReady);
        video.addEventListener("canplay", markVideoReady);
        video.addEventListener("playing", () => card.classList.add("video-ready"));
        video.addEventListener("error", () => {
          video.remove();
          if (soundBtn) soundBtn.remove();
        });
        if (soundBtn) {
          soundBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            video.muted = !video.muted;
            soundBtn.textContent = video.muted ? "🔇" : "🔊";
            if (!video.muted) video.play().catch(() => {});
          });
        }
      }
    });

    setupVideoViewportAutoplay(grid);
  }

  let videoObserver = null;
  function setupVideoViewportAutoplay(grid) {
    if (videoObserver) videoObserver.disconnect();
    const videos = grid.querySelectorAll(".work-video");
    if (!videos.length || !("IntersectionObserver" in window)) return;

    videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (!v.isConnected) return;
          if (entry.isIntersecting) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    videos.forEach((v) => videoObserver.observe(v));
  }

  // =========================================================================
  // 3. SERVICES SECTION
  // =========================================================================
  function renderServices() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;

    grid.innerHTML = cfg.services
      .map((srv) => {
        const isBooking = srv.ctaTarget === "booking";
        const href = isBooking ? cfg.booking.url : "#contact";
        const extAttrs = isBooking ? `target="_blank" rel="noopener noreferrer"` : "";
        const btnClass = isBooking ? "btn btn-gold btn-lg" : "btn btn-glass btn-lg";

        return `
          <div class="service-card reveal">
            <div>
              <div class="service-top">
                <span class="service-num">${escapeHtml(srv.number)}</span>
                <span class="service-tag mono">${escapeHtml(srv.tag)}</span>
              </div>
              <h3 class="service-title">${escapeHtml(srv.title)}</h3>
              <p class="service-desc">${escapeHtml(srv.description)}</p>
              <ul class="service-list">
                ${srv.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>
            <div>
              <a href="${escapeHtml(href)}" class="${btnClass}" ${extAttrs}>
                <span>${escapeHtml(srv.ctaLabel)}</span>
                <span aria-hidden="true">${isBooking ? "↗" : "↓"}</span>
              </a>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // =========================================================================
  // 4. CONTACT CHANNELS HUB
  // =========================================================================
  function renderContacts() {
    const grid = document.getElementById("contactGrid");
    if (!grid) return;

    grid.innerHTML = cfg.contacts
      .map((c, idx) => {
        const isExternal = c.url.startsWith("http");
        const extAttrs = isExternal ? `target="_blank" rel="noopener noreferrer"` : "";
        const iconKey = c.icon || c.id;
        const iconSvg = CONTACT_ICONS[iconKey] || CONTACT_ICONS.email;

        return `
          <div
            class="contact-card reveal ${idx === 0 ? "primary-channel" : ""}"
            style="--card-accent: ${escapeHtml(c.accent)}"
          >
            <div>
              <div class="contact-head">
                <div class="contact-icon-wrap">${iconSvg}</div>
                <span class="contact-badge">${escapeHtml(c.badge)}</span>
              </div>
              <div style="margin-top: 18px;">
                <h3 class="contact-name">${escapeHtml(c.name)}</h3>
                <div class="contact-handle">${escapeHtml(c.handle)}</div>
                <p class="contact-desc">${escapeHtml(c.description)}</p>
              </div>
            </div>

            <div class="contact-actions">
              <a href="${escapeHtml(c.url)}" class="contact-open-btn" ${extAttrs}>
                <span>${escapeHtml(c.actionText)}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                class="contact-copy-btn"
                data-copy="${escapeHtml(c.copyValue)}"
                data-name="${escapeHtml(c.name)}"
                title="คัดลอก ${escapeHtml(c.copyValue)}"
                aria-label="คัดลอก ${escapeHtml(c.name)}"
              >
                ${COPY_ICON}
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll(".contact-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyToClipboard(btn.dataset.copy, btn.dataset.name);
      });
    });
  }

  // =========================================================================
  // 5. PROJECT LIGHTBOX & CASE STUDY MODAL
  // =========================================================================
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");

  function openProjectModal(project) {
    currentProject = project;
    currentImageIdx = 0;

    setText("modalCategory", project.categoryLabel);
    setText("modalTitle", project.subtitle || project.title);
    setText("modalSubtitle", project.story || "");

    // Context-aware CTA buttons inside album footer
    const actionsEl = document.getElementById("modalActions");
    if (actionsEl) {
      const buttons = [];
      if (project.ctaType === "booking") {
        buttons.push(`
          <a href="${escapeHtml(cfg.booking.url)}" class="btn btn-gold btn-sm" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(project.ctaLabel || cfg.booking.buttonLabel)}</span>
            <span aria-hidden="true">↗</span>
          </a>
        `);
      } else {
        buttons.push(`
          <a href="#contact" class="btn btn-gold btn-sm modal-jump-contact">
            <span>${escapeHtml(project.ctaLabel || "ติดต่อสอบถามโปรเจกต์")}</span>
            <span aria-hidden="true">↓</span>
          </a>
        `);
      }

      if (project.liveUrl) {
        buttons.push(`
          <a href="${escapeHtml(project.liveUrl)}" class="btn btn-glass btn-sm" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(project.liveLabel || "เปิดดูเว็บจริง")}</span>
            <span aria-hidden="true">↗</span>
          </a>
        `);
      }

      if (project.externalUrl) {
        buttons.push(`
          <a href="${escapeHtml(project.externalUrl)}" class="btn btn-glass btn-sm" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(project.externalLabel || "ดูโพสต์บน IG")}</span>
            <span aria-hidden="true">↗</span>
          </a>
        `);
      }

      actionsEl.innerHTML = buttons.join("");
      actionsEl.querySelectorAll(".modal-jump-contact").forEach((el) => {
        el.addEventListener("click", () => closeProjectModal());
      });
    }

    renderModalMedia();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function renderModalMedia() {
    if (!currentProject) return;
    const frame = document.getElementById("modalMediaFrame");
    const filmstrip = document.getElementById("albumFilmstrip");
    const counter = document.getElementById("modalCounter");

    if (currentProject.videoEmbedUrl) {
      const sep = currentProject.videoEmbedUrl.includes("?") ? "&" : "?";
      const embedSrc = `${currentProject.videoEmbedUrl}${sep}autoplay=1&mute=1&playsinline=1`;
      frame.innerHTML = `<iframe src="${escapeHtml(embedSrc)}" title="${escapeHtml(currentProject.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      if (filmstrip) filmstrip.classList.add("hidden");
      if (counter) counter.classList.add("hidden");
      if (galleryPrev) galleryPrev.classList.add("hidden");
      if (galleryNext) galleryNext.classList.add("hidden");
      return;
    }

    if (currentProject.videoSrc) {
      frame.innerHTML = `<video src="${escapeHtml(currentProject.videoSrc)}" poster="${escapeHtml(currentProject.cover)}" autoplay loop playsinline controls></video>`;
      const modalVid = frame.querySelector("video");
      if (modalVid) {
        modalVid.addEventListener("error", () => {
          frame.innerHTML = `<img src="${escapeHtml(currentProject.cover)}" alt="${escapeHtml(currentProject.title)}" />`;
        });
        modalVid.play().catch(() => {
          modalVid.muted = true;
          modalVid.play().catch(() => {});
        });
      }
      if (filmstrip) filmstrip.classList.add("hidden");
      if (counter) counter.classList.add("hidden");
      if (galleryPrev) galleryPrev.classList.add("hidden");
      if (galleryNext) galleryNext.classList.add("hidden");
      return;
    }

    const images =
      currentProject.gallery && currentProject.gallery.length
        ? currentProject.gallery
        : [currentProject.cover];

    frame.innerHTML = `<img src="${escapeHtml(images[currentImageIdx])}" alt="${escapeHtml(currentProject.categoryLabel)}" />`;

    const hasMultiple = images.length > 1;
    if (galleryPrev) galleryPrev.classList.toggle("hidden", !hasMultiple);
    if (galleryNext) galleryNext.classList.toggle("hidden", !hasMultiple);

    if (counter) {
      counter.classList.toggle("hidden", !hasMultiple);
      counter.textContent = `${currentImageIdx + 1} / ${images.length}`;
    }

    if (filmstrip) {
      filmstrip.classList.toggle("hidden", !hasMultiple);
      if (hasMultiple) {
        filmstrip.innerHTML = images
          .map(
            (src, idx) => `
              <button type="button" class="filmstrip-thumb ${idx === currentImageIdx ? "active" : ""}" data-idx="${idx}" aria-label="ดูภาพที่ ${idx + 1}">
                <img src="${escapeHtml(src)}" alt="" loading="lazy" />
              </button>
            `
          )
          .join("");

        filmstrip.querySelectorAll(".filmstrip-thumb").forEach((thumb) => {
          thumb.addEventListener("click", () => {
            currentImageIdx = Number(thumb.dataset.idx);
            renderModalMedia();
          });
        });

        const activeThumb = filmstrip.querySelector(".filmstrip-thumb.active");
        if (activeThumb) {
          activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      }
    }
  }

  // Touch swipe inside Album Lightbox (mobile left/right swipe)
  let touchStartX = 0;
  const stageEl = document.querySelector(".album-stage-wrap");
  if (stageEl) {
    stageEl.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    stageEl.addEventListener(
      "touchend",
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 42) {
          stepGallery(diff < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  function stepGallery(delta) {
    if (!currentProject) return;
    const images = currentProject.gallery?.length ? currentProject.gallery : [currentProject.cover];
    if (images.length <= 1) return;
    currentImageIdx = (currentImageIdx + delta + images.length) % images.length;
    renderModalMedia();
  }

  function closeProjectModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    // Clear iframe video playback if open
    const frame = document.getElementById("modalMediaFrame");
    if (frame) frame.innerHTML = "";
    currentProject = null;
  }

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (galleryPrev) galleryPrev.addEventListener("click", () => stepGallery(-1));
  if (galleryNext) galleryNext.addEventListener("click", () => stepGallery(1));

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!currentProject) return;
    if (e.key === "Escape") closeProjectModal();
    if (e.key === "ArrowLeft") stepGallery(-1);
    if (e.key === "ArrowRight") stepGallery(1);
  });

  // =========================================================================
  // 6. INTERACTIONS: NAV, HERO JUMP CHIPS, SCROLL REVEAL, COPY TOAST
  // =========================================================================
  function setupInteractions() {
    const header = document.getElementById("siteHeader");
    const dock = document.getElementById("floatingDock");
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");

    // Header & Floating Dock scroll state
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (dock) dock.classList.toggle("visible", y > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile nav drawer
    if (menuToggle && mobileNav) {
      const setMenuOpen = (isOpen) => {
        mobileNav.classList.toggle("open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        mobileNav.setAttribute("aria-hidden", String(!isOpen));
      };

      menuToggle.addEventListener("click", () => {
        setMenuOpen(!mobileNav.classList.contains("open"));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
      });
    }

    // Hero Discipline Quick-Jump Chips -> switch category & smooth scroll to Works
    document.querySelectorAll("[data-jump-cat]").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeCategory = chip.dataset.jumpCat;
        activeSubCategory = "all";
        renderFilters();
        renderWorks();
        const worksEl = document.getElementById("works");
        if (worksEl) worksEl.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Scroll Reveal Observer
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function copyToClipboard(value, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(value)
        .then(() => showToast(`คัดลอก ${label} (${value}) แล้ว`))
        .catch(() => fallbackCopy(value, label));
    } else {
      fallbackCopy(value, label);
    }
  }

  function fallbackCopy(value, label) {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`คัดลอก ${label} (${value}) แล้ว`);
    } catch {
      showToast(`ไอดีติดต่อ: ${value}`);
    }
    document.body.removeChild(ta);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && typeof text === "string") el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // =========================================================================
  // 7. PRICING PAGE & INTERACTIVE CALCULATOR (pricing.html)
  // =========================================================================
  let activePricingCat = "all";
  let calcJobId = null;
  let calcDurationId = null;
  let calcLocationId = null;
  let calcSplitCount = 1;
  let calcInitialized = false;

  function initPriceCalculator() {
    const calcRoot = document.getElementById("priceCalculator");
    const calcCfg = cfg.pricing?.calculator;
    if (!calcRoot || !calcCfg || !calcCfg.jobs?.length) return;

    if (!calcInitialized) {
      calcJobId = calcCfg.defaultJobId || calcCfg.jobs[0].id;
      const initialJob = calcCfg.jobs.find((j) => j.id === calcJobId) || calcCfg.jobs[0];
      calcDurationId = initialJob.durations[0].id;
      calcLocationId = calcCfg.locations[0].id;
      calcSplitCount = 1;
      calcInitialized = true;

      const minusBtn = document.getElementById("splitMinus");
      const plusBtn = document.getElementById("splitPlus");
      const copyBtn = document.getElementById("calcCopySummary");

      if (minusBtn) {
        minusBtn.addEventListener("click", () => {
          if (calcSplitCount > 1) {
            calcSplitCount--;
            renderPriceCalculator();
          }
        });
      }
      if (plusBtn) {
        plusBtn.addEventListener("click", () => {
          if (calcSplitCount < 10) {
            calcSplitCount++;
            renderPriceCalculator();
          }
        });
      }
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          const job = calcCfg.jobs.find((j) => j.id === calcJobId) || calcCfg.jobs[0];
          const dur = job.durations.find((d) => d.id === calcDurationId) || job.durations[0];
          const loc = calcCfg.locations.find((l) => l.id === calcLocationId) || calcCfg.locations[0];
          const splitText =
            job.allowSplit && calcSplitCount > 1
              ? ` (หาร ${calcSplitCount} คน ตกคนละ ~${Math.round(dur.price / calcSplitCount).toLocaleString()} บาท)`
              : "";
          const summaryMsg = `สวัสดีครับ สนใจจองคิวงาน: ${job.label} — ${dur.label} พื้นที่: ${loc.label} ราคาประเมิน ${dur.display}${splitText} ขอสอบถามรายละเอียดเพิ่มเติมครับ`;
          copyToClipboard(summaryMsg, "สรุปราคา");
        });
      }
    }

    renderPriceCalculator();
  }

  function renderPriceCalculator() {
    const calcCfg = cfg.pricing?.calculator;
    if (!calcCfg) return;

    const job = calcCfg.jobs.find((j) => j.id === calcJobId) || calcCfg.jobs[0];
    let dur = job.durations.find((d) => d.id === calcDurationId);
    if (!dur) {
      dur = job.durations[0];
      calcDurationId = dur.id;
    }
    const loc = calcCfg.locations.find((l) => l.id === calcLocationId) || calcCfg.locations[0];

    const jobWrap = document.getElementById("calcJobOptions");
    if (jobWrap) {
      jobWrap.innerHTML = calcCfg.jobs
        .map(
          (j) =>
            `<button type="button" class="calc-pill ${j.id === job.id ? "active" : ""}" data-job="${escapeHtml(j.id)}">${escapeHtml(j.label)}</button>`
        )
        .join("");
      jobWrap.querySelectorAll(".calc-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          calcJobId = btn.dataset.job;
          const nextJob = calcCfg.jobs.find((j) => j.id === calcJobId);
          calcDurationId = nextJob.durations[0].id;
          if (!nextJob.allowSplit) calcSplitCount = 1;
          renderPriceCalculator();
        });
      });
    }

    const durWrap = document.getElementById("calcDurationOptions");
    if (durWrap) {
      durWrap.innerHTML = job.durations
        .map(
          (d) =>
            `<button type="button" class="calc-pill ${d.id === dur.id ? "active" : ""}" data-dur="${escapeHtml(d.id)}">${escapeHtml(d.label)}</button>`
        )
        .join("");
      durWrap.querySelectorAll(".calc-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          calcDurationId = btn.dataset.dur;
          renderPriceCalculator();
        });
      });
    }

    const locWrap = document.getElementById("calcLocationOptions");
    if (locWrap) {
      locWrap.innerHTML = calcCfg.locations
        .map(
          (l) =>
            `<button type="button" class="calc-pill ${l.id === loc.id ? "active" : ""}" data-loc="${escapeHtml(l.id)}">${escapeHtml(l.label)}</button>`
        )
        .join("");
      locWrap.querySelectorAll(".calc-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          calcLocationId = btn.dataset.loc;
          renderPriceCalculator();
        });
      });
    }

    const splitRow = document.getElementById("calcSplitRow");
    if (splitRow) {
      splitRow.classList.toggle("hidden", !job.allowSplit);
    }
    setText("splitCount", String(calcSplitCount));

    setText("calcSummaryJob", job.label);
    setText("calcSummaryMeta", `${dur.label} • ${loc.label}`);
    setText("calcTotalPrice", dur.display);
    setText("calcLocationNote", `📍 ${loc.note}`);

    const perPersonEl = document.getElementById("calcPerPerson");
    if (perPersonEl) {
      if (job.allowSplit && calcSplitCount > 1 && dur.price) {
        const each = Math.round(dur.price / calcSplitCount);
        perPersonEl.textContent = `หารกัน ${calcSplitCount} คน = ตกคนละ ฿${each.toLocaleString()} / คน`;
      } else {
        perPersonEl.textContent = "";
      }
    }
  }

  function renderPricingPage() {
    const grid = document.getElementById("pricingGrid");
    if (!grid || !cfg.pricing) return;

    initPriceCalculator();

    const { pricing } = cfg;
    setText("pricingEyebrow", pricing.eyebrow);
    setText("pricingTitle", pricing.title);
    setText("pricingSubtitle", pricing.subtitle);

    const line = cfg.contacts.find((c) => c.id === "line");
    const lineCta = document.getElementById("pricingLineCta");
    if (lineCta && line) {
      lineCta.href = line.url;
    }

    // Filter tabs
    const filterBar = document.getElementById("pricingFilterBar");
    if (filterBar) {
      filterBar.innerHTML = pricing.categories
        .map((cat) => {
          const isActive = cat.id === activePricingCat;
          return `
            <button
              type="button"
              class="filter-tab ${isActive ? "active" : ""}"
              role="tab"
              aria-selected="${isActive}"
              data-pcat="${escapeHtml(cat.id)}"
            >
              <span>${escapeHtml(cat.label)}</span>
            </button>
          `;
        })
        .join("");

      filterBar.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activePricingCat = btn.dataset.pcat;
          renderPricingPage();
        });
      });
    }

    const list =
      activePricingCat === "all"
        ? pricing.packages
        : pricing.packages.filter((p) => p.category === activePricingCat);

    const lineUrl = line ? line.url : "index.html#contact";

    grid.innerHTML = list
      .map((pkg) => {
        const tiersHtml = (pkg.tiers || [])
          .map(
            (t) => `
              <div class="price-tier-row">
                <span>${escapeHtml(t.label)}</span>
                <strong>${escapeHtml(t.price)}</strong>
              </div>
            `
          )
          .join("");

        const includesHtml = (pkg.includes || [])
          .map((inc) => `<li>${escapeHtml(inc)}</li>`)
          .join("");

        return `
          <article class="price-card ${pkg.featured ? "featured" : ""}">
            <div>
              <div class="price-card-top">
                <span class="price-badge">${escapeHtml(pkg.badge)}</span>
                <span class="price-location-tag">${escapeHtml(pkg.locationTag || "")}</span>
              </div>
              <h2 class="price-name">${escapeHtml(pkg.name)}</h2>
              <div class="price-amount-row">
                <span class="price-amount">${escapeHtml(pkg.priceMain)}</span>
                <span class="price-unit">${escapeHtml(pkg.priceUnit || "")}</span>
              </div>
              ${tiersHtml ? `<div class="price-tiers">${tiersHtml}</div>` : ""}
              <ul class="price-includes">${includesHtml}</ul>
            </div>
            <div class="price-card-actions">
              <a href="${escapeHtml(cfg.booking.url)}" class="btn btn-gold" target="_blank" rel="noopener noreferrer">จองคิว ↗</a>
              <a href="${escapeHtml(lineUrl)}" class="btn btn-glass" target="_blank" rel="noopener noreferrer">ถามราคา Line</a>
            </div>
          </article>
        `;
      })
      .join("");

    // Location & booking notes
    const notesEl = document.getElementById("pricingNotesList");
    if (notesEl) {
      const locItems = (pricing.locationRates || []).map(
        (loc) => `<li><strong>📍 ${escapeHtml(loc.area)}</strong>${escapeHtml(loc.detail)}</li>`
      );
      const noteItems = (pricing.notes || []).map((n) => `<li>• ${escapeHtml(n)}</li>`);
      notesEl.innerHTML = [...locItems, ...noteItems].join("");
    }
  }

  // Boot
  hydrateBrand();
  initPriceCalculator();
  renderFilters();
  renderWorks();
  renderServices();
  renderContacts();
  renderPricingPage();
  setupInteractions();
})();
