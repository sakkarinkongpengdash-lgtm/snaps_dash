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
        caption: "Candid • snaps_dash"
      },
      {
        src: "assets/images/real/snaps-corridor-portrait.png",
        position: "center 18%",
        caption: "นอกรอบรับกาวน์ • snaps_dash"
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
      { value: "49+", label: "ภาพและคลิปในอัลบั้ม", detail: "รับปริญญา • รับหมวก • รูปคู่ • ครอบครัว" },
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

  // 4. หมวดหมู่หลัก
  categories: [
    { id: "all", label: "ทั้งหมด", en: "ALL WORKS" },
    { id: "photo", label: "ภาพนิ่ง (snaps_dash / thatlove)", en: "PHOTOGRAPHY" },
    { id: "video", label: "วิดีโอ (ง่าย ง่าย)", en: "NGAI NGAI VIDEO" },
    { id: "design", label: "ดีไซน์", en: "DESIGN" },
    { id: "web", label: "เว็บ & ระบบ", en: "WEB & SYSTEMS" }
  ],

  // 4.1 หมวดหมู่ย่อยสำหรับภาพนิ่ง (แสดงอัตโนมัติในหน้าผลงาน)
  photoSubCategories: [
    { id: "all", label: "ทั้งหมด" },
    { id: "graduation", label: "รับปริญญา" },
    { id: "cap", label: "รับหมวก" },
    { id: "couple", label: "รูปคู่" },
    { id: "candid", label: "Candid" },
    { id: "gown", label: "นอกรอบรับกาวน์" },
    { id: "portfolio", label: "Portfolio" },
    { id: "family", label: "ครอบครัว" }
  ],

  // 5. รายการผลงานจริงทั้งหมด (คลิกเข้าอัลบั้มเพื่อเลื่อนดูได้ทุกรูป — 37 ภาพจริง + 4 คลิป Autoplay)
  projects: [
    // --- รูปคู่ (4 อัลบั้ม • 13 ภาพจริง) ---
    {
      id: "snaps-train-story",
      category: "photo",
      subCategory: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 25%",
      cover: "assets/images/real/snaps-train-window.png",
      gallery: [
        "assets/images/real/snaps-train-window.png",
        "assets/images/real/couple-train-2.png",
        "assets/images/real/snaps-silhouette.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DbnM7d8kf_o/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },
    {
      id: "thatlove-story-wu",
      category: "photo",
      subCategory: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่",
      subtitle: "thatlove_frame",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 20%",
      cover: "assets/images/real/thatlove-backlit.png",
      gallery: [
        "assets/images/real/thatlove-backlit.png",
        "assets/images/real/thatlove-sunset.png",
        "assets/images/real/thatlove-wu-flowers.png"
      ],
      externalUrl: "https://www.instagram.com/thatlove_frame/",
      externalLabel: "ดูเพิ่ม @thatlove_frame",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },
    {
      id: "thatlove-midnight-paifang",
      category: "photo",
      subCategory: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่",
      subtitle: "thatlove_frame",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center center",
      cover: "assets/images/real/thatlove-red-arch.png",
      gallery: [
        "assets/images/real/thatlove-red-arch.png",
        "assets/images/real/couple-night-2.png",
        "assets/images/real/couple-night-3.png",
        "assets/images/real/thatlove-night-red.png",
        "assets/images/real/snaps-night-couple.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DdyQvNkGTCP/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },
    {
      id: "snaps-colonial-meadow",
      category: "photo",
      subCategory: "couple",
      categoryLabel: "รูปคู่",
      title: "รูปคู่",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 22%",
      cover: "assets/images/real/snaps-colonial-couple.png",
      gallery: [
        "assets/images/real/snaps-colonial-couple.png",
        "assets/images/real/thatlove-golden-hug.png",
        "assets/images/real/thatlove-grass-couple.png",
        "assets/images/real/thatlove-wu-flowers.png",
        "assets/images/real/snaps-silhouette.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DZDCNtdGfw3/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรูปคู่"
    },

    // --- รับปริญญา (2 อัลบั้ม • 7 ภาพจริง) ---
    {
      id: "snaps-grad-steps",
      category: "photo",
      subCategory: "graduation",
      categoryLabel: "รับปริญญา",
      title: "รับปริญญา",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 28%",
      cover: "assets/images/real/snaps-grad-steps.png",
      gallery: [
        "assets/images/real/snaps-grad-steps.png",
        "assets/images/real/grad-steps-2.png",
        "assets/images/real/grad-steps-3.png",
        "assets/images/real/grad-steps-4.png",
        "assets/images/real/grad-motion-2.png",
        "assets/images/real/grad-motion-3.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DgFDU0TkUAU/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวรับปริญญา"
    },
    {
      id: "snaps-grad-motion",
      category: "photo",
      subCategory: "graduation",
      categoryLabel: "รับปริญญา",
      title: "รับปริญญา",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 22%",
      cover: "assets/images/real/snaps-grad-motion.png",
      gallery: [
        "assets/images/real/snaps-grad-motion.png",
        "assets/images/real/grad-motion-2.png",
        "assets/images/real/grad-motion-3.png",
        "assets/images/real/snaps-grad-steps.png",
        "assets/images/real/grad-steps-4.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DfrJF-emXb3/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวรับปริญญา"
    },

    // --- รับหมวก (1 อัลบั้ม • 5 ภาพจริง) ---
    {
      id: "snaps-bcn-songkhla",
      category: "photo",
      subCategory: "cap",
      categoryLabel: "รับหมวก",
      title: "รับหมวก",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/real/snaps-bcn-songkhla.png",
      gallery: [
        "assets/images/real/snaps-bcn-songkhla.png",
        "assets/images/real/cap-bcn-2.png",
        "assets/images/real/cap-bcn-3.png",
        "assets/images/real/snaps-grad-bouquet.png",
        "assets/images/real/thatlove-grass-couple.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DcqG8SsESj_/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรับหมวก"
    },

    // --- Candid (2 อัลบั้ม • 6 ภาพจริง) ---
    {
      id: "snaps-grad-candid",
      category: "photo",
      subCategory: "candid",
      categoryLabel: "Candid",
      title: "Candid",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 20%",
      cover: "assets/images/real/snaps-grad-candid.png",
      gallery: [
        "assets/images/real/snaps-grad-candid.png",
        "assets/images/real/candid-plaza-2.png",
        "assets/images/real/candid-laugh-3.png",
        "assets/images/real/candid-stairs-4.png",
        "assets/images/real/snaps-grad-bouquet.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่าย Candid"
    },
    {
      id: "snaps-escalator-home",
      category: "photo",
      subCategory: "candid",
      categoryLabel: "Candid",
      title: "Candid",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 25%",
      cover: "assets/images/real/snaps-escalator-home.png",
      gallery: [
        "assets/images/real/snaps-escalator-home.png",
        "assets/images/real/candid-laugh-3.png",
        "assets/images/real/candid-plaza-2.png",
        "assets/images/real/candid-stairs-4.png",
        "assets/images/real/snaps-train-window.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/Dfy1hPmCcl7/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่าย Candid"
    },

    // --- นอกรอบรับกาวน์ (1 อัลบั้ม • 4 ภาพจริง) ---
    {
      id: "snaps-corridor-portrait",
      category: "photo",
      subCategory: "gown",
      categoryLabel: "นอกรอบรับกาวน์",
      title: "นอกรอบรับกาวน์",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/real/snaps-corridor-portrait.png",
      gallery: [
        "assets/images/real/snaps-corridor-portrait.png",
        "assets/images/real/gown-hall-2.png",
        "assets/images/real/gown-side-3.png",
        "assets/images/real/gown-lake-2.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/Df0-cq6Gd5A/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวนอกรอบรับกาวน์"
    },

    // --- Portfolio (1 อัลบั้ม • 6 ภาพจริง) ---
    {
      id: "snaps-solo-bokeh",
      category: "photo",
      subCategory: "portfolio",
      categoryLabel: "Portfolio",
      title: "Portfolio",
      subtitle: "snaps_dash",
      year: "2025",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/real/snaps-solo-bokeh.png",
      gallery: [
        "assets/images/real/snaps-solo-bokeh.png",
        "assets/images/real/portfolio-bokeh-2.png",
        "assets/images/real/portfolio-bokeh-3.png",
        "assets/images/real/portfolio-green-4.png",
        "assets/images/real/portfolio-wall-5.png",
        "assets/images/real/portfolio-shoulder-6.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DOVSGjAEQ_O/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่าย Portfolio"
    },

    // --- ครอบครัว (1 อัลบั้ม • 5 ภาพจริงสุดอบอุ่น!) ---
    {
      id: "snaps-family-moments",
      category: "photo",
      subCategory: "family",
      categoryLabel: "ครอบครัว",
      title: "ครอบครัว",
      subtitle: "snaps_dash",
      year: "2026",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 20%",
      cover: "assets/images/real/family-vet-3.png",
      gallery: [
        "assets/images/real/family-vet-3.png",
        "assets/images/real/family-hug-1.png",
        "assets/images/real/family-shoes-2.png",
        "assets/images/real/family-parents-4.png",
        "assets/images/real/family-home-5.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/",
      externalLabel: "ดูโพสต์บน IG",
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายครอบครัว"
    },

    // --- วิดีโอ ง่าย ง่าย (@ngai_stu) ครบทั้ง 4 Reels (Autoplay) ---
    {
      id: "ngai-amarapiprai",
      category: "video",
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

    // --- ดีไซน์ & เว็บ/ระบบ ---
    {
      id: "dash-visual-design",
      category: "design",
      categoryLabel: "ดีไซน์",
      title: "ดีไซน์",
      subtitle: "Brand & Graphic Design",
      year: "2026",
      client: "SakkarinDash",
      role: "Designer",
      gearOrStack: "Visual Identity • Poster • Graphic",
      layoutSpan: "col-5",
      aspect: "aspect-landscape",
      cover: "assets/images/design-brand.svg",
      gallery: [
        "assets/images/design-brand.svg"
      ],
      story: "ออกแบบกราฟิก โปสเตอร์ และภาพลักษณ์แบรนด์",
      highlights: [],
      ctaType: "contact",
      ctaLabel: "ปรึกษางานออกแบบ"
    },
    {
      id: "snaps-dash-booking-system",
      category: "web",
      categoryLabel: "เว็บ & ระบบ",
      title: "ระบบจองคิว snaps_dash",
      subtitle: "snaps-dash.vercel.app/calendar",
      year: "2026",
      client: "snaps_dash",
      role: "Web Builder",
      gearOrStack: "Web App • Vercel",
      layoutSpan: "col-7",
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
        "snaps_dash & thatlove_frame: ภาพคู่, รับปริญญา, พอร์ตเทรต, แคนดิด",
        "ง่าย ง่าย (@ngai_stu): วิดีโอการแสดงสด, อีเวนต์, Reels ไวรัล & ไฮไลต์",
        "เช็กคิวว่างและล็อกวันถ่ายผ่านระบบปฏิทินออนไลน์ได้ทันที"
      ],
      ctaLabel: "เช็กคิวว่าง / จองคิวถ่าย",
      ctaTarget: "booking"
    },
    {
      number: "02",
      tag: "DESIGN & DIGITAL SYSTEMS",
      title: "ออกแบบกราฟิก เว็บไซต์ & ระบบ",
      description:
        "สร้างภาพลักษณ์แบรนด์และพัฒนาเว็บไซต์ที่ช่วยปิดการขายได้จริง รวมถึงระบบจองคิวและเครื่องมือสำหรับช่างภาพและธุรกิจบริการ",
      items: [
        "Brand & Graphic: Key Visual, Poster, Social Media Kit",
        "Website: เว็บพอร์ตโฟลิโอ เว็บธุรกิจ และ Landing Page ปิดการขาย",
        "Custom System: ระบบปฏิทินจองคิวและเว็บแอปแก้ปัญหาหน้างานจริง"
      ],
      ctaLabel: "คุยโปรเจกต์ดีไซน์ / เว็บ",
      ctaTarget: "contact"
    }
  ]
};
