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

  function tile(href, photo, focus, title, note, video) {
    const img = el("img", { alt: "", loading: "lazy", src: photo });
    img.style.objectPosition = focus;
    const a = el("a", { className: "tile", href }, img, el("div", {}, el("h3", {}, title), el("p", {}, note)));
    if (video) a.append(el("span", { className: "play" }));
    return a;
  }
  const albumTile = (a) => tile(`work.html?job=${a.id}`, coverOf(a), a.focus, a.title, a.video ? "วิดีโอ" : `${a.photos} ภาพ`, a.video);

  document.querySelectorAll("[data-booking]").forEach((a) => (a.href = S.booking));
  document.querySelectorAll("[data-line]").forEach((a) => (a.href = S.line));

  if ($("types")) {
    $("types").append(
      ...S.types.map((t) => {
        // ประเภทที่มีงานเดียว กดแล้วเข้าอัลบั้มเลย
        const list = albumsOf(t.id);
        const href = list.length === 1 ? `work.html?job=${list[0].id}` : `work.html?type=${t.id}`;
        return tile(href, `assets/images/albums/${t.photo}.jpg`, t.focus, t.label, `เริ่มต้น ${baht(t.from)} บาท`);
      })
    );
  }
  if ($("prices")) prices();
  if ($("workPage")) {
    const album = S.albums.find((a) => a.id === params.get("job"));
    const type = S.types.find((t) => t.id === params.get("type"));
    if (album) albumPage(album);
    else if (type && albumsOf(type.id).length === 1) location.replace(`work.html?job=${albumsOf(type.id)[0].id}`);
    else listPage(type);
  }

  /* ---------- รวมผลงาน ---------- */
  function listPage(type) {
    const name = type ? type.label : "ผลงานทั้งหมด";
    document.title = `${name} | snaps_dash ช่างภาพนครศรีธรรมราช`;
    $("kinds").hidden = false;
    $("kinds").append(
      ...[{ label: "ทั้งหมด" }, ...S.types].map((t) => {
        const a = el("a", { href: t.id ? `work.html?type=${t.id}` : "work.html" }, t.label);
        if (t.id === (type && type.id)) a.setAttribute("aria-current", "page");
        return a;
      })
    );
    const now = $("kinds").querySelector("[aria-current]");
    $("kinds").scrollLeft = now.offsetLeft - 60;

    // จัดจำนวนคอลัมน์ตามจำนวนงาน ให้แถวเต็มพอดีไม่มีช่องโหว่
    const list = type ? albumsOf(type.id) : S.albums;
    const n = list.length;
    const grid = el("div", { className: `tiles${n % 2 ? " odd" : ""}${type ? "" : " all"}${n === 2 ? " two" : ""}` }, ...list.map(albumTile));
    if (type) grid.style.setProperty("--cols", n > 5 ? 4 : n);
    $("content").append(el("h1", { className: "sr" }, name), grid);
    if (type) ask(type);
  }

  function ask(type) {
    $("ask").hidden = false;
    $("askPrice").textContent = `งาน${type.label} เริ่มต้น ${baht(type.from)} บาท`;
  }

  /* ---------- อัลบั้ม ---------- */
  function albumPage(a) {
    const type = S.types.find((t) => t.id === a.type);
    $("albumHead").hidden = false;
    const same = albumsOf(a.type).filter((x) => x !== a);
    document.title = `${a.title} | snaps_dash ช่างภาพนครศรีธรรมราช`;
    $("title").textContent = a.title;
    $("meta").textContent = a.video ? "กดเล่นเพื่อดูวิดีโอ" : `${a.photos} ภาพ กดที่รูปเพื่อดูเต็มจอ`;
    $("back").href = same.length ? `work.html?type=${type.id}` : "work.html";
    $("back").textContent = same.length ? `‹ งาน${type.label}ทั้งหมด` : "‹ ผลงานทั้งหมด";
    if (a.video) {
      $("content").append(el("video", { className: "clip", src: a.video, poster: coverOf(a), controls: true, playsInline: true, preload: "none" }));
    } else {
      wall(a);
    }
    ask(type);
    $("more").hidden = false;
    const rest = S.albums.filter((x) => x.type !== a.type && !x.video);
    $("moreTiles").append(...[...same, ...rest].slice(0, 4).map(albumTile));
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

  /* ---------- ราคา ---------- */
  function prices() {
    $("prices").append(
      ...S.prices.map((j) =>
        el(
          "section",
          { className: "price" },
          el("h2", {}, j.label),
          el(
            "table",
            {},
            el(
              "tbody",
              {},
              ...j.options.map((o) => el("tr", {}, el("th", { scope: "row" }, o.label), el("td", {}, `${o.from ? "เริ่มต้น " : ""}${baht(o.price)}${o.to ? `–${baht(o.to)}` : ""} บาท`)))
            )
          )
        )
      )
    );
  }
})();
