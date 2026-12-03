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
    heroImage: "assets/images/real/thatlove-backlit.png",
    // ภาพหน้าปกสไลด์อัตโนมัติ (เพิ่ม/ลด/สลับลำดับได้ตรงนี้)
    heroSlideIntervalMs: 5000,
    heroSlides: [
      {
        src: "assets/images/real/thatlove-backlit.png",
        position: "center 22%",
        caption: "thatlove_frame • Backlit Cinema"
      },
      {
        src: "assets/images/real/thatlove-red-arch.png",
        position: "center center",
        caption: "thatlove_frame • Midnight Paifang"
      },
      {
        src: "assets/images/real/snaps-train-window.png",
        position: "center 26%",
        caption: "snaps_dash • Train Window Story"
      },
      {
        src: "assets/images/real/thatlove-sunset.png",
        position: "center 56%",
        caption: "thatlove_frame • Golden Hour Sunset"
      },
      {
        src: "assets/images/real/snaps-grad-steps.png",
        position: "center 26%",
        caption: "snaps_dash • Graduation Editorial"
      }
    ],
    aboutTitle: "มุมมองของคนถือกล้อง ผสานวิธีคิดของคนสร้างระบบ",
    aboutParagraphs: [
      "สวัสดีครับผมชื่อ แด็ส — ถ่ายภาพภายใต้แบรนด์ snaps_dash & thatlove_frame, งานวิดีโอและตัดต่อ ง่าย ง่าย (@ngai_stu) รวมถึงรับออกแบบและพัฒนาระบบ/เว็บไซต์สำหรับช่างภาพและธุรกิจ ครบจบที่นี่เลย",
      "โฟกัสการเล่าเรื่องที่จริงใจ เก็บจังหวะอารมณ์ที่เป็นธรรมชาติ คุมโทนแสงสีระดับซีนีม่า พร้อมทำงานได้ทั้งแบบ Solo และทีมโปรดักชันในงานสเกลใหญ่ ตั้งแต่วันถ่ายจนถึงระบบจองคิวและส่งมอบงาน"
    ],
    stats: [
      { value: "91K+", label: "ยอดไลก์ไวรัลสูงสุด", detail: "Reel อัมราภิไพร์ • ง่าย ง่าย (@ngai_stu)" },
      { value: "23+", label: "ผลงานคัดสรรบนหน้าเว็บ", detail: "ภาพคู่ • รับปริญญา • พอร์ตเทรต • Reels" },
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
    { id: "all", label: "ภาพนิ่งทั้งหมด" },
    { id: "couple", label: "ภาพคู่ & Love Story" },
    { id: "graduation", label: "รับปริญญา & นอกรอบ" },
    { id: "portrait", label: "พอร์ตเทรตเดี่ยว" },
    { id: "candid", label: "แคนดิด & ไลฟ์สไตล์" }
  ],

  // 5. รายการผลงานจริงทั้งหมด (18 การ์ด • 23 ไฟล์จริงจาก 3 IG + ดีไซน์ & เว็บจองคิวจริง)
  projects: [
    // =========================================================================
    // A. PHOTOGRAPHY — ภาพคู่ & LOVE STORY (4 ซีรีส์ • 11 ภาพจริง)
    // =========================================================================
    {
      id: "snaps-train-story",
      category: "photo",
      subCategory: "couple",
      categoryLabel: "ภาพคู่ • snaps_dash",
      title: "Train Window & Golden Silhouette",
      subtitle: "เซ็ตภาพคู่โทนฟิล์มเล่าเรื่องที่เป็นธรรมชาติ ยอดไลก์เกือบ 1,000+ บน @snaps_dash",
      year: "2026",
      client: "snaps_dash Couple Session",
      role: "Photographer & Colorist (snaps_dash)",
      gearOrStack: "Candid Storytelling • Warm Film Tone • 996+ Likes",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 25%",
      cover: "assets/images/real/snaps-train-window.png",
      gallery: [
        "assets/images/real/snaps-train-window.png",
        "assets/images/real/snaps-silhouette.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DbnM7d8kf_o/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "เก็บโมเมนต์รอยยิ้มและแววตาจริงระหว่างคู่รักบนขบวนรถไฟและริมน้ำช่วงแสงเย็น คุมโทนสีฟิล์มอบอุ่นที่ให้ฟีลเหมือนฉากหนึ่งในภาพยนตร์",
      highlights: [
        "ถ่ายทอดอารมณ์ Candid เป็นธรรมชาติ ไม่เกร็งหน้ากล้อง",
        "มี 2 ช็อตเด่นในแกลเลอรี (กดลูกศรซ้าย-ขวาเลื่อนดูได้)",
        "ทักสอบถามรายละเอียดและเรทราคาก่อนตัดสินใจได้ตลอด"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายภาพคู่"
    },
    {
      id: "thatlove-story-wu",
      category: "photo",
      subCategory: "couple",
      categoryLabel: "ภาพคู่ • thatlove_frame",
      title: "ThatLove — Backlit, Sunset & WU Bloom",
      subtitle: "เซ็ตภาพคู่ซิกเนเจอร์จาก @thatlove_frame เล่นกับแสงย้อนและแสงอาทิตย์ตกที่ ม.วลัยลักษณ์",
      year: "2026",
      client: "thatlove_frame • Walailak University",
      role: "Photographer & Art Direction",
      gearOrStack: "Backlit Cinema Rim-Light • Golden Hour • 317+ Likes",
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
      externalLabel: "ดูอัลบั้มเต็ม @thatlove_frame",
      story:
        "รวม 3 โทนเด่นของ thatlove_frame — ทั้งช็อตย้อนแสงในอาคารที่ดูดราม่าแบบซีนีม่า, ช็อตเต้นรำใต้ต้นไม้ใหญ่ริมน้ำยามเย็น และช็อตท่ามกลางซุ้มดอกเฟื่องฟ้าที่ ม.วลัยลักษณ์",
      highlights: [
        "จัดองค์ประกอบและใช้แสงธรรมชาติสร้างอารมณ์โรแมนติกแบบหนังรัก",
        "รวมครบ 3 ภาพในแกลเลอรี กดเลื่อนชมได้ทันที",
        "รับถ่ายภาพคู่ พรีเวดดิ้ง และงานแต่ง นครศรีธรรมราช & ทั่วไทย"
      ],
      ctaType: "booking",
      ctaLabel: "เช็กคิวว่าง thatlove_frame"
    },
    {
      id: "thatlove-midnight-paifang",
      category: "photo",
      subCategory: "couple",
      categoryLabel: "ภาพคู่กลางคืน • thatlove_frame",
      title: "Midnight Paifang — Night Film Romance",
      subtitle: "ภาพคู่กลางคืนโทนฟิล์ม CineStill แสงแดง-เขียวฮาเลชัน ใต้ซุ้มประตูจีนและสถาปัตยกรรมยามค่ำ",
      year: "2026",
      client: "thatlove_frame Night Series",
      role: "Photographer & Film Colorist",
      gearOrStack: "Night Street Cinema • Halation Glow • 257+ Likes",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center center",
      cover: "assets/images/real/thatlove-red-arch.png",
      gallery: [
        "assets/images/real/thatlove-red-arch.png",
        "assets/images/real/thatlove-night-red.png",
        "assets/images/real/snaps-night-couple.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DdyQvNkGTCP/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "เปลี่ยนถนนและตึกยามค่ำคืนให้กลายเป็นฉากหนังรักสไตล์ Wong Kar-wai ใช้แสงไฟถนนและโทนฮาเลชันขับอารมณ์อบอุ่นโรแมนติกในความมืด (รวม 3 เซ็ตกลางคืนในแกลเลอรี)",
      highlights: [
        "ถ่ายกลางคืนคุมแสง-สีสไตล์ฟิล์ม CineStill ได้คมชัดและมีมู้ด",
        "มี 3 ภาพกลางคืนให้เลื่อนชมในแกลเลอรี",
        "เหมาะสำหรับคู่รักที่อยากได้ภาพสไตล์แปลกใหม่ไม่ซ้ำใคร"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายเซ็ตกลางคืน"
    },
    {
      id: "snaps-colonial-meadow",
      category: "photo",
      subCategory: "couple",
      categoryLabel: "ภาพคู่ • snaps_dash / thatlove",
      title: "Sunlit Pillars & Meadow Stories",
      subtitle: "ภาพคู่โทนละมุนท่ามกลางแสงแดดอ่อน เสาอาคารคลาสสิก สนามหญ้าเขียว และแสงเย็นริมแคมปัส",
      year: "2026",
      client: "Couple & Campus Storytelling",
      role: "Photographer (snaps_dash / thatlove_frame)",
      gearOrStack: "Natural Daylight • Editorial Framing • 3-Photo Set",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 22%",
      cover: "assets/images/real/snaps-colonial-couple.png",
      gallery: [
        "assets/images/real/snaps-colonial-couple.png",
        "assets/images/real/thatlove-grass-couple.png",
        "assets/images/real/thatlove-golden-hug.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DZDCNtdGfw3/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "รวม 3 เซ็ตโมเมนต์สดใสที่เป็นกันเอง ทั้งภาพคู่กับช่อดอกไม้สีขาวระหว่างเสาอาคาร, มุมท็อปบนสนามหญ้า และช็อตขี่หลังย้อนแสงเย็นในมหาวิทยาลัย",
      highlights: [
        "คุมโทนสว่างละมุน เก็บรายละเอียดสีผิวและบรรยากาศเป็นธรรมชาติ",
        "ช่วยคิดมุมกล้องและไกด์ท่าให้สนุก ไม่เขินกล้อง",
        "รวม 3 เซ็ตภาพคู่ให้เลื่อนชมได้ในหน้าต่างนี้"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายภาพคู่"
    },

    // =========================================================================
    // B. PHOTOGRAPHY — รับปริญญา & นอกรอบ (4 ซีรีส์จริง)
    // =========================================================================
    {
      id: "snaps-grad-steps",
      category: "photo",
      subCategory: "graduation",
      categoryLabel: "รับปริญญา • snaps_dash",
      title: "Vintage Steps — Graduation Editorial",
      subtitle: "ภาพรับปริญญานอกรอบสไตล์ Editorial หน้าอาคารไม้คลาสสิก โทนอบอุ่นสุขุมและดูแพง",
      year: "2026",
      client: "Graduation Session",
      role: "Photographer & Retoucher (snaps_dash)",
      gearOrStack: "Editorial Graduation • Architectural Mood",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 28%",
      cover: "assets/images/real/snaps-grad-steps.png",
      gallery: [
        "assets/images/real/snaps-grad-steps.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DgFDU0TkUAU/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "ฉีกกรอบภาพรับปริญญาแบบเดิม ๆ ด้วยโลเคชันบ้านไม้และบันไดปูนเก่า ขับชุดครุยและเดรสลูกไม้สีขาวให้โดดเด่นด้วยมู้ดโทนเข้มคลาสสิก",
      highlights: [
        "ช่วยเลือกโลเคชันและจัดท่าเดินให้ดูเป็นธรรมชาติเหมือนภาพนิตยสาร",
        "โทนสีละมุน คลาสสิก เก็บไว้ดูอีกกี่ปีก็ยังสวย",
        "รับถ่ายรับปริญญานอกรอบ วันซ้อม และวันจริง"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายรับปริญญา"
    },
    {
      id: "snaps-grad-motion",
      category: "photo",
      subCategory: "graduation",
      categoryLabel: "รับปริญญา • snaps_dash",
      title: "Motion & Grace — Academic Gown",
      subtitle: "รับปริญญาแนวศิลปะ Motion Blur ชวนฝัน เพิ่มมิติการเคลื่อนไหวให้ชุดครุยดูมีชีวิตชีวา",
      year: "2026",
      client: "Graduation Portrait",
      role: "Photographer (snaps_dash)",
      gearOrStack: "Creative Slow Shutter • Editorial Graduation",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 22%",
      cover: "assets/images/real/snaps-grad-motion.png",
      gallery: [
        "assets/images/real/snaps-grad-motion.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DfrJF-emXb3/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "ใช้เทคนิคสปีดชัตเตอร์สร้างความฟุ้งและการเคลื่อนไหวขณะบัณฑิตเดินถือแฟ้มปริญญาและช่อดอกไม้ ทำให้ได้ภาพรับปริญญาที่มีเอกลักษณ์ไม่ซ้ำใคร",
      highlights: [
        "ผสมผสานช็อตมาตรฐานกับช็อต Creative ที่ดูแปลกใหม่",
        "ไกด์จังหวะการเดินและอารมณ์หน้ากล้องแบบใกล้ชิด",
        "เหมาะสำหรับบัณฑิตที่อยากได้อัลบั้มสไตล์แฟชั่น-ฟิล์ม"
      ],
      ctaType: "booking",
      ctaLabel: "เช็กคิวถ่ายวันรับปริญญา"
    },
    {
      id: "snaps-bcn-songkhla",
      category: "photo",
      subCategory: "graduation",
      categoryLabel: "นอกรอบ • BCN Songkhla",
      title: "BCN Songkhla — Nursing Portrait",
      subtitle: "พอร์ตเทรตนอกรอบนักศึกษาพยาบาล BCN สงขลา โทนสว่างใส ละมุนตา เก็บผิวและรอยยิ้มอย่างเป็นธรรมชาติ",
      year: "2026",
      client: "BCN Songkhla",
      role: "Photographer & Retoucher (snaps_dash)",
      gearOrStack: "Bright Airy Portrait • Natural Light • Songkhla",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/real/snaps-bcn-songkhla.png",
      gallery: [
        "assets/images/real/snaps-bcn-songkhla.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DcqG8SsESj_/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "ถ่ายภาพพอร์ตเทรตนักศึกษาพยาบาล BCN สงขลา ด้วยโทนสีสว่าง สะอาดตา ละลายฉากหลังนุ่มนวล และช่วยไกด์ท่าโพสให้ดูมั่นใจเป็นธรรมชาติ",
      highlights: [
        "โทนภาพสะอาด สว่าง สบายตา เหมาะกับงานนอกรอบและรับหมวก/รับปริญญา",
        "รับงานนอกสถานที่ทั่วภาคใต้ (นครศรีธรรมราช สงขลา และจังหวัดใกล้เคียง)",
        "ส่งงานเป็นระเบียบ โหลดไฟล์ความละเอียดสูงได้ทันที"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายนอกรอบ"
    },
    {
      id: "snaps-grad-candid",
      category: "photo",
      subCategory: "graduation",
      categoryLabel: "รับปริญญา • Candid Day",
      title: "Candid Day — ทุกช่วงเวลาสำคัญ",
      subtitle: "“Candid ทุกโมเม้น ทุกช่วงเวลาสำคัญของคุณจะโดนบันทึกโดยผม” — เก็บความสุขวันแสดงความยินดีแบบเรียล ๆ",
      year: "2026",
      client: "Graduation & Congratulation Day",
      role: "Candid Photographer (snaps_dash)",
      gearOrStack: "Candid Storytelling • Crowd & Celebration • 176+ Likes",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 20%",
      cover: "assets/images/real/snaps-grad-candid.png",
      gallery: [
        "assets/images/real/snaps-grad-candid.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "วันสำคัญที่มีเพื่อน ครอบครัว และช่อดอกไม้เต็มมือ ช็อตที่สวยที่สุดคือจังหวะที่ไม่ได้มองกล้อง — โฟกัสเก็บทุกเสียงหัวเราะและบรรยากาศจริงรอบตัว",
      highlights: [
        "เก็บโมเมนต์เผลอ ๆ กับเพื่อนและครอบครัวได้ครบทุกอารมณ์",
        "พร้อมเดินตามเก็บช็อตตลอดวันแบบไม่ขัดจังหวะความสุข",
        "ส่งภาพไฮไลต์ด่วนสำหรับลงโซเชียลหลังจบงาน"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวช่างภาพวันจริง"
    },

    // =========================================================================
    // C. PHOTOGRAPHY — พอร์ตเทรตเดี่ยว (2 ซีรีส์จริง)
    // =========================================================================
    {
      id: "snaps-corridor-portrait",
      category: "photo",
      subCategory: "portrait",
      categoryLabel: "พอร์ตเทรตเดี่ยว • snaps_dash",
      title: "Gold Columns — Architectural Portrait",
      subtitle: "พอร์ตเทรตเดี่ยวเต็มตัวท่ามกลางแนวเสาสีทองและพื้นหินอ่อนสะท้อนแสง ขับบุคลิกให้สง่างาม",
      year: "2026",
      client: "Personal Portrait Session",
      role: "Photographer & Retoucher (snaps_dash)",
      gearOrStack: "Architectural Symmetry • Flash & Ambient • 169+ Likes",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/real/snaps-corridor-portrait.png",
      gallery: [
        "assets/images/real/snaps-corridor-portrait.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/Df0-cq6Gd5A/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "ใช้เส้นนำสายตาของแนวเสาสีทองและเงาสะท้อนบนพื้นหินอ่อนสร้างมิติให้พอร์ตเทรตเต็มตัวดูโดดเด่น สะอาดตา และได้รอยยิ้มที่มั่นใจ",
      highlights: [
        "ถนัดการดึงเส้นสายสถาปัตยกรรมมาช่วยขับตัวแบบให้โดดเด่น",
        "ผิวเนียนใสเป็นธรรมชาติ ไม่แต่งจนหลอกตา",
        "เหมาะสำหรับถ่ายโปรไฟล์ นอกรอบ หรือถ่ายเก็บความทรงจำเดี่ยว"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายพอร์ตเทรต"
    },
    {
      id: "snaps-solo-bokeh",
      category: "photo",
      subCategory: "portrait",
      categoryLabel: "พอร์ตเทรตเดี่ยว • snaps_dash",
      title: "Creamy Bokeh — Natural Solo Portrait",
      subtitle: "พอร์ตเทรตเอาต์ดอร์ละลายหลังนุ่ม ๆ เน้นแววตาและรอยยิ้มเป็นกันเองในแสงธรรมชาติ",
      year: "2025",
      client: "Outdoor Solo Portrait",
      role: "Photographer (snaps_dash)",
      gearOrStack: "Wide-Aperture Prime • Natural Daylight • Soft Bokeh",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/real/snaps-solo-bokeh.png",
      gallery: [
        "assets/images/real/snaps-solo-bokeh.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DOVSGjAEQ_O/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "เก็บจังหวะหันมายิ้มและเสยผมอย่างเป็นธรรมชาติท่ามกลางแสงแดดอ่อน ใช้เลนส์รูรับแสงกว้างละลายฉากหลังให้ตัวแบบเด่นที่สุดในเฟรม",
      highlights: [
        "บรรยากาศการถ่ายเป็นกันเอง ไม่เคยถ่ายแบบมาก่อนก็โพสได้สบาย",
        "โทนสีละมุนสบายตา พร้อมใช้เป็นภาพโปรไฟล์ได้ทันที",
        "เลือกโลเคชันถ่ายได้ทั้งคาเฟ่ สวนสาธารณะ หรือในมหาวิทยาลัย"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายพอร์ตเทรตเดี่ยว"
    },

    // =========================================================================
    // D. PHOTOGRAPHY — แคนดิด & ไลฟ์สไตล์ (2 ซีรีส์จริง)
    // =========================================================================
    {
      id: "snaps-escalator-home",
      category: "photo",
      subCategory: "candid",
      categoryLabel: "แคนดิด • snaps_dash",
      title: "Home — Escalator Candid Story",
      subtitle: "ภาพแคนดิดไลฟ์สไตล์เก็บจังหวะเสียงหัวเราะและโมเมนต์กลุ่มเพื่อน/คู่รักในพื้นที่ชีวิตประจำวัน",
      year: "2026",
      client: "Lifestyle Candid Session",
      role: "Photographer (snaps_dash)",
      gearOrStack: "Urban Candid • Architectural Lines • 132+ Likes",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 25%",
      cover: "assets/images/real/snaps-escalator-home.png",
      gallery: [
        "assets/images/real/snaps-escalator-home.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/Dfy1hPmCcl7/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "เซ็ต “Home” ที่จับจังหวะความสนุกและรอยยิ้มจริงระหว่างกลุ่มเพื่อนบนบันไดเลื่อน ใช้เส้นนำสายตาของอาคารทำให้ภาพแคนดิดธรรมดากลายเป็นเรื่องราวที่น่าจดจำ",
      highlights: [
        "จับจังหวะอารมณ์จริงไว ไม่พลาดช็อตธรรมชาติ",
        "ถ่ายได้ทั้งแบบเดี่ยว คู่รัก และแก๊งเพื่อนสนิท",
        "เหมาะกับงานไลฟ์สไตล์ เที่ยวคาเฟ่ และเก็บความทรงจำกับเพื่อน"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายไลฟ์สไตล์ / กลุ่มเพื่อน"
    },
    {
      id: "snaps-candid-bouquet",
      category: "photo",
      subCategory: "candid",
      categoryLabel: "แคนดิด • Candid Moments",
      title: "Candid Moments — Campus Celebration",
      subtitle: "โมเมนต์รอยยิ้มสดใสท่ามกลางช่อดอกไม้และวันแห่งความภูมิใจ เก็บรายละเอียดอารมณ์ครบทุกวินาที",
      year: "2026",
      client: "Campus Celebration",
      role: "Photographer (snaps_dash)",
      gearOrStack: "Candid Portrait • Warm Skin Tone • 104+ Likes",
      layoutSpan: "col-4",
      aspect: "aspect-portrait",
      objectPosition: "center 18%",
      cover: "assets/images/real/snaps-grad-bouquet.png",
      gallery: [
        "assets/images/real/snaps-grad-bouquet.png"
      ],
      externalUrl: "https://www.instagram.com/snaps_dash/p/DfwqDKEmOzW/",
      externalLabel: "ดูโพสต์จริงบน IG",
      story:
        "เก็บโมเมนต์ความสุขและรอยยิ้มจริงในวันแสดงความยินดี ท่ามกลางบรรยากาศที่เต็มไปด้วยดอกไม้และคนรักรอบตัว โทนภาพอบอุ่นละมุนตา",
      highlights: [
        "โฟกัสการเก็บสีหน้าและอารมณ์จริงที่ย้อนดูเมื่อไรก็ยิ้มตาม",
        "คุมแสงและโทนสีให้สม่ำเสมอทั้งอัลบั้ม",
        "พร้อมรับงานอีเวนต์ งานพิธี และวันสำคัญทุกประเภท"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวช่างภาพงานสำคัญ"
    },

    // =========================================================================
    // E. VIDEO / REELS — ง่าย ง่าย (@ngai_stu) ครบทั้ง 4 REELS จริง (แถว 4 คอลัมน์!)
    // =========================================================================
    {
      id: "ngai-amarapiprai",
      category: "video",
      categoryLabel: "ง่าย ง่าย • 91K Likes",
      title: "อัมราภิไพร์ — Performance Reel",
      subtitle: "คลิปการแสดงคทากรสุดไวรัลจาก @ngai_stu ยอดไลก์ทะลุ 91,000+ บน Instagram Reels",
      year: "2026",
      client: "amarapiprai_kathakorn × ง่าย ง่าย",
      role: "Videographer & Production",
      gearOrStack: "9:16 Reel • Live Night Performance • 91K Likes",
      layoutSpan: "col-3",
      aspect: "aspect-reel",
      objectPosition: "center top",
      cover: "assets/images/real/ngai-amarapiprai.png",
      videoSrc: "assets/videos/ngai-amarapiprai.mp4",
      gallery: [
        "assets/images/real/ngai-amarapiprai.png"
      ],
      externalUrl: "https://www.instagram.com/ngai_stu/reel/DgLzC2uuX22/",
      externalLabel: "ดูคลิปเต็ม 91K ไลก์บน IG Reel",
      story:
        "บันทึกการแสดงสดช่วงกลางคืนในสนามกีฬา ม.วลัยลักษณ์ โดยทีม ง่าย ง่าย โปรดักชั่น วางมุมกล้องและการตัดต่อจังหวะดึงอารมณ์จนเกิดกระแสไวรัลกว่า 91,000 ไลก์",
      highlights: [
        "ยอดไลก์กว่า 91,000+ บน Instagram Reels",
        "ถ่ายทำในสภาพแสงสนามกลางคืนพร้อมคุมจังหวะการเคลื่อนไหวคมชัด",
        "รับถ่าย Reel โปรโมต อีเวนต์ การแสดงสด และงานไฮไลต์พร้อมทีมงาน"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายวิดีโอ ง่าย ง่าย"
    },
    {
      id: "ngai-kritsana",
      category: "video",
      categoryLabel: "ง่าย ง่าย • 1.9K Likes",
      title: "กฤษณสมุทรบดินทร์ — Stage Reel",
      subtitle: "วิดีโอไฮไลต์การแสดงโทนเข้มทรงพลัง ยอดไลก์เกือบ 2,000+ บน @ngai_stu",
      year: "2026",
      client: "Walailak University Performance",
      role: "Videographer & Editor",
      gearOrStack: "Live Stage Cinematography • 9:16 Reel • 1,995 Likes",
      layoutSpan: "col-3",
      aspect: "aspect-reel",
      objectPosition: "center 18%",
      cover: "assets/images/real/ngai-kritsana.png",
      videoSrc: "assets/videos/ngai-kritsana.mp4",
      gallery: [
        "assets/images/real/ngai-kritsana.png"
      ],
      externalUrl: "https://www.instagram.com/ngai_stu/reel/DgOliUGOH-y/",
      externalLabel: "ดูคลิปเต็มบน IG Reel",
      story:
        "เก็บไลน์เต้น จังหวะไม้คทา และอารมณ์ของการแสดงชุดสีดำ-ทองท่ามกลางสนามกลางคืน เกรดสีขับคอนทราสต์ให้โดดเด่นและเข้ากับเพลงประกอบอย่างลงตัว",
      highlights: [
        "คุมมู้ดแสงกลางคืนและคอนทราสต์โทนเข้มได้อย่างชัดเจน",
        "ตัดต่อเข้าจังหวะดนตรี เหมาะสำหรับลง Reels / TikTok",
        "กดปุ่มด้านล่างเพื่อเปิดชมคลิปเต็มบน @ngai_stu ได้ทันที"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่ายงานอีเวนต์"
    },
    {
      id: "ngai-sinrak",
      category: "video",
      categoryLabel: "ง่าย ง่าย • 546 Likes",
      title: "Walailak Night Show — Team Reel",
      subtitle: "ไฮไลต์การแสดงรวมทีมชุดดำ-ทอง บรรยากาศสนามจริงเต็มอารมณ์จาก @ngai_stu",
      year: "2026",
      client: "Walailak University Event",
      role: "Camera & Production Team",
      gearOrStack: "Multi-Angle Live Coverage • 9:16 Reel • 546 Likes",
      layoutSpan: "col-3",
      aspect: "aspect-reel",
      objectPosition: "center 36%",
      cover: "assets/images/real/ngai-sinrak.png",
      videoSrc: "assets/videos/ngai-sinrak.mp4",
      gallery: [
        "assets/images/real/ngai-sinrak.png"
      ],
      externalUrl: "https://www.instagram.com/ngai_stu/reel/DgSBJz_P0Mv/",
      externalLabel: "ดูคลิปเต็มบน IG Reel",
      story:
        "ทำงานร่วมกับทีม ง่าย ง่าย โปรดักชั่น เก็บภาพมุมกว้างและมุมเจาะอารมณ์ของนักแสดงครบทุกจังหวะ พร้อมส่งคลิปตัดต่อลงโซเชียลได้ไวทันกระแสงาน",
      highlights: [
        "ทำงานเป็นทีมโปรดักชัน รองรับงานสเกลใหญ่และงานกลางคืน",
        "ได้ทั้งภาพบรรยากาศรวมและช็อตเจาะอารมณ์นักแสดง",
        "ส่งมอบงานไว พร้อมลงโซเชียลทันทีหลังจบอีเวนต์"
      ],
      ctaType: "booking",
      ctaLabel: "ติดต่อทีม ง่าย ง่าย"
    },
    {
      id: "ngai-suriyan",
      category: "video",
      categoryLabel: "ง่าย ง่าย • 461 Likes",
      title: "สุริยันพรมแสงอัคนี — Show Reel",
      subtitle: "วิดีโอการแสดงชุด สุริยันพรมแสงอัคนี โทนดาร์กไฟแดงสุดดุดันจาก @ngai_stu",
      year: "2026",
      client: "Walailak University Show",
      role: "Videographer & Production",
      gearOrStack: "Dark Stage Lighting • Title Graphics • 461 Likes",
      layoutSpan: "col-3",
      aspect: "aspect-reel",
      objectPosition: "center 30%",
      cover: "assets/images/real/ngai-suriyan.png",
      videoSrc: "assets/videos/ngai-suriyan.mp4",
      gallery: [
        "assets/images/real/ngai-suriyan.png"
      ],
      externalUrl: "https://www.instagram.com/ngai_stu/reel/DgKUoi_t5lD/",
      externalLabel: "ดูคลิปเต็มบน IG Reel",
      story:
        "งานถ่ายทำและตัดต่อ Reel การแสดงช่วงกลางคืนที่เน้นจังหวะดุดัน การออกแบบปก/กราฟิกหัวข้อคลิป และมุมกล้องที่สร้างความอลังการบนหน้าจอมือถือ",
      highlights: [
        "ออกแบบปกคลิปและจังหวะเปิดตัวให้ดึงดูดสายตาตั้งแต่วินาทีแรก",
        "เก็บรายละเอียดแสงและจังหวะการแสดงสดได้คมชัด",
        "รับผลิตวิดีโอแนวตั้งสำหรับงานอีเวนต์และโปรโมตแบรนด์"
      ],
      ctaType: "booking",
      ctaLabel: "จองคิวถ่าย Reel / อีเวนต์"
    },

    // =========================================================================
    // F. DESIGN & WEB / SYSTEMS (2 การ์ดหลัก)
    // =========================================================================
    {
      id: "dash-visual-design",
      category: "design",
      categoryLabel: "ดีไซน์ • Brand & Key Visual",
      title: "Visual Identity & Key Visual Design",
      subtitle: "ออกแบบกราฟิก โปสเตอร์ และภาพลักษณ์แบรนด์ให้ดูพรีเมียม สะอาดตา และจดจำได้ทันที",
      year: "2026",
      client: "Creative Brand & Client Work",
      role: "Graphic Designer & Art Director",
      gearOrStack: "Visual Identity • Poster • Social Media Kit",
      layoutSpan: "col-5",
      aspect: "aspect-landscape",
      cover: "assets/images/design-brand.svg",
      gallery: [
        "assets/images/design-brand.svg"
      ],
      story:
        "วางระบบภาพลักษณ์ตั้งแต่โทนสี ฟอนต์ เลย์เอาต์สื่อออนไลน์ ไปจนถึง Key Visual โปรโมตงาน เพื่อให้แบรนด์สื่อสารชัดและดูโปรขึ้นทันที",
      highlights: [
        "ออกแบบโปสเตอร์ แบนเนอร์ และชุดสื่อโซเชียลคุมโทนแบรนด์",
        "ผสานมุมมองช่างภาพเข้ากับงานกราฟิกให้ภาพและตัวหนังสือไปด้วยกัน",
        "ส่งไฟล์พร้อมใช้งานจริงครบทุกขนาด"
      ],
      ctaType: "contact",
      ctaLabel: "ปรึกษางานออกแบบ"
    },
    {
      id: "snaps-dash-booking-system",
      category: "web",
      categoryLabel: "เว็บ & ระบบ • Live Web App",
      title: "snaps_dash Calendar — ระบบเช็กคิวและจองคิวออนไลน์",
      subtitle: "เว็บแอปจองคิวที่พัฒนาขึ้นใช้งานจริง ลดเวลาตอบแชทซ้ำซ้อนและให้ลูกค้าเช็กคิวว่างได้ทันที",
      year: "2026",
      client: "snaps_dash (In-House Live Product)",
      role: "Product Designer & Web Builder",
      gearOrStack: "Web App • Vercel • Real-Time Availability Calendar",
      layoutSpan: "col-7",
      aspect: "aspect-landscape",
      cover: "assets/images/web-system.svg",
      gallery: [
        "assets/images/web-system.svg"
      ],
      liveUrl: "https://snaps-dash.vercel.app/calendar",
      liveLabel: "เปิดดูเว็บจองคิวจริง",
      story:
        "พัฒนาขึ้นจากปัญหาจริงของช่างภาพ — ให้ลูกค้ากดเช็กคิวว่างและวางแผนวันถ่ายได้เองบนเว็บ ใช้งานลื่นบนมือถือ และรับพัฒนาเว็บไซต์พอร์ตโฟลิโอหรือระบบจองคิวเฉพาะทางให้ช่างภาพและธุรกิจอื่นด้วย",
      highlights: [
        "ใช้งานจริงแล้วที่ snaps-dash.vercel.app/calendar",
        "ออกแบบ UX/UI โหลดไว ใช้งานง่ายบนมือถือและคอมพิวเตอร์",
        "รับทำเว็บพอร์ตโฟลิโอ เว็บขายบริการ และระบบจองคิวตามโจทย์"
      ],
      ctaType: "contact",
      ctaLabel: "สนใจทำเว็บ / ระบบกับ Dash"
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
