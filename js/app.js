(() => {
  const S = window.SITE;
  const SIZES = window.SIZES || {};
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const albumsOf = (type) => S.albums.filter((a) => a.type === type);
  const src = (folder, n) => `assets/images/albums/${folder}/${String(n).padStart(2, "0")}.jpg`;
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

  // หน้าของแต่ละประเภทและแต่ละงานสร้างไว้แล้วด้วย tools/build.mjs
  const jobUrl = (a) => `/job/${a.id}`;
  const typeUrl = (t) => `/${t.id}`;
  const framesOf = (a) => (a.video ? [a.cover] : a.frames.map((n) => src(a.folder, n)));
  const from = (t) => `เริ่มต้น ${baht(t.from)} บาท`;

  // ฉากหนึ่งฉาก: คอมเห็น 3 เฟรมเรียงกัน มือถือตัดสลับทีละเฟรมเหมือนตัดต่อหนัง
  function fillFrames(box, list, name, first = false) {
    box.classList.toggle("few", list.length < 3);
    box.append(...list.map((s, i) => el("img", { loading: first ? "eager" : "lazy", src: s, alt: i ? "" : name })));
    const lead = list.length === 3 ? 1 : 0;
    box.children[lead].classList.add("on");
    if (list.length > 1) cutter.observe(box);
  }
  const showing = new Set();
  const cutter = new IntersectionObserver((seen) => seen.forEach((s) => showing[s.isIntersecting ? "add" : "delete"](s.target)), { threshold: 0.6 });
  if (smooth === "smooth") {
    setInterval(() => {
      showing.forEach((box) => {
        const now = box.querySelector(".on");
        const next = now.nextElementSibling || box.firstElementChild;
        if (!next.complete) return;
        now.classList.remove("on");
        next.classList.add("on");
      });
    }, 2400);
  }
  function scene(href, list, name, note, action) {
    const box = el("div", { className: "frames" });
    fillFrames(box, list, `ตัวอย่างงาน ${name}`);
    return el("a", { className: "scene", href }, box, el("div", { className: "sub" }, el("h2", {}, name), el("p", {}, note), el("span", { className: "go" }, action)));
  }
  const albumScene = (a) => scene(jobUrl(a), framesOf(a), a.title, a.video ? "วิดีโอ" : `${a.photos} ภาพ`, a.video ? "ดูคลิป" : "ดูทั้งอัลบั้ม");

  document.querySelectorAll("[data-booking]").forEach((a) => (a.href = S.booking));
  document.querySelectorAll("[data-line]").forEach((a) => (a.href = S.line));

  // ตัวเลือกโทนสีสำหรับพรีวิว: ?look=earth หรือ ?look=cinema
  if (params.get("look")) document.cookie = `look=${params.get("look")}; path=/`;

  if ($("scenes")) home();
  if ($("workPage")) work();

  /* ---------- หน้าแรก ---------- */
  function home() {
    const pic = (f) => `assets/images/albums/${f}.jpg`;
    fillFrames(document.querySelector("#opening .frames"), S.opening.map(pic), "คู่รักนั่งพิงกันริมหน้าต่างรถไฟ", true);
    S.types.forEach((t) => {
      // ประเภทที่มีงานเดียว กดแล้วเข้าอัลบั้มเลย
      const list = albumsOf(t.id);
      const href = list.length === 1 ? jobUrl(list[0]) : typeUrl(t);
      $("works").append(el("a", { href }, t.label));
      const s = scene(href, t.frames.map(pic), t.label, from(t), "ดูผลงาน");
      if (t.id === "video") s.classList.add("stage");
      $("scenes").append(s);
    });

    const range = (o) => `${o.from ? "เริ่มต้น " : ""}${baht(o.price)}${o.to ? `–${baht(o.to)}` : ""} บาท`;
    $("rates").append(...S.prices.flatMap((j) => [el("h3", {}, j.label), el("dl", {}, ...j.options.flatMap((o) => [el("dt", {}, o.label), el("dd", {}, range(o))]))]));
    // ฉากเพิ่งถูกใส่เข้ามา เลื่อนไปยังหัวข้อที่ลิงก์ระบุอีกครั้ง
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" });
  }

  /* ---------- หน้าผลงาน ---------- */
  function work() {
    const page = document.body.dataset;
    const album = S.albums.find((a) => a.id === (page.job || params.get("job")));
    const type = S.types.find((t) => t.id === (album ? album.type : (page.type || params.get("type") || "").replace("portfolio", "profile")));
    const list = type ? albumsOf(type.id) : [];
    if (!type) return location.replace("index.html#works");
    if (!album && list.length === 1) return location.replace(jobUrl(list[0]));

    const name = album ? album.title : type.label;
    document.title = `${name} | snaps_dash ช่างภาพนครศรีธรรมราช`;
    $("title").textContent = name;
    const up = album && list.length > 1;
    $("back").href = up ? typeUrl(type) : "index.html#works";
    $("back").textContent = up ? `กลับไปงาน${type.label}` : "กลับไปเลือกงาน";
    $("askPrice").textContent = `งาน${type.label} ${from(type)}`;

    if (!album) {
      $("meta").textContent = type.id === "video" ? `${list.length} คลิป` : `${list.length} อัลบั้ม`;
      $("content").append(...list.map(albumScene));
    } else if (album.video) {
      $("meta").textContent = "กดเล่นเพื่อดูวิดีโอ";
      $("content").append(el("video", { className: "movie", src: album.video, poster: album.cover, controls: true, playsInline: true, preload: "none" }));
    } else {
      $("meta").textContent = `${album.photos} ภาพ กดที่รูปเพื่อดูเต็มจอ`;
      reel(album);
    }
  }

  function reel(a) {
    const box = el("div", { className: "reel" });
    $("content").append(box);
    const ratio = (i) => (([w, h]) => w / h)((SIZES[a.folder] && SIZES[a.folder][i]) || [3, 4]);
    const photos = Array.from({ length: a.photos }, (_, i) => {
      const [w, h] = (SIZES[a.folder] && SIZES[a.folder][i]) || [3, 4];
      const img = el("img", { alt: `${a.title} ภาพที่ ${i + 1}`, loading: i < 4 ? "eager" : "lazy", width: w, height: h, src: src(a.folder, i + 1) });
      const b = el("button", { type: "button" }, img);
      b.style.flex = `${ratio(i) * 100} 1 0`;
      b.addEventListener("click", () => open(i));
      return b;
    });

    // แบ่งแถวให้สูงพอดีจอ ทุกแถวกว้างเต็มขอบ
    let wide = null;
    function layout() {
      const now = innerWidth >= 760;
      if (now === wide) return;
      wide = now;
      const full = now ? 2.1 : 1.2;
      const rows = [];
      let row = [], sum = 0;
      photos.forEach((_, i) => {
        row.push(i);
        sum += ratio(i);
        // มือถือ: เปิดด้วยรูปเดี่ยวใหญ่ แล้วสลับคู่กับเดี่ยว
        const solo = !now && row.length === 1 && rows.length % 3 === 0;
        if (sum >= full || solo) (rows.push(row), (row = []), (sum = 0));
      });
      if (row.length) {
        const last = rows[rows.length - 1];
        row.length === 1 && now && last ? last.push(...row) : rows.push(row);
      }
      box.replaceChildren(...rows.map((r) => el("div", {}, ...r.map((i) => photos[i]))));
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
