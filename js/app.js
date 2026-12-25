(() => {
  const S = window.SITE;
  const SIZES = window.SIZES || {};
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const albumsOf = (type) => S.albums.filter((a) => a.type === type);
  const src = (folder, n) => `assets/images/albums/${folder}/${String(n).padStart(2, "0")}.jpg`;
  const coverOf = (a) => a.cover || src(a.folder, a.coverPhoto || 1);
  const baht = (n) => n.toLocaleString("en-US");
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

  // el("a", { href }, child, "text") — สร้างอิลิเมนต์โดยไม่ต้องต่อ HTML เอง
  function el(tag, props = {}, ...kids) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k in node && k !== "width" && k !== "height") node[k] = v;
      else node.setAttribute(k, v);
    }
    node.append(...kids);
    return node;
  }

  function card(href, photo, focus, title, note) {
    const img = el("img", { alt: "", loading: "lazy", src: photo });
    img.style.objectPosition = focus;
    return el("a", { className: "card", href }, img, el("div", {}, el("h3", {}, title), el("p", {}, note)));
  }
  const clip = (a) => el("a", { className: "clip", href: `work.html?job=${a.id}` }, el("div", { className: "clip-pic" }, el("img", { alt: "", loading: "lazy", src: a.cover }), el("span", {}, "ดูคลิป")), el("h3", {}, a.title));
  const from = (t) => `เริ่มต้น ${baht(t.from)} บาท`;

  document.querySelectorAll("[data-booking]").forEach((a) => (a.href = S.booking));
  document.querySelectorAll("[data-line]").forEach((a) => (a.href = S.line));

  if ($("types")) home();
  if ($("workPage")) work();

  /* ---------- หน้าแรก ---------- */
  function home() {
    $("types").append(
      ...S.types
        .filter((t) => t.photo)
        .map((t) => {
          // ประเภทที่มีงานเดียว กดแล้วเข้าอัลบั้มเลย
          const list = albumsOf(t.id);
          const href = list.length === 1 ? `work.html?job=${list[0].id}` : `work.html?type=${t.id}`;
          return card(href, `assets/images/albums/${t.photo}.jpg`, t.focus, t.label, from(t));
        })
    );
    $("clips").append(...albumsOf("video").map(clip));

    const range = (o) => `${o.from ? "เริ่มต้น " : ""}${baht(o.price)}${o.to ? `–${baht(o.to)}` : ""} บาท`;
    $("rates").append(
      ...S.prices.map((j) =>
        el(
          "details",
          {},
          el("summary", {}, el("b", {}, j.label), el("span", {}, `เริ่มต้น ${baht(j.options[0].price)}`)),
          el("table", {}, el("tbody", {}, ...j.options.map((o) => el("tr", {}, el("th", { scope: "row" }, o.label), el("td", {}, range(o))))))
        )
      )
    );
    // รายการเพิ่งถูกใส่เข้ามา เลื่อนไปยังหัวข้อที่ลิงก์ระบุอีกครั้ง
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" });
  }

  /* ---------- หน้าผลงาน ---------- */
  function work() {
    const album = S.albums.find((a) => a.id === params.get("job"));
    const type = S.types.find((t) => t.id === (album ? album.type : (params.get("type") || "").replace("portfolio", "profile")));
    const list = type ? albumsOf(type.id) : [];
    if (!type) return location.replace("index.html#works");
    if (!album && list.length === 1) return location.replace(`work.html?job=${list[0].id}`);

    const name = album ? album.title : type.label;
    document.title = `${name} | snaps_dash ช่างภาพนครศรีธรรมราช`;
    $("title").textContent = name;
    const up = album && list.length > 1;
    $("back").href = up ? `work.html?type=${type.id}` : "index.html#works";
    $("back").textContent = up ? `กลับไปงาน${type.label}` : "กลับไปเลือกผลงาน";
    $("askPrice").textContent = `งาน${type.label} ${from(type)}`;

    if (!album && type.id === "video") {
      $("meta").textContent = "กดที่รูปเพื่อดูคลิป";
      const box = el("section", { className: "night" }, el("div", { className: "clips" }, ...list.map(clip)));
      box.style.marginBottom = "var(--space)";
      $("content").append(box);
    } else if (!album) {
      $("meta").textContent = "กดที่รูปเพื่อดูทั้งอัลบั้ม";
      const shape = list.length === 2 ? " two" : list.length === 5 ? " lead" : "";
      $("content").append(el("div", { className: `cards${shape}` }, ...list.map((a) => card(`work.html?job=${a.id}`, coverOf(a), a.focus, a.title, `${a.photos} ภาพ`))));
    } else if (album.video) {
      $("meta").textContent = "กดเล่นเพื่อดูวิดีโอ";
      $("content").append(el("video", { className: "movie", src: album.video, poster: album.cover, controls: true, playsInline: true, preload: "none" }));
    } else {
      $("meta").textContent = `${album.photos} ภาพ กดที่รูปเพื่อดูเต็มจอ`;
      wall(album);
    }
  }

  function wall(a) {
    const box = el("div", { className: "wall" });
    $("content").append(box);
    const size = (i) => (SIZES[a.folder] && SIZES[a.folder][i]) || [3, 4];
    const photos = Array.from({ length: a.photos }, (_, i) => {
      const [w, h] = size(i);
      const img = el("img", { alt: `${a.title} ภาพที่ ${i + 1}`, loading: i < 6 ? "eager" : "lazy", width: w, height: h, src: src(a.folder, i + 1) });
      const b = el("button", { type: "button" }, img);
      b.addEventListener("click", () => open(i));
      return b;
    });

    // วางรูปลงคอลัมน์ที่สั้นที่สุด ลำดับจะไล่จากบนลงล่าง
    let cols = 0;
    function layout() {
      const n = Math.min(innerWidth < 700 ? 2 : 3, a.photos);
      if (n === cols) return;
      cols = n;
      const boxes = Array.from({ length: n }, () => el("div"));
      const heights = boxes.map(() => 0);
      photos.forEach((p, i) => {
        const c = heights.indexOf(Math.min(...heights));
        boxes[c].append(p);
        heights[c] += size(i)[1] / size(i)[0];
      });
      box.replaceChildren(...boxes);
    }
    layout();
    addEventListener("resize", layout);

    /* ดูเต็มจอ: ปัดหรือกดปุ่ม ปุ่มย้อนกลับของมือถือ = ปิดรูป */
    const viewer = $("viewer");
    const strip = $("strip");
    strip.append(...photos.map((_, i) => el("div", {}, el("img", { alt: `${a.title} ภาพที่ ${i + 1}`, loading: "lazy", src: src(a.folder, i + 1) }))));
    const at = () => Math.round(strip.scrollLeft / strip.clientWidth);
    const go = (i, behavior = smooth) => strip.scrollTo({ left: i * strip.clientWidth, behavior });
    function count() {
      $("count").textContent = `ภาพที่ ${at() + 1} จาก ${a.photos}`;
      $("prev").disabled = at() === 0;
      $("next").disabled = at() === a.photos - 1;
    }
    function open(i) {
      viewer.showModal();
      document.body.style.overflow = "hidden";
      history.pushState({ viewer: true }, "");
      go(i, "instant");
      count();
    }
    const close = () => history.back();
    addEventListener("popstate", () => viewer.open && viewer.close());
    viewer.addEventListener("cancel", (e) => {
      e.preventDefault();
      close();
    });
    viewer.addEventListener("close", () => (document.body.style.overflow = ""));
    strip.addEventListener("scroll", count, { passive: true });
    $("close").addEventListener("click", close);
    $("prev").addEventListener("click", () => go(at() - 1));
    $("next").addEventListener("click", () => go(at() + 1));
    viewer.addEventListener("keydown", (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (step) {
        e.preventDefault();
        go(at() + step);
      }
    });
  }
})();
