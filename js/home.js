// หน้าแรก 3 แบบให้เลือก (a.html, b.html, c.html)
(() => {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const of = (t) => S.albums.filter((a) => a.type === t.id);
  const pic = (a, n) => a.cover || `assets/images/albums/${a.folder}/${String(n || a.coverPhoto || 1).padStart(2, "0")}.jpg`;
  const link = (t) => (of(t).length === 1 ? `work.html?job=${of(t)[0].id}` : `work.html?type=${t.id}`);
  const price = (t) => `เริ่มต้น ${t.from.toLocaleString("en-US")} บาท`;
  const el = (tag, props, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const typePhoto = (t) => {
    const i = el("img", { src: `assets/images/albums/${t.photo}.jpg`, alt: "" });
    i.style.objectPosition = t.focus;
    return i;
  };
  document.querySelectorAll("[data-booking]").forEach((a) => (a.href = S.booking));
  document.querySelectorAll("[data-line]").forEach((a) => (a.href = S.line));

  if ($("grid")) {
    const buttons = S.types.map((t) => {
      const b = el("button", { type: "button" }, typePhoto(t), t.label);
      b.onclick = () => show(b.getAttribute("aria-pressed") === "true" ? null : t);
      return b;
    });
    $("kinds").append(...buttons);
    function show(t) {
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", S.types[i] === t));
      $("now").textContent = t ? t.label : "ผลงานทั้งหมด";
      $("price").textContent = t ? price(t) : "กดรูปเพื่อดูทั้งอัลบั้ม";
      $("grid").replaceChildren(
        ...(t ? of(t) : S.albums).map((a) => {
          const i = el("img", { src: pic(a), alt: a.title, loading: "lazy" });
          i.style.objectPosition = a.focus;
          return el("a", { href: `work.html?job=${a.id}` }, i);
        })
      );
    }
    show(null);
  }

  if ($("rows")) {
    S.types.forEach((t) => {
      const shots = [];
      for (let n = 0; n < 12; n++) of(t).forEach((a) => (a.video ? n === 0 : n < a.photos) && shots.push([a, a.video ? 0 : n === 0 ? a.coverPhoto || 1 : n + 1 === a.coverPhoto ? 1 : n + 1]));
      $("rows").append(
        el(
          "section",
          { className: "b-row" },
          el("header", {}, el("div", {}, el("h2", {}, t.label), el("p", { className: "soft" }, price(t))), el("a", { href: link(t) }, "ดูทั้งหมด")),
          el("div", { className: "b-strip" }, ...shots.slice(0, 10).map(([a, n]) => el("a", { href: `work.html?job=${a.id}` }, el("img", { src: pic(a, n), alt: a.title }))))
        )
      );
    });
  }

  if ($("list")) $("list").append(...S.types.map((t) => el("a", { href: link(t) }, el("div", {}, el("h2", {}, t.label), el("p", { className: "soft" }, price(t))), typePhoto(t))));
})();
