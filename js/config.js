/**
 * ============================================================================
 * DASH — ศูนย์รวมข้อมูลเว็บไซต์ (แก้ไขไฟล์นี้ไฟล์เดียว อัปเดตทั้งเว็บ)
 * ============================================================================
 * แบรนด์ที่รวมอยู่ในเว็บนี้:
 * - ภาพถ่ายหลัก: snaps_dash (https://www.instagram.com/snaps_dash/)
 * - ภาพคู่ & Love Story: thatlove_frame (https://www.instagram.com/thatlove_frame/)
 * - วิดีโอ & โปรดักชัน: ง่าย ง่าย / ngai_stu (https://www.instagram.com/ngai_stu/)
 * - ระบบจองคิวออนไลน์: https://snaps-dash.vercel.app/calendar
 */

function albumRange(folder, count) {
  return Array.from(
    { length: count },
    (_, i) => `assets/images/albums/${folder}/${String(i + 1).padStart(2, "0")}.jpg`
  );
}

window.PORTFOLIO_CONFIG = {
  // 1. ข้อมูลแบรนด์และโปรไฟล์หลัก
  brand: {
    logoText: "Sakkarin",
    logoSubtext: "Dash",
    ownerName: "SakkarinDash",
    location: "ม.วลัยลักษณ์ / นครศรีธรรมราช • รับงานทั่วไทย",
    availabilityText: "เปิดรับคิวงาน 2026",
    eyebrow: "SAKKARINDASH • SNAPS_DASH • THATLOVE_FRAME • ง่าย ง่าย",
    heroTitleLine1: "ให้เราได้บันทึกความทรงจำ",
    heroTitleLine2: "ในโอกาสสำคัญของคุณ",
    heroSubtitle:
      "สวัสดีครับผมชื่อ แด็ส ถ่ายภาพ วิดีโอ ตัดต่อ ออกแบบ และพัฒนาระบบ ครบจบที่นี่เลย",
    heroImage: "assets/images/real/snaps-train-window.png",
    // ภาพหน้าปกสไลด์อัตโนมัติ (เปิดด้วยรูปคู่บนรถไฟ + วนครบทุกแนวงาน)
    heroSlideIntervalMs: 4500,
    heroSlides: [
      {
        src: "assets/images/real/snaps-train-window.png",
        position: "center 24%",
        caption: "รูปคู่ • snaps_dash"
      },
      {
        src: "assets/images/real/snaps-grad-steps.png",
        position: "center 26%",
        caption: "รับปริญญา • snaps_dash"
      },
      {
        src: "assets/images/real/family-vet-3.png",
        position: "center 20%",
        caption: "ครอบครัว • snaps_dash"
      },
      {
        src: "assets/images/real/snaps-bcn-songkhla.png",
        position: "center 18%",
        caption: "รับหมวก • snaps_dash"
      },
      {
        src: "assets/images/real/snaps-grad-candid.png",
        position: "center 20%",
        caption: "snaps_dash"
      },
      {
        src: "assets/images/real/snaps-corridor-portrait.png",
        position: "center 18%",
        caption: "รับกาวน์ • snaps_dash"
      },
      {
        src: "assets/images/real/snaps-solo-bokeh.png",
        position: "center 18%",
        caption: "Portfolio • snaps_dash"
      },
      {
        src: "assets/images/real/thatlove-backlit.png",
        position: "center 20%",
        caption: "รูปคู่ • thatlove_frame"
      }
    ],
    aboutTitle: "มุมมองของคนถือกล้อง ผสานวิธีคิดของคนสร้างระบบ",
    aboutParagraphs: [
      "สวัสดีครับผมชื่อ แด็ส — ถ่ายภาพภายใต้แบรนด์ snaps_dash & thatlove_frame, งานวิดีโอและตัดต่อ ง่าย ง่าย (@ngai_stu) รวมถึงรับออกแบบและพัฒนาระบบ/เว็บไซต์สำหรับช่างภาพและธุรกิจ ครบจบที่นี่เลย",
      "เราเน้นถ่ายภาพโมเม้นต์จริง Candid ทุกโมเม้นต์ เหตุการณ์สำคัญของวันสำคัญของคุณจะถูกบันทึกไว้ทั้งหมด เต็มที่กับทุกงาน เราคิดเสมอว่าลูกค้ากลับมามองรูปไม่ว่ากี่ปีก็จะยิ้มและมีความสุขกับรูปที่เราบันทึกไว้ทุกโมเม้นต์"
    ],
    stats: [
      { value: "91K+", label: "ยอดไลก์ไวรัลสูงสุด", detail: "Reel อัมราภิไพร์ • ง่าย ง่าย (@ngai_stu)" },
      { value: "130+", label: "ภาพและคลิปเต็มอัลบั้ม", detail: "รับปริญญา • รับหมวก • รูปคู่ • ครอบครัว" },
      { value: "LIVE", label: "ระบบจองคิวออนไลน์", detail: "เช็กคิวว่างได้ทันที 24 ชม." }
    ]
  },

  // 2. ลิงก์ระบบจองคิวจริงของ Dash (อัปเดตทุกปุ่มจองคิวทั้งเว็บอัตโนมัติ)
  booking: {
    url: "https://snaps-dash.vercel.app/calendar",
    buttonLabel: "จองคิวงาน / เช็กคิวว่าง",
    shortLabel: "จองคิวงาน",
    bannerEyebrow: "BOOKING & AVAILABILITY",
    bannerTitle: "พร้อมล็อกวันถ่าย หรือเริ่มโปรเจกต์ใหม่แล้วหรือยัง?",
    bannerDescription:
      "เช็กคิวว่างแบบเรียลไทม์ผ่านปฏิทินจองคิว snaps_dash ได้ทันที หรือทัก Line / DM สอบถามรายละเอียดราคาก่อนตัดสินใจได้เลย"
  },

  // 3. ช่องทางการติดต่อทั้งหมด (ครบ 6 ช่องทางจริง 100%)
  contacts: [
    {
      id: "line",
      icon: "line",
      name: "Line ติดต่องาน",
      handle: "line.me/ti/p/eNgwpdgii_",
      badge: "ตอบไวสุด",
      description: "ช่องทางส่งบรีฟ สอบถามเรทราคา หรือคุยรายละเอียดงานด่วนได้ทันที",
      url: "https://line.me/ti/p/eNgwpdgii_",
      copyValue: "https://line.me/ti/p/eNgwpdgii_",
      actionText: "แอดไลน์ทักแชท",
      accent: "#06C755"
    },
    {
      id: "phone",
      icon: "phone",
      name: "โทรศัพท์ติดต่องาน",
      handle: "091-821-1054",
      badge: "ติดต่องานด่วน",
      description: "โทรสอบถามคิวงานด่วน นัดวันถ่าย หรือคุยรายละเอียดโปรเจกต์ได้ทันที",
      url: "tel:0918211054",
      copyValue: "0918211054",
      actionText: "โทรออกทันที",
      accent: "#D4AF6A"
    },
    {
      id: "snaps_dash",
      icon: "instagram",
      name: "Instagram — snaps_dash",
      handle: "@snaps_dash",
      badge: "แบรนด์ภาพถ่ายหลัก",
      description: "ทักมาสอบถามรายละเอียดราคาก่อนตัดสินใจได้เลย ดูพอร์ตภาพถ่ายล่าสุด",
      url: "https://www.instagram.com/snaps_dash/",
      copyValue: "@snaps_dash",
      actionText: "เปิด IG snaps_dash",
      accent: "#E1306C"
    },
    {
      id: "thatlove_frame",
      icon: "instagram",
      name: "Instagram — thatlove_frame",
      handle: "@thatlove_frame",
      badge: "งานคู่ & Love Story",
      description: "รวมผลงานถ่ายภาพคู่ โมเมนต์อบอุ่น และแสงเย็นสไตล์ Storytelling",
      url: "https://www.instagram.com/thatlove_frame/",
      copyValue: "@thatlove_frame",
      actionText: "เปิด IG thatlove_frame",
      accent: "#F472B6"
    },
    {
      id: "ngai_stu",
      icon: "instagram",
      name: "Instagram — ง่าย ง่าย",
      handle: "@ngai_stu",
      badge: "วิดีโอ & โปรดักชัน",
      description: "ชมผลงานวิดีโอ อีเวนต์ และการแสดงสดจากทีม ง่าย ง่าย โปรดักชั่น",
      url: "https://www.instagram.com/ngai_stu/",
      copyValue: "@ngai_stu",
      actionText: "เปิด IG ง่าย ง่าย",
      accent: "#38BDF8"
    },
    {
      id: "facebook",
      icon: "facebook",
      name: "Facebook",
      handle: "Facebook Profile / Page",
      badge: "ติดต่อ & อัปเดตงาน",
      description: "ชมอัลบั้มภาพ อัปเดตผลงานล่าสุด และทักแชทติดต่องานผ่าน Messenger",
      url: "https://www.facebook.com/share/18qZ3PvUCH/?mibextid=wwXIfr",
      copyValue: "https://www.facebook.com/share/18qZ3PvUCH/?mibextid=wwXIfr",
      actionText: "เปิด Facebook",
      accent: "#1877F2"
    }
  ],

  // 4. ประเภทงาน (การ์ดหน้าแรก + หน้า work.html?type=<id>) — เรียงตามลำดับที่แสดง
  // เพิ่มงานใหม่: เพิ่มรายการใน projects ด้านล่าง แล้วใส่ type ให้ตรงกับ id ตรงนี้
  // ประเภทที่ยังไม่มีงานจะถูกซ่อนอัตโนมัติ และขึ้นเองเมื่อเพิ่มงาน
  // pricingId = แพ็กเกจในหมวด pricing.packages ที่ใช้แสดงราคาในหน้านั้น
  workTypes: [
    { id: "graduation", label: "รับปริญญา", en: "GRADUATION", pricingId: "pkg-graduation", cover: "assets/images/albums/grad-motion/03.jpg", position: "center 30%", intro: "ภาพรับปริญญา ครบทุกภาพในอัลบั้ม" },
    { id: "grad-extra", label: "นอกรอบรับปริญญา", en: "GRADUATION PORTRAIT", pricingId: "pkg-graduation", cover: "assets/images/albums/grad-steps/06.jpg", position: "center 30%", intro: "ถ่ายนอกรอบก่อนหรือหลังวันจริง เลือกสถานที่ได้" },
    { id: "cap", label: "รับหมวกพยาบาล", en: "NURSING CAP", pricingId: "pkg-cap", cover: "assets/images/albums/cap-bcn/03.jpg", position: "center 18%", intro: "วันรับหมวกพยาบาล ทั้งภาพเดี่ยว ภาพกับครอบครัว และโมเมนต์กับเพื่อน" },
    { id: "gown", label: "รับกาวน์", en: "WHITE GOWN", pricingId: "pkg-gown", cover: "assets/images/albums/gown/02.jpg", position: "center 20%", intro: "ภาพรับกาวน์ ทั้งเดี่ยว กลุ่มเพื่อน และครอบครัว" },
    { id: "couple", label: "รูปคู่", en: "COUPLE", pricingId: "pkg-portfolio", cover: "assets/images/albums/train/01.jpg", position: "center 30%", intro: "ภาพคู่จาก snaps_dash และ thatlove_frame แต่ละคู่ แต่ละโทน" },
    { id: "profile", label: "Profile", en: "PROFILE", pricingId: "pkg-portfolio", cover: "assets/images/albums/uniform-freshy/01.jpg", position: "center 18%", intro: "ภาพเดี่ยวชุดนักศึกษา" },
    { id: "portfolio", label: "Portfolio", en: "PORTRAIT", pricingId: "pkg-portfolio", cover: "assets/images/albums/portfolio/01.jpg", position: "center 18%", intro: "ภาพเดี่ยว สำหรับทำพอร์ตหรือเก็บไว้เป็นความทรงจำ" },
    { id: "family", label: "ครอบครัว", en: "FAMILY", pricingId: "pkg-portfolio", cover: "assets/images/albums/family-hug/01.jpg", position: "center 20%", intro: "ภาพครอบครัวในวันสำคัญ" },
    { id: "video", label: "วิดีโอ (ง่าย ง่าย)", en: "VIDEO", pricingId: "pkg-video", cover: "assets/images/real/ngai-amarapiprai.png", position: "center top", intro: "งานวิดีโอจากทีม ง่าย ง่าย (@ngai_stu)" },
    { id: "web", label: "เว็บ & ระบบ", en: "WEB & SYSTEMS", pricingId: "pkg-web", cover: "assets/images/web-system.svg", position: "center", intro: "เว็บไซต์และระบบที่ใช้งานจริง" }
  ],

  // 5. รายการผลงานทั้งหมด (1 รายการ = 1 งาน) — title คือชื่องานที่แสดงบนเว็บ แก้ได้เลย
  projects: [
    // --- รูปคู่ ---
    {
      id: "thatlove-uniform",
      category: "photo",
      type: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่ ชุดนักศึกษา",
      subtitle: "thatlove_frame",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 25%",
      cover: "assets/images/albums/couple-uniform/01.jpg",
      gallery: albumRange("couple-uniform", 7),
      externalUrl: "https://www.instagram.com/snaps_dash/p/Dg7hplckVCz/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },
    {
      id: "snaps-train-story",
      category: "photo",
      type: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่ นครศรีธรรมราช",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 25%",
      cover: "assets/images/albums/train/01.jpg",
      gallery: albumRange("train", 11),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DbnM7d8kf_o/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },
    {
      id: "thatlove-story-wu",
      category: "photo",
      type: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่ ม.วลัยลักษณ์",
      subtitle: "thatlove_frame",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 20%",
      cover: "assets/images/albums/backlit/01.jpg",
      gallery: albumRange("backlit", 20),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DelaZ6nkepM/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },
    {
      id: "thatlove-midnight-paifang",
      category: "photo",
      type: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่ กลางคืน",
      subtitle: "thatlove_frame",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center center",
      cover: "assets/images/albums/paifang/01.jpg",
      gallery: albumRange("paifang", 13),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DdyQvNkGTCP/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },
    {
      id: "snaps-colonial-meadow",
      category: "photo",
      type: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่ ชุดนักเรียน",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 22%",
      cover: "assets/images/albums/colonial/01.jpg",
      gallery: albumRange("colonial", 10),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DZDCNtdGfw3/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },

    // --- รับปริญญา ---
    {
      id: "snaps-grad-steps",
      category: "photo",
      type: "grad-extra",
      categoryLabel: "นอกรอบรับปริญญา",
      title: "นอกรอบรับปริญญา มจร.",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 28%",
      cover: "assets/images/albums/grad-steps/01.jpg",
      gallery: albumRange("grad-steps", 17),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DgFDU0TkUAU/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวนอกรอบรับปริญญา"
    },
    {
      id: "snaps-grad-motion",
      category: "photo",
      type: "grad-extra",
      categoryLabel: "นอกรอบรับปริญญา",
      title: "นอกรอบรับปริญญา ม.วลัยลักษณ์",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 22%",
      cover: "assets/images/albums/grad-motion/01.jpg",
      gallery: albumRange("grad-motion", 15),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DfrJF-emXb3/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวนอกรอบรับปริญญา"
    },

    // --- รับหมวก ---
    {
      id: "snaps-bcn-songkhla",
      category: "photo",
      type: "cap",
      categoryLabel: "รับหมวก",
      title: "รับหมวกพยาบาล BCN สงขลา",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/albums/cap-bcn/01.jpg",
      gallery: albumRange("cap-bcn", 15),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DcqG8SsESj_/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรับหมวก"
    },

    // --- นอกรอบรับกาวน์ ---
    {
      id: "snaps-portrait-wu",
      category: "photo",
      type: "gown",
      categoryLabel: "รับกาวน์",
      title: "รับกาวน์ เดี่ยว 1",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/albums/portrait-wu/01.jpg",
      gallery: albumRange("portrait-wu", 20),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DhNCYCYkdlC/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวรับกาวน์"
    },
    {
      id: "snaps-friends-lake",
      category: "photo",
      type: "gown",
      categoryLabel: "รับกาวน์",
      title: "รับกาวน์ กลุ่มเพื่อน",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 60%",
      cover: "assets/images/albums/friends-lake/01.jpg",
      gallery: albumRange("friends-lake", 13),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DhMd_e7ESr4/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวรับกาวน์"
    },
    {
      id: "snaps-gown-day",
      category: "photo",
      type: "gown",
      categoryLabel: "รับกาวน์",
      title: "รับกาวน์ วันแสดงความยินดี",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/albums/candid-day/01.jpg",
      gallery: albumRange("candid-day", 5),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวรับกาวน์"
    },
    {
      id: "snaps-family-home",
      category: "photo",
      type: "gown",
      categoryLabel: "รับกาวน์",
      title: "รับกาวน์ กับครอบครัว",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 20%",
      cover: "assets/images/albums/family-home/01.jpg",
      gallery: albumRange("family-home", 4),
      externalUrl: "https://www.instagram.com/snaps_dash/p/Dfy1hPmCcl7/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวรับกาวน์"
    },
    {
      id: "snaps-corridor-portrait",
      category: "photo",
      type: "gown",
      categoryLabel: "รับกาวน์",
      title: "รับกาวน์ เดี่ยว 2",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/albums/gown/01.jpg",
      gallery: albumRange("gown", 15),
      externalUrl: "https://www.instagram.com/snaps_dash/p/Df0-cq6Gd5A/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวรับกาวน์"
    },

    // --- Portfolio ---
    {
      id: "snaps-freshy",
      category: "photo",
      type: "profile",
      categoryLabel: "Profile",
      title: "Profile ชุดนักศึกษา 1",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/albums/uniform-freshy/01.jpg",
      gallery: albumRange("uniform-freshy", 12),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DhNW2CfFr1J/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่าย Profile"
    },
    {
      id: "snaps-uniform-grass",
      category: "photo",
      type: "profile",
      categoryLabel: "Profile",
      title: "Profile ชุดนักศึกษา 2",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/albums/uniform-grass/01.jpg",
      gallery: albumRange("uniform-grass", 6),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DhMuMs0ER-B/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่าย Profile"
    },
    {
      id: "snaps-solo-bokeh",
      category: "photo",
      type: "portfolio",
      categoryLabel: "Portfolio",
      title: "Portfolio",
      subtitle: "snaps_dash",
      year: "2025",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/albums/portfolio/01.jpg",
      gallery: albumRange("portfolio", 7),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DOVSGjAEQ_O/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่าย Portfolio"
    },

    // --- ครอบครัว ---
    {
      id: "snaps-family-hug",
      category: "photo",
      type: "family",
      categoryLabel: "ครอบครัว",
      title: "ครอบครัว",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 20%",
      cover: "assets/images/albums/family-hug/01.jpg",
      gallery: albumRange("family-hug", 2),
      externalUrl: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายครอบครัว"
    },

    // --- วิดีโอ ง่าย ง่าย (@ngai_stu) ครบทั้ง 4 Reels (Autoplay) ---
    {
      id: "ngai-amarapiprai",
      category: "video",
      type: "video",
      categoryLabel: "ง่าย ง่าย",
      title: "อัมราภิไพร์",
      subtitle: "ง่าย ง่าย (@ngai_stu)",
      year: "2026",
      client: "ง่าย ง่าย",
      role: "ง่าย ง่าย",
      gearOrStack: "9:16 Video • 91K Likes",
      layoutSpan: "col-3",
      aspect: "aspect-reel",
      objectPosition: "center top",
      cover: "assets/images/real/ngai-amarapiprai.png",
      videoSrc: "assets/videos/ngai-amarapiprai.mp4",
      gallery: [
        "assets/images/real/ngai-amarapiprai.png"
      ],
      externalUrl: "https://www.instagram.com/ngai_stu/reel/DgLzC2uuX22/",
      externalLabel: "ดูบน IG Reel",
      story: "ผลงานวิดีโอโดย ง่าย ง่าย (@ngai_stu)",
      highlights: [],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายวิดีโอ"
    },
    {
      id: "ngai-kritsana",
      category: "video",
      type: "video",
      categoryLabel: "ง่าย ง่าย",
      title: "กฤษณสมุทรบดินทร์",
      subtitle: "ง่าย ง่าย (@ngai_stu)",
      year: "2026",
      client: "ง่าย ง่าย",
      role: "ง่าย ง่าย",
      gearOrStack: "9:16 Video",
      layoutSpan: "col-3",
      aspect: "aspect-reel",
      objectPosition: "center 18%",
      cover: "assets/images/real/ngai-kritsana.png",
      videoSrc: "assets/videos/ngai-kritsana.mp4",
      gallery: [
        "assets/images/real/ngai-kritsana.png"
      ],
      externalUrl: "https://www.instagram.com/ngai_stu/reel/DgOliUGOH-y/",
      externalLabel: "ดูบน IG Reel",
      story: "ผลงานวิดีโอโดย ง่าย ง่าย (@ngai_stu)",
      highlights: [],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายวิดีโอ"
    },
    {
      id: "ngai-sinrak",
      category: "video",
      type: "video",
      categoryLabel: "ง่าย ง่าย",
      title: "ง่าย ง่าย",
      subtitle: "ง่าย ง่าย (@ngai_stu)",
      year: "2026",
      client: "ง่าย ง่าย",
      role: "ง่าย ง่าย",
      gearOrStack: "9:16 Video",
      layoutSpan: "col-3",
      aspect: "aspect-reel",
      objectPosition: "center 36%",
      cover: "assets/images/real/ngai-sinrak.png",
      videoSrc: "assets/videos/ngai-sinrak.mp4",
      gallery: [
        "assets/images/real/ngai-sinrak.png"
      ],
      externalUrl: "https://www.instagram.com/ngai_stu/reel/DgSBJz_P0Mv/",
      externalLabel: "ดูบน IG Reel",
      story: "ผลงานวิดีโอโดย ง่าย ง่าย (@ngai_stu)",
      highlights: [],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายวิดีโอ"
    },
    {
      id: "ngai-suriyan",
      category: "video",
      type: "video",
      categoryLabel: "ง่าย ง่าย",
      title: "สุริยันพรมแสงอัคนี",
      subtitle: "ง่าย ง่าย (@ngai_stu)",
      year: "2026",
      client: "ง่าย ง่าย",
      role: "ง่าย ง่าย",
      gearOrStack: "9:16 Video",
      layoutSpan: "col-3",
      aspect: "aspect-reel",
      objectPosition: "center 30%",
      cover: "assets/images/real/ngai-suriyan.png",
      videoSrc: "assets/videos/ngai-suriyan.mp4",
      gallery: [
        "assets/images/real/ngai-suriyan.png"
      ],
      externalUrl: "https://www.instagram.com/ngai_stu/reel/DgKUoi_t5lD/",
      externalLabel: "ดูบน IG Reel",
      story: "ผลงานวิดีโอโดย ง่าย ง่าย (@ngai_stu)",
      highlights: [],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายวิดีโอ"
    },

    // --- เว็บ & ระบบ ---
    {
      id: "snaps-dash-booking-system",
      category: "web",
      type: "web",
      categoryLabel: "เว็บ & ระบบ",
      title: "ระบบจองคิว snaps_dash",
      subtitle: "snaps-dash.vercel.app/calendar",
      year: "2026",
      client: "snaps_dash",
      role: "Web Builder",
      gearOrStack: "Web App • Vercel",
      layoutSpan: "col-12",
      aspect: "aspect-landscape",
      cover: "assets/images/web-system.svg",
      gallery: [
        "assets/images/web-system.svg"
      ],
      liveUrl: "https://snaps-dash.vercel.app/calendar",
      liveLabel: "เปิดดูเว็บจริง",
      story: "ระบบปฏิทินเช็กคิวและจองคิวถ่ายภาพออนไลน์",
      highlights: [],
      ctaType: "contact",
      ctaLabel: "สนใจทำเว็บ / ระบบ"
    }
  ],

  // 6. บริการหลัก 2 เสา (ชัดเจน ไม่สับสน)
  services: [
    {
      number: "01",
      tag: "SNAPS_DASH • THATLOVE • ง่าย ง่าย",
      title: "ภาพนิ่ง & วิดีโอโปรดักชัน",
      description:
        "งานภาพคู่ รับปริญญา พอร์ตเทรต งานแต่ง อีเวนต์ และวิดีโอ Reels/Highlight คุมโทนเนี๊ยบพร้อมทีมโปรดักชันรองรับงานสเกลใหญ่",
      items: [
        "snaps_dash & thatlove_frame: รับปริญญา, รับหมวก, รูปคู่, ครอบครัว",
        "ง่าย ง่าย (@ngai_stu): วิดีโอการแสดงสด, อีเวนต์, Reels ไวรัล & ไฮไลต์",
        "เช็กคิวว่างและล็อกวันถ่ายผ่านระบบปฏิทินออนไลน์ได้ทันที"
      ],
      ctaLabel: "เช็กคิวว่าง / จองคิวถ่าย",
      ctaTarget: "booking"
    },
    {
      number: "02",
      tag: "WEB & DIGITAL SYSTEMS",
      title: "เว็บไซต์ & ระบบออนไลน์",
      description:
        "พัฒนาเว็บไซต์ที่ช่วยปิดการขายได้จริง รวมถึงระบบจองคิวและเครื่องมือสำหรับช่างภาพและธุรกิจบริการ",
      items: [
        "Website: เว็บพอร์ตโฟลิโอ เว็บธุรกิจ และ Landing Page ปิดการขาย",
        "Custom System: ระบบปฏิทินจองคิวและเว็บแอปแก้ปัญหาหน้างานจริง",
        "โหลดไว ใช้งานลื่นทั้งบนมือถือและคอมพิวเตอร์ ต้นทุนดูแลต่ำ"
      ],
      ctaLabel: "คุยโปรเจกต์เว็บ / ระบบ",
      ctaTarget: "contact"
    }
  ],

  // 7. หน้าเรทราคา & เครื่องคำนวณราคา (pricing.html)
  pricing: {
    eyebrow: "RATE CARD & CALCULATOR",
    title: "คำนวณราคา & แพ็กเกจ",
    subtitle:
      "ลองกดเลือกประเภทงาน ระยะเวลา และสถานที่ด้านล่างเพื่อดูราคาประเมินเบื้องต้นได้ทันที — ราคาอาจปรับเปลี่ยนตามรายละเอียดงาน ทักมาพูดคุยกันก่อนได้เลยครับ",
    calculator: {
      defaultJobId: "cap",
      jobs: [
        {
          id: "cap",
          label: "รับหมวกพยาบาล",
          allowSplit: false,
          durations: [
            { id: "4h", label: "ครึ่งวัน (4 ชม.)", price: 4500, display: "฿4,500" },
            { id: "6h", label: "ครึ่งวัน (4–6 ชม.)", price: 4500, maxPrice: 6000, display: "฿4,500 – ฿6,000" }
          ]
        },
        {
          id: "grad-day",
          label: "รับปริญญา (วันจริง)",
          allowSplit: false,
          durations: [
            { id: "3h", label: "3 ชม.", price: 4500, display: "฿4,500" },
            { id: "4h", label: "ครึ่งวัน (4 ชม.)", price: 5000, display: "เริ่มต้น ฿5,000" },
            { id: "8h", label: "เต็มวัน (8 ชม.)", price: 6500, display: "เริ่มต้น ฿6,500" }
          ]
        },
        {
          id: "grad-extra",
          label: "รับปริญญา (นอกรอบ)",
          allowSplit: true,
          durations: [
            { id: "1h", label: "1 ชม.", price: 1500, display: "฿1,500" },
            { id: "2h", label: "2 ชม.", price: 3000, display: "฿3,000" },
            { id: "3h", label: "3 ชม.", price: 4000, display: "฿4,000" },
            { id: "4h", label: "ครึ่งวัน (4 ชม.)", price: 4500, display: "฿4,500" }
          ]
        },
        {
          id: "gown",
          label: "รับกาวน์ / รับเสื้อ",
          allowSplit: true,
          durations: [
            { id: "1h", label: "นอกรอบ 1 ชม.", price: 1500, display: "฿1,500" },
            { id: "2h", label: "นอกรอบ 2 ชม.", price: 3000, display: "฿3,000" },
            { id: "4h", label: "ครึ่งวัน (4 ชม.)", price: 4500, display: "฿4,500" }
          ]
        },
        {
          id: "portfolio",
          label: "Portfolio",
          allowSplit: true,
          durations: [
            { id: "1h", label: "1 ชม. (เริ่มต้น)", price: 1500, display: "฿1,500" },
            { id: "2h", label: "2 ชม.", price: 2800, display: "฿2,800" },
            { id: "4h", label: "ครึ่งวัน (4 ชม.)", price: 4500, display: "฿4,500" }
          ]
        },
        {
          id: "couple-family",
          label: "รูปคู่ / ครอบครัว",
          allowSplit: true,
          durations: [
            { id: "1h", label: "1 ชม.", price: 1500, display: "฿1,500" },
            { id: "2h", label: "2 ชม.", price: 2800, display: "฿2,800" },
            { id: "4h", label: "ครึ่งวัน (4 ชม.)", price: 4500, display: "฿4,500" }
          ]
        },
        {
          id: "video",
          label: "วิดีโอ (ง่าย ง่าย)",
          allowSplit: false,
          durations: [
            { id: "reel", label: "Reel / คลิปสั้น", price: 1500, display: "เริ่มต้น ฿1,500" },
            { id: "event", label: "อีเวนต์ / ไฮไลต์พร้อมทีม", price: 4500, display: "เริ่มต้น ฿4,500" }
          ]
        }
      ],
      locations: [
        { id: "wu", label: "ม.วลัยลักษณ์ / ท่าศาลา", note: "อาจมีค่าเดินทางเพิ่มเติม ลองทักหาช่างภาพก่อนได้ครับ" },
        { id: "nakhon", label: "อ.เมือง นครศรีธรรมราช", note: "อาจมีค่าเดินทางเพิ่มเติม ลองทักหาช่างภาพก่อนได้ครับ" },
        { id: "other", label: "ต่างจังหวัด (สงขลา / ภูเก็ต / ทั่วไทย)", note: "อาจมีค่าเดินทางเพิ่มเติมตามระยะทาง ลองทักหาช่างภาพก่อนได้ครับ" }
      ]
    },
    categories: [
      { id: "all", label: "ทั้งหมด" },
      { id: "grad", label: "รับปริญญา / รับหมวก / รับกาวน์" },
      { id: "lifestyle", label: "Portfolio / รูปคู่ / ครอบครัว" },
      { id: "video", label: "วิดีโอ (ง่าย ง่าย)" },
      { id: "web", label: "เว็บ & ระบบ" }
    ],
    packages: [
      {
        id: "pkg-cap",
        category: "grad",
        badge: "ยอดนิยม",
        featured: true,
        name: "รับหมวกพยาบาล",
        locationTag: "อาจมีค่าเดินทางเพิ่มเติม",
        priceMain: "฿4,500 – ฿6,000",
        priceUnit: "ครึ่งวันเท่านั้น",
        tiers: [
          { label: "ครึ่งวัน (4 ชม.)", price: "฿4,500" },
          { label: "ครึ่งวัน (4–6 ชม.)", price: "฿4,500 – ฿6,000" }
        ],
        includes: [
          "ถ่ายตลอดเวลา เก็บ Candid ทุกโมเมนต์กับเพื่อนและครอบครัว",
          "ช่างภาพใจเย็น เฟรนด์ลี่ ช่วยไกด์ท่าโพสให้ดูเป็นธรรมชาติ",
          "แต่งสีคุมโทนสว่างละมุนครบทุกใบ + ส่งไฟล์ความละเอียดสูง",
          "อาจมีค่าเดินทางเพิ่มเติม ลองทักหาช่างภาพก่อนได้ครับ"
        ]
      },
      {
        id: "pkg-graduation",
        category: "grad",
        badge: "วันจริง & นอกรอบ",
        featured: true,
        name: "รับปริญญา",
        locationTag: "ราคาต่างกันตามสถานที่",
        priceMain: "เริ่มต้น ฿1,500",
        priceUnit: "นอกรอบ 1 ชม. / วันจริง 3 ชม.",
        tiers: [
          { label: "นอกรอบ (เริ่มต้น 1 ชม.)", price: "฿1,500" },
          { label: "วันจริง (3 ชม.)", price: "฿4,500" }
        ],
        includes: [
          "เน้นถ่ายโมเมนต์จริง Candid เก็บทุกช็อตที่ลูกค้าอาจไม่ทันสังเกต",
          "แต่งสีคุมโทนทุกภาพ + รีทัชเนียนเป็นธรรมชาติ",
          "ส่งภาพไฮไลต์ด่วนหลังจบงานพร้อมลิงก์ดาวน์โหลด"
        ]
      },
      {
        id: "pkg-gown",
        category: "grad",
        badge: "รับกาวน์ / รับเสื้อ",
        featured: false,
        name: "รับกาวน์ / รับเสื้อ / นอกรอบ",
        locationTag: "ราคาต่างกันตามสถานที่",
        priceMain: "เริ่มต้น ฿1,500",
        priceUnit: "นอกรอบ 1 ชม. / ครึ่งวัน",
        tiers: [
          { label: "นอกรอบ (1 ชม.)", price: "฿1,500" },
          { label: "รับกาวน์ / รับเสื้อ (ครึ่งวัน)", price: "฿4,500" }
        ],
        includes: [
          "ถ่ายเดี่ยว ถ่ายกลุ่มเพื่อน และภาพครอบครัวครบในวันเดียว",
          "ช่วยวางมุมแสงและจัดองค์ประกอบให้ภาพดูสะอาดตาและแพง",
          "ส่งไฟล์ครบทุกช็อตไม่จำกัดจำนวน"
        ]
      },
      {
        id: "pkg-portfolio",
        category: "lifestyle",
        badge: "หารกับเพื่อนได้!",
        featured: false,
        name: "Portfolio / รูปคู่ / ครอบครัว",
        locationTag: "หารกันตกคนละ ~400+-",
        priceMain: "เริ่มต้น ฿1,500",
        priceUnit: "1 ชม. / หารกับเพื่อนได้",
        tiers: [
          { label: "เริ่มต้น 1 ชม. (เหมาคิว)", price: "฿1,500" },
          { label: "หารกับเพื่อน (3–4 คน)", price: "ตกคนละ ~฿400+-" }
        ],
        includes: [
          "เหมาะทั้งถ่าย Portfolio ยื่นมหาลัย, รูปคู่ และครอบครัว",
          "ถ่ายไม่จำกัดช็อต ช่วยไกด์ท่าแบบเป็นกันเองไม่เกร็งกล้อง",
          "แต่งสีคุมโทนครบทุกใบพร้อมส่งไว"
        ]
      },
      {
        id: "pkg-video",
        category: "video",
        badge: "ง่าย ง่าย (@ngai_stu)",
        featured: false,
        name: "วิดีโอ / Reels / อีเวนต์",
        locationTag: "ตามสเกลงานและสถานที่",
        priceMain: "เริ่มต้น ฿1,500",
        priceUnit: "ต่อคลิป / ต่อคิวงาน",
        tiers: [
          { label: "Reel / คลิปสั้นแนวตั้ง", price: "เริ่มต้น ฿1,500" },
          { label: "อีเวนต์ / ไฮไลต์พร้อมทีม", price: "เริ่มต้น ฿4,500" }
        ],
        includes: [
          "ถ่ายทำ 4K พร้อมตัดต่อและเกรดสีโทนภาพยนตร์",
          "รองรับทั้งแนวตั้ง Reels/TikTok และแนวนอน",
          "มีทีมโปรดักชันรองรับงานแสดงสดและอีเวนต์สเกลใหญ่"
        ]
      },
      {
        id: "pkg-web",
        category: "web",
        badge: "Custom Build",
        featured: false,
        name: "รับทำเว็บไซต์ & ระบบจองคิว",
        locationTag: "ทำงานออนไลน์ทั่วไทย",
        priceMain: "สอบถามราคา",
        priceUnit: "ประเมินตามขอบเขตงาน",
        tiers: [
          { label: "เว็บพอร์ตโฟลิโอ / Landing Page", price: "ประเมินตามโจทย์" },
          { label: "เว็บพร้อมระบบจองคิว / ระบบเฉพาะทาง", price: "ประเมินตามโจทย์" }
        ],
        includes: [
          "ออกแบบเฉพาะแบรนด์ รองรับมือถือและคอมพิวเตอร์ 100%",
          "โหลดไว โครงสร้างคลีน ต้นทุนดูแลรายเดือนต่ำมาก",
          "ปรึกษาและประเมินราคาก่อนเริ่มงานฟรี"
        ]
      }
    ],
    locationRates: [
      { area: "ม.วลัยลักษณ์ / อ.ท่าศาลา", detail: "พื้นที่หลัก ไม่มีค่าเดินทางเพิ่มเติม" },
      { area: "อ.เมือง นครศรีธรรมราช และพื้นที่ใกล้เคียง", detail: "ราคาอาจมีค่าเดินทางเพิ่มเติมเล็กน้อยตามสถานที่จริง" },
      { area: "ต่างจังหวัด (สงขลา / สุราษฎร์ / ภูเก็ต / ทั่วไทย)", detail: "ประเมินค่าเดินทางตามระยะทางจริง ทักมาสอบถามก่อนได้เลยครับ" }
    ],
    notes: [
      "สำหรับใครที่ชอบแคนดิด ช่างภาพใจเย็นเฟรนด์ลี่มาก ๆ ถ่ายตลอดเวลา เก็บทุกโมเมนต์ที่บางทีลูกค้าอาจไม่เคยสังเกต",
      "ราคาอาจปรับเปลี่ยนตามประเภทงาน ระยะเวลา และสถานที่ ลองทักมาบอกรายละเอียดเพื่อพูดคุยกันก่อนได้ครับ",
      "เช็กคิวว่างและล็อกวันถ่ายผ่านลิงก์ปฏิทินออนไลน์ได้ทันทีตลอด 24 ชม."
    ]
  }
};
