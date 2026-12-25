// สร้างหน้าของแต่ละงานจาก js/config.js: node tools/build.mjs (รันทุกครั้งที่เพิ่มหรือแก้งาน แล้ว commit ไฟล์ที่ได้)
//   /<ประเภท>.html, /job/<งาน>.html  = work.html ที่ใส่ชื่อ คำอธิบาย และรูปตัวอย่างของงานนั้นไว้แล้ว
//   sitemap.xml                      = รายชื่อหน้าและรูปให้ Google
// จำเป็นเพราะ LINE, Facebook และ Google อ่านชื่อกับรูปจากไฟล์ HTML ก่อนที่สคริปต์จะทำงาน
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.join(import.meta.dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const ctx = { window: {} };
vm.runInNewContext(read("js/config.js"), ctx);
vm.runInNewContext(read("js/sizes.js"), ctx);
const { SITE, SIZES } = ctx.window;

const ORIGIN = "https://snapsdash.vercel.app";
const WHO = "ศักรินทร์ คงเพ็ง (แด็ส)";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const photo = (a, n) => `assets/images/albums/${a.folder}/${String(n).padStart(2, "0")}.jpg`;
const cover = (a) => (a.video ? a.cover : photo(a, a.frames[0]));
const imagesOf = (a) => (a.video ? [a.cover] : Array.from({ length: a.photos }, (_, i) => photo(a, i + 1)));

const missing = SITE.albums.flatMap((a) => [...imagesOf(a), ...(a.video ? [a.video] : [])]).filter((f) => !fs.existsSync(path.join(root, f)));
if (missing.length) throw new Error(`ไม่พบไฟล์: ${missing.join(", ")}`);
const badType = SITE.albums.filter((a) => !SITE.types.some((t) => t.id === a.type));
if (badType.length) throw new Error(`ประเภทไม่มีจริง: ${badType.map((a) => a.id).join(", ")}`);
const badId = SITE.albums.filter((a, i) => !/^[a-z0-9-]+$/.test(a.id) || SITE.albums.findIndex((b) => b.id === a.id) !== i);
if (badId.length) throw new Error(`id ซ้ำหรือใช้ตัวอักษรอื่น: ${badId.map((a) => a.id).join(", ")}`);

const template = read("work.html");
const put = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`work.html ไม่มี: ${from}`);
  return html.replace(from, () => to);
};
function page({ url, attr, title, description, image, heading, meta, data, images }) {
  const full = `${title} | snaps_dash ช่างภาพนครศรีธรรมราช`;
  let h = template;
  h = put(h, '<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n  <base href="/" />`);
  h = h.replace(/<title>.*?<\/title>/, () => `<title>${esc(full)}</title>`);
  h = h.replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(description));
  h = h.replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(full));
  h = h.replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(description));
  h = h.replace(/(<meta property="og:image" content=")[^"]*/, (_, a) => `${a}${ORIGIN}/${image}`);
  h = put(h, '<meta name="robots" content="noindex" />', `<link rel="canonical" href="${ORIGIN}${url}" />\n  <meta property="og:url" content="${ORIGIN}${url}" />`);
  h = put(h, "</head>", `  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>\n</head>`);
  h = put(h, "<body>", `<body ${attr}>`);
  h = put(h, '<h1 id="title"></h1>', `<h1 id="title">${esc(heading)}</h1>`);
  h = put(h, '<p id="meta"></p>', `<p id="meta">${esc(meta)}</p>`);
  h = put(h, '<div id="content"></div>', `<div id="content"></div>\n    <noscript>${images.map((s, i) => `<img src="${s}" alt="${esc(`${heading} ภาพที่ ${i + 1}`)}" loading="lazy" />`).join("")}</noscript>`);
  return h;
}

const person = { "@type": "Person", "@id": `${ORIGIN}/#dash`, name: "ศักรินทร์ คงเพ็ง", alternateName: ["แด็ส", "snaps_dash"], jobTitle: "ช่างภาพ" };
const crumbs = (...items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: ORIGIN + url })) });
const pages = [{ url: "/", images: SITE.opening.map((f) => `assets/images/albums/${f}.jpg`) }];
const write = (file, html) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), html);
};

