(() => {
  const S = window.SITE;
  const SIZES = window.SIZES || {};
  const $ = (id) => document.getElementById(id);
  const albumsOf = (type) => S.albums.filter((a) => a.type === type);
  const src = (folder, n) => `assets/images/albums/${folder}/${String(n).padStart(2, "0")}.jpg`;
  const coverOf = (a) => a.cover || src(a.folder, a.coverPhoto || 1);
  const baht = (n) => n.toLocaleString("en-US");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  function albumCard(a) {
    const img = el("img", { alt: "", loading: "lazy", src: coverOf(a) });
    img.style.objectPosition = a.focus;
    const photo = el("div", { className: "album-photo" }, img);
    if (a.video) photo.append(el("span", { className: "play" }));
    return el(
      "a",
      { className: "album", href: `work.html?job=${a.id}` },
      photo,
      el("h3", {}, a.title),
      el("p", {}, a.video ? "วิดีโอ" : `${a.photos} ภาพ`)
    );
  }

  document.querySelectorAll("[data-booking]").forEach((a) => (a.href = S.booking));
  document.querySelectorAll("[data-line]").forEach((a) => (a.href = S.line));

  if ($("words")) home();
  if ($("albumPage")) albumPage();
  if ($("calc")) prices();

  /* ---------- หน้าแรก ---------- */
  function home() {
    const params = new URLSearchParams(location.search);
    const asked = S.types.find((t) => t.id === params.get("type"));
    let picked = asked || S.types[0];

    const photos = {};
    function showPhoto(t) {
      if (!photos[t.id]) {
        const img = el("img", { alt: `ตัวอย่างงาน${t.label}`, src: `assets/images/albums/${t.photo}.jpg` });
        img.style.objectPosition = t.focus;
        photos[t.id] = img;
        $("pickPhoto").append(img);
        img.getBoundingClientRect();
      }
      const on = () => {
        if (picked !== t) return;
        Object.values(photos).forEach((p) => p.classList.toggle("on", p === photos[t.id]));
      };
      const img = photos[t.id];
      img.complete ? on() : img.addEventListener("load", on, { once: true });
    }

    function pick(t) {
      picked = t;
      wordButtons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.type === t.id));
      $("pickPrice").textContent = t.price;
      const n = albumsOf(t.id).length;
      $("pickGo").textContent = `ดูงาน${/^[A-Z]/.test(t.label) ? " " : ""}${t.label} ${n} ${t.id === "video" ? "คลิป" : "งาน"}`;
      showPhoto(t);
    }

    const wordButtons = S.types.map((t) => {
      const b = el("button", { type: "button" }, t.short || t.label);
      b.dataset.type = t.id;
      b.addEventListener("click", () => pick(t));
      return b;
    });
    $("words").append(...wordButtons);

    const tabs = [{ id: "all", label: "ทั้งหมด" }, ...S.types].map((t) => {
      const b = el("button", { type: "button" }, t.short || t.label);
      b.dataset.type = t.id;
      b.addEventListener("click", () => {
        filter(t.id);
        if ($("albums").getBoundingClientRect().top < 0) toWorks();
      });
      return b;
    });
    $("tabs").append(...tabs);

    function filter(type) {
      const all = type === "all";
      $("albums").classList.toggle("all", all);
      $("albums").replaceChildren(...(all ? S.albums : albumsOf(type)).map(albumCard));
      tabs.forEach((b) => {
        const on = b.dataset.type === type;
        b.setAttribute("aria-pressed", on);
        if (on) $("tabs").scrollTo({ left: b.offsetLeft - 60, behavior: "smooth" });
      });
      history.replaceState(null, "", all ? location.pathname : `?type=${type}`);
    }
    const toWorks = () => $("works").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });

    $("pickGo").addEventListener("click", () => {
      filter(picked.id);
      toWorks();
    });

    pick(picked);
    filter(asked ? asked.id : "all");
    if (asked) $("works").scrollIntoView({ behavior: "instant" });
    // โหลดรูปของประเภทอื่นไว้ก่อน กดแล้วเปลี่ยนทันที
    addEventListener("load", () => S.types.forEach((t) => (new Image().src = `assets/images/albums/${t.photo}.jpg`)));
  }

  /* ---------- หน้าอัลบั้ม ---------- */
  function albumPage() {
    const params = new URLSearchParams(location.search);
    const a = S.albums.find((x) => x.id === params.get("job"));
    if (!a) {
      const t = params.get("type");
      location.replace(t ? `index.html?type=${encodeURIComponent(t)}` : "index.html");
      return;
    }
    const type = S.types.find((t) => t.id === a.type);
    document.title = `${a.title} | snaps_dash ช่างภาพนครศรีธรรมราช`;
    $("back").href = `index.html?type=${type.id}`;
    $("back").textContent = `‹ งาน${/^[A-Z]/.test(type.label) ? " " : ""}${type.label}ทั้งหมด`;
    $("title").textContent = a.title;
    $("meta").append(a.video ? "วิดีโอ " : `${a.photos} ภาพ `, el("a", { href: a.ig, target: "_blank", rel: "noopener" }, "ดูโพสต์ใน Instagram"));
    $("askPrice").textContent = type.price;
    $("askCalc").href = `pricing.html?job=${type.job}`;

    if (a.video) {
      $("wall").append(el("video", { className: "clip", src: a.video, poster: coverOf(a), controls: true, playsInline: true, preload: "metadata" }));
    } else {
      wall(a);
    }

    const same = albumsOf(a.type).filter((x) => x !== a);
    const rest = S.albums.filter((x) => x.type !== a.type && !x.video);
    $("more").append(...[...same, ...rest].slice(0, 4).map(albumCard));
  }

  function wall(a) {
    const size = (i) => (SIZES[a.folder] && SIZES[a.folder][i]) || [3, 4];
    const tiles = Array.from({ length: a.photos }, (_, i) => {
      const [w, h] = size(i);
      const img = el("img", { alt: `${a.title} ภาพที่ ${i + 1}`, loading: i < 6 ? "eager" : "lazy", width: w, height: h, src: src(a.folder, i + 1) });
      const b = el("button", { type: "button", "aria-label": `ดูภาพที่ ${i + 1} เต็มจอ` }, img);
      b.addEventListener("click", () => openViewer(i));
      return b;
    });

    // เรียงรูปลงคอลัมน์ที่สั้นที่สุด ให้ลำดับไล่จากบนลงล่างตามอัลบั้ม
    let cols = 0;
    function layout() {
      const n = innerWidth < 700 ? 2 : innerWidth < 1100 || a.photos < 6 ? 3 : 4;
      if (n === cols) return;
      cols = n;
      const boxes = Array.from({ length: Math.min(n, a.photos) }, () => el("div"));
      const heights = boxes.map(() => 0);
      tiles.forEach((tile, i) => {
        const c = heights.indexOf(Math.min(...heights));
        boxes[c].append(tile);
        heights[c] += size(i)[1] / size(i)[0];
      });
      $("wall").replaceChildren(...boxes);
    }
    layout();
    addEventListener("resize", layout);

    /* ดูรูปเต็มจอ: ปัดซ้ายขวาได้ ปุ่มย้อนกลับของมือถือ = ปิดรูป */
    const viewer = $("viewer");
    const strip = $("strip");
    strip.append(...tiles.map((_, i) => el("div", {}, el("img", { alt: `${a.title} ภาพที่ ${i + 1}`, loading: "lazy", src: src(a.folder, i + 1) }))));
    const at = () => Math.round(strip.scrollLeft / strip.clientWidth);
    const go = (i, smooth) => strip.scrollTo({ left: i * strip.clientWidth, behavior: smooth && !reduced ? "smooth" : "instant" });
    const count = () => {
      $("count").textContent = `${at() + 1} จาก ${a.photos}`;
      $("prev").hidden = at() === 0;
      $("next").hidden = at() === a.photos - 1;
    };
    function openViewer(i) {
      viewer.showModal();
      document.body.style.overflow = "hidden";
      history.pushState({ viewer: true }, "");
      go(i);
      count();
    }
    const close = () => history.back();
    addEventListener("popstate", () => viewer.open && viewer.close());
    viewer.addEventListener("cancel", (e) => {
      e.preventDefault();
      close();
    });
    viewer.addEventListener("close", () => {
      document.body.style.overflow = "";
      tiles[at()]?.focus({ preventScroll: true });
    });
    strip.addEventListener("scroll", count, { passive: true });
    $("close").addEventListener("click", close);
    $("prev").addEventListener("click", () => go(at() - 1, true));
    $("next").addEventListener("click", () => go(at() + 1, true));
    viewer.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") (e.preventDefault(), go(at() - 1, true));
      if (e.key === "ArrowRight") (e.preventDefault(), go(at() + 1, true));
    });
  }

  /* ---------- หน้าราคา ---------- */
  function prices() {
    const range = (o) => `${o.from ? "เริ่มต้น " : ""}${baht(o.price)}${o.to ? `–${baht(o.to)}` : ""}`;
    const asked = new URLSearchParams(location.search).get("job");
    const state = { job: S.prices.find((j) => j.id === asked) || S.prices[0], option: 0, place: 0, people: 1 };

    const choices = (box, labels, current, choose) =>
      $(box).replaceChildren(
        ...labels.map((label, i) => {
          const b = el("button", { type: "button", "aria-pressed": i === current }, label);
          b.addEventListener("click", () => {
            choose(i);
            draw();
            $(box).children[i].focus();
          });
          return b;
        })
      );

    function draw() {
      const { job } = state;
      const o = job.options[state.option];
      choices("jobs", S.prices.map((j) => j.label), S.prices.indexOf(job), (i) => Object.assign(state, { job: S.prices[i], option: 0, people: 1 }));
      choices("times", job.options.map((x) => x.label), state.option, (i) => (state.option = i));
      choices("places", S.places, state.place, (i) => (state.place = i));
      $("split").hidden = !job.split;
      $("people").textContent = `${state.people} คน`;
      $("less").disabled = state.people === 1;
      $("more").disabled = state.people === 10;
      $("sumWhat").textContent = `${job.label} ${o.label}`;
      $("sumPrice").textContent = $("barPrice").textContent = `${range(o)} บาท`;
      $("sumEach").textContent = state.people > 1 ? `หาร ${state.people} คน ตกคนละประมาณ ${baht(Math.ceil(o.price / state.people))} บาท` : "";
      $("copied").textContent = "";
    }

    $("less").addEventListener("click", () => (state.people--, draw()));
    $("more").addEventListener("click", () => (state.people++, draw()));
    $("copy").addEventListener("click", async () => {
      const o = state.job.options[state.option];
      const lines = [`สนใจ ${state.job.label}`, `เวลา: ${o.label}`, `สถานที่: ${S.places[state.place]}`, `ราคาประเมินจากเว็บ: ${range(o)} บาท`];
      if (state.people > 1) lines.push(`หาร ${state.people} คน`);
      try {
        await navigator.clipboard.writeText(lines.join("\n"));
        $("copied").textContent = "คัดลอกแล้ว วางในแชต LINE ได้เลย";
      } catch {
        $("copied").textContent = "คัดลอกไม่ได้ในเบราว์เซอร์นี้ แคปหน้าจอส่งมาแทนได้";
      }
    });

    $("rates").append(
      ...S.prices.flatMap((j) => [
        el("tr", {}, el("th", { colSpan: 2, scope: "colgroup" }, j.label)),
        ...j.options.map((o) => el("tr", {}, el("td", {}, o.label), el("td", {}, `${range(o)} บาท`)))
      ])
    );
    draw();
  }
})();
