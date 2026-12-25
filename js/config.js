/*
 * ข้อมูลทั้งเว็บอยู่ไฟล์นี้ไฟล์เดียว
 *
 * เพิ่มงานใหม่
 *   1. วางรูปใน assets/images/albums/<ชื่อโฟลเดอร์>/ ชื่อ 01.jpg, 02.jpg, ...
 *   2. เพิ่ม 1 บรรทัดใน albums ด้านล่าง (บรรทัดบนสุดแสดงก่อน, frames = เลขรูป 3 ใบที่ใช้เป็นฉากของงานนั้น)
 *   3. รัน python3 tools/sizes.py เพื่ออัปเดตขนาดรูป (ไม่รันก็ใช้ได้ แต่หน้าจะขยับตอนโหลด)
 *   4. รัน node tools/build.mjs เพื่อสร้างหน้าของงานนั้น (ไม่รัน = กดเข้างานใหม่แล้วไม่เจอหน้า)
 */
window.SITE = {
  booking: "https://snaps-dash.vercel.app/calendar",
  line: "https://line.me/ti/p/eNgwpdgii_",
  published: "2026-12-22", // วันที่ขึ้นเว็บครั้งแรก ใช้บอก Google ในหน้าวิดีโอ

  // ฉากเปิดหน้าแรก และฉากของแต่ละประเภทงาน
  // frames = 3 รูปที่โทนเดียวกัน (คอมโชว์เรียงกัน 3 รูป มือถือตัดสลับทีละรูป)
  opening: ["train/08", "train/01", "train/02"],
  types: [
    { id: "graduation", label: "รับปริญญา", frames: ["grad-steps/15", "grad-steps/13", "grad-steps/01"], from: 1500 },
    { id: "couple", label: "รูปคู่", frames: ["paifang/10", "paifang/04", "paifang/06"], from: 1500 },
    { id: "gown", label: "รับกาวน์", frames: ["gown/01", "gown/02", "gown/07"], from: 1500 },
    { id: "cap", label: "รับหมวกพยาบาล", frames: ["cap-bcn/15", "cap-bcn/03", "cap-bcn/05"], from: 4500 },
    { id: "family", label: "ครอบครัว", frames: ["family-home/03", "family-hug/01", "family-home/01"], from: 1500 },
    { id: "profile", label: "โปรไฟล์และพอร์ตโฟลิโอ", frames: ["uniform-grass/04", "uniform-grass/06", "uniform-grass/03"], from: 1500 },
    { id: "video", label: "วิดีโอ", frames: ["../video/ngai-kritsana", "../video/ngai-sinrak", "../video/ngai-amarapiprai"], from: 1500 }
  ],

  // 1 บรรทัด = 1 งาน
  albums: [
    { id: "snaps-grad-steps", type: "graduation", title: "นอกรอบรับปริญญา มจร.", folder: "grad-steps", photos: 17, frames: [15, 13, 1], ig: "https://www.instagram.com/snaps_dash/p/DgFDU0TkUAU/" },
    { id: "snaps-grad-motion", type: "graduation", title: "นอกรอบรับปริญญา ม.วลัยลักษณ์", folder: "grad-motion", photos: 15, frames: [15, 1, 2], ig: "https://www.instagram.com/snaps_dash/p/DfrJF-emXb3/" },
    { id: "snaps-train-story", type: "couple", title: "รูปคู่ นครศรีธรรมราช", folder: "train", photos: 11, frames: [8, 1, 2], ig: "https://www.instagram.com/snaps_dash/p/DbnM7d8kf_o/" },
    { id: "thatlove-midnight-paifang", type: "couple", title: "รูปคู่ กลางคืน", folder: "paifang", photos: 13, frames: [10, 4, 6], ig: "https://www.instagram.com/snaps_dash/p/DdyQvNkGTCP/" },
    { id: "thatlove-uniform", type: "couple", title: "รูปคู่ ชุดนักศึกษา", folder: "couple-uniform", photos: 7, frames: [7, 4, 3], ig: "https://www.instagram.com/snaps_dash/p/Dg7hplckVCz/" },
    { id: "snaps-colonial-meadow", type: "couple", title: "รูปคู่ ชุดนักเรียน", folder: "colonial", photos: 10, frames: [4, 1, 8], ig: "https://www.instagram.com/snaps_dash/p/DZDCNtdGfw3/" },
    { id: "thatlove-story-wu", type: "couple", title: "รูปคู่ ม.วลัยลักษณ์", folder: "backlit", photos: 20, frames: [8, 5, 13], ig: "https://www.instagram.com/snaps_dash/p/DelaZ6nkepM/" },
    { id: "snaps-corridor-portrait", type: "gown", title: "รับกาวน์ เดี่ยว 2", folder: "gown", photos: 15, frames: [1, 2, 7], ig: "https://www.instagram.com/snaps_dash/p/Df0-cq6Gd5A/" },
    { id: "snaps-portrait-wu", type: "gown", title: "รับกาวน์ เดี่ยว 1", folder: "portrait-wu", photos: 20, frames: [2, 1, 3], ig: "https://www.instagram.com/snaps_dash/p/DhNCYCYkdlC/" },
    { id: "snaps-friends-lake", type: "gown", title: "รับกาวน์ กลุ่มเพื่อน", folder: "friends-lake", photos: 13, frames: [3, 2, 4], ig: "https://www.instagram.com/snaps_dash/p/DhMd_e7ESr4/" },
    { id: "snaps-gown-day", type: "gown", title: "รับกาวน์ วันแสดงความยินดี", folder: "candid-day", photos: 5, frames: [3, 1, 5], ig: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/" },
    { id: "snaps-family-home", type: "gown", title: "รับกาวน์ กับครอบครัว", folder: "family-home", photos: 4, frames: [3, 1, 2], ig: "https://www.instagram.com/snaps_dash/p/Dfy1hPmCcl7/" },
    { id: "snaps-bcn-songkhla", type: "cap", title: "รับหมวกพยาบาล BCN สงขลา", folder: "cap-bcn", photos: 15, frames: [15, 3, 5], ig: "https://www.instagram.com/snaps_dash/p/DcqG8SsESj_/" },
    { id: "snaps-family-hug", type: "family", title: "ครอบครัว", folder: "family-hug", photos: 2, frames: [1, 2], ig: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/" },
    { id: "snaps-uniform-grass", type: "profile", title: "โปรไฟล์ ชุดนักศึกษา 2", folder: "uniform-grass", photos: 6, frames: [4, 6, 3], ig: "https://www.instagram.com/snaps_dash/p/DhMuMs0ER-B/" },
    { id: "snaps-freshy", type: "profile", title: "โปรไฟล์ ชุดนักศึกษา 1", folder: "uniform-freshy", photos: 12, frames: [5, 1, 4], ig: "https://www.instagram.com/snaps_dash/p/DhNW2CfFr1J/" },
    { id: "snaps-solo-bokeh", type: "profile", title: "พอร์ตโฟลิโอ", folder: "portfolio", photos: 7, frames: [5, 2, 6], ig: "https://www.instagram.com/snaps_dash/p/DOVSGjAEQ_O/" },
    { id: "ngai-amarapiprai", type: "video", title: "อัมราภิไพร์", video: "assets/videos/ngai-amarapiprai.mp4", cover: "assets/images/video/ngai-amarapiprai.jpg", ig: "https://www.instagram.com/ngai_stu/reel/DgLzC2uuX22/" },
    { id: "ngai-kritsana", type: "video", title: "กฤษณสมุทรบดินทร์", video: "assets/videos/ngai-kritsana.mp4", cover: "assets/images/video/ngai-kritsana.jpg", ig: "https://www.instagram.com/ngai_stu/reel/DgOliUGOH-y/" },
    { id: "ngai-suriyan", type: "video", title: "สุริยันพรมแสงอัคนี", video: "assets/videos/ngai-suriyan.mp4", cover: "assets/images/video/ngai-suriyan.jpg", ig: "https://www.instagram.com/ngai_stu/reel/DgKUoi_t5lD/" },
    { id: "ngai-sinrak", type: "video", title: "ง่าย ง่าย", video: "assets/videos/ngai-sinrak.mp4", cover: "assets/images/video/ngai-sinrak.jpg", ig: "https://www.instagram.com/ngai_stu/reel/DgSBJz_P0Mv/" }
  ],

  // หน้าราคา (label = ชื่องาน, options = แต่ละช่วงเวลา)
  //  from = แสดงคำว่า "เริ่มต้น", to = ราคาสูงสุดของช่วง
  prices: [
    {
      id: "cap", label: "รับหมวกพยาบาล",
      options: [
        { label: "ครึ่งวัน (4 ชั่วโมง)", price: 4500 },
        { label: "ครึ่งวัน (4–6 ชั่วโมง)", price: 4500, to: 6000 }
      ]
    },
    {
      id: "grad-day", label: "รับปริญญา วันจริง",
      options: [
        { label: "3 ชั่วโมง", price: 4500 },
        { label: "ครึ่งวัน (4 ชั่วโมง)", price: 5000, from: true },
        { label: "เต็มวัน (8 ชั่วโมง)", price: 6500, from: true }
      ]
    },
    {
      id: "grad-extra", label: "รับปริญญา นอกรอบ",
      options: [
        { label: "1 ชั่วโมง", price: 1500 },
        { label: "2 ชั่วโมง", price: 3000 },
        { label: "3 ชั่วโมง", price: 4000 },
        { label: "ครึ่งวัน (4 ชั่วโมง)", price: 4500 }
      ]
    },
    {
      id: "gown", label: "รับกาวน์ / รับเสื้อ",
      options: [
        { label: "นอกรอบ 1 ชั่วโมง", price: 1500 },
        { label: "นอกรอบ 2 ชั่วโมง", price: 3000 },
        { label: "ครึ่งวัน (4 ชั่วโมง)", price: 4500 }
      ]
    },
    {
      id: "portfolio", label: "พอร์ตโฟลิโอ / โปรไฟล์",
      options: [
        { label: "1 ชั่วโมง", price: 1500 },
        { label: "2 ชั่วโมง", price: 2800 },
        { label: "ครึ่งวัน (4 ชั่วโมง)", price: 4500 }
      ]
    },
    {
      id: "couple-family", label: "รูปคู่ / ครอบครัว",
      options: [
        { label: "1 ชั่วโมง", price: 1500 },
        { label: "2 ชั่วโมง", price: 2800 },
        { label: "ครึ่งวัน (4 ชั่วโมง)", price: 4500 }
      ]
    },
    {
      id: "video", label: "วิดีโอ",
      options: [
        { label: "คลิปสั้น", price: 1500, from: true },
        { label: "อีเวนต์ / ไฮไลต์พร้อมทีม", price: 4500, from: true }
      ]
    }
  ]
};