// หน้าที่ไม่มีในข้อมูลแล้วต้องหายไปด้วย
fs.rmSync(path.join(root, "job"), { recursive: true, force: true });
for (const t of SITE.types) {
  const list = SITE.albums.filter((a) => a.type === t.id);
  // ประเภทที่มีงานเดียวเปิดเข้างานนั้นเลย จึงนับเป็นหน้าเดียวกัน
  const url = list.length === 1 ? `/job/${list[0].id}` : `/${t.id}`;
  const images = list.map(cover);
  if (!list.length) throw new Error(`ประเภท ${t.label} ยังไม่มีงาน`);
  write(
    `${t.id}.html`,
    page({
      url,
      attr: `data-type="${t.id}"`,
      title: `ผลงาน${t.label}`,
      heading: t.label,
      description: `ผลงาน${t.label}ของ${WHO} ช่างภาพนครศรีธรรมราช ${list.length} ${t.id === "video" ? "คลิป" : "อัลบั้ม"} ราคาเริ่มต้น ${t.from.toLocaleString("en-US")} บาท เช็กวันว่างได้ในเว็บ`,
      image: `assets/images/albums/${t.frames[0]}.jpg`.replace("albums/../", ""),
      meta: `${list.length} ${t.id === "video" ? "คลิป" : "อัลบั้ม"}`,
      images,
      data: { "@context": "https://schema.org", "@graph": [person, { "@type": "CollectionPage", name: `ผลงาน${t.label}`, url: ORIGIN + url, inLanguage: "th", about: t.label, creator: { "@id": person["@id"] } }, crumbs(["snaps_dash", "/"], [t.label, url])] },
    }),
  );
  if (list.length > 1) pages.push({ url, images });
  for (const a of list) {
    const u = `/job/${a.id}`;
    const imgs = imagesOf(a);
    const what = a.video ? `วิดีโอ “${a.title}” โดยทีม ง่าย ง่าย` : `${a.title} ${a.photos} ภาพ ถ่ายโดย${WHO}`;
    const work = a.video
      ? { "@type": "VideoObject", name: a.title, description: what, thumbnailUrl: `${ORIGIN}/${a.cover}`, contentUrl: `${ORIGIN}/${a.video}`, uploadDate: SITE.published }
      : {
          "@type": "ImageGallery",
          name: a.title,
          url: ORIGIN + u,
          inLanguage: "th",
          creator: { "@id": person["@id"] },
          image: imgs.map((s, i) => {
            const [width, height] = SIZES[a.folder]?.[i] ?? [];
            return { "@type": "ImageObject", contentUrl: `${ORIGIN}/${s}`, width, height, creator: { "@id": person["@id"] }, creditText: "snaps_dash", copyrightNotice: "ศักรินทร์ คงเพ็ง" };
          }),
        };
    write(
      `job/${a.id}.html`,
      page({
        url: u,
        attr: `data-job="${a.id}"`,
        title: a.title,
        heading: a.title,
        description: `${what} ช่างภาพนครศรีธรรมราช ดูราคาและเช็กวันว่างได้ในเว็บ`,
        image: cover(a),
        meta: a.video ? "กดเล่นเพื่อดูวิดีโอ" : `${a.photos} ภาพ กดที่รูปเพื่อดูเต็มจอ`,
        images: imgs,
        data: { "@context": "https://schema.org", "@graph": [person, work, crumbs(...[["snaps_dash", "/"], list.length > 1 && [t.label, url], [a.title, u]].filter(Boolean))] },
      }),
    );
    pages.push({ url: u, images: imgs });
  }
}

write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${pages
    .map((p) => `  <url><loc>${ORIGIN}${p.url}</loc>${p.images.map((s) => `<image:image><image:loc>${ORIGIN}/${s.replace("albums/../", "")}</image:loc></image:image>`).join("")}</url>`)
    .join("\n")}\n</urlset>\n`,
);
console.log(`${pages.length} หน้า, ${pages.reduce((n, p) => n + p.images.length, 0)} รูปใน sitemap`);
