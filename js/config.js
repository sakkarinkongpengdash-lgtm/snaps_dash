/*
 * ข้อมูลทั้งเว็บอยู่ไฟล์นี้ไฟล์เดียว
 *
 * เพิ่มงานใหม่
 *   1. วางรูปใน assets/images/albums/<ชื่อโฟลเดอร์>/ ชื่อ 01.jpg, 02.jpg, ...
 *   2. เพิ่ม 1 บรรทัดใน albums ด้านล่าง (บรรทัดบนสุดแสดงก่อน, coverPhoto = เลขรูปปก เลือกรูปสว่าง)
 *   3. รัน python3 tools/sizes.py เพื่ออัปเดตขนาดรูป (ไม่รันก็ใช้ได้ แต่หน้าจะขยับตอนโหลด)
 */
window.SITE = {
  booking: "https://snaps-dash.vercel.app/calendar",
  line: "https://line.me/ti/p/eNgwpdgii_",

  // ประเภทงาน (เรียงตามที่แสดงบนหน้าแรก)
  // photo เลือกเฉพาะรูปโทนสว่าง หน้าแรกจะได้เข้ากันทั้งหน้า
  types: [
    { id: "graduation", label: "รับปริญญา", photo: "grad-motion/02", focus: "50% 45%", from: 1500 },
    { id: "gown", label: "รับกาวน์", photo: "gown/06", focus: "50% 30%", from: 1500 },
    { id: "cap", label: "รับหมวกพยาบาล", photo: "cap-bcn/04", focus: "50% 60%", from: 4500 },
    { id: "couple", label: "รูปคู่", photo: "backlit/13", focus: "50% 60%", from: 1500 },
    { id: "profile", label: "โปรไฟล์ / พอร์ต", photo: "uniform-freshy/01", focus: "50% 30%", from: 1500 },
    { id: "family", label: "ครอบครัว", photo: "family-hug/01", focus: "50% 30%", from: 1500 },
    { id: "video", label: "วิดีโอ", from: 1500 }
  ],

  // 1 บรรทัด = 1 งาน
  albums: [
    { id: "snaps-grad-motion", type: "graduation", title: "นอกรอบรับปริญญา ม.วลัยลักษณ์", folder: "grad-motion", photos: 15, coverPhoto: 15, focus: "center 22%", ig: "https://www.instagram.com/snaps_dash/p/DfrJF-emXb3/" },
    { id: "snaps-grad-steps", type: "graduation", title: "นอกรอบรับปริญญา มจร.", folder: "grad-steps", photos: 17, coverPhoto: 12, focus: "50% 60%", ig: "https://www.instagram.com/snaps_dash/p/DgFDU0TkUAU/" },
    { id: "snaps-corridor-portrait", type: "gown", title: "รับกาวน์ เดี่ยว 2", folder: "gown", photos: 15, coverPhoto: 6, focus: "50% 25%", ig: "https://www.instagram.com/snaps_dash/p/Df0-cq6Gd5A/" },
    { id: "snaps-portrait-wu", type: "gown", title: "รับกาวน์ เดี่ยว 1", folder: "portrait-wu", photos: 20, coverPhoto: 19, focus: "center 18%", ig: "https://www.instagram.com/snaps_dash/p/DhNCYCYkdlC/" },
    { id: "snaps-gown-day", type: "gown", title: "รับกาวน์ วันแสดงความยินดี", folder: "candid-day", photos: 5, coverPhoto: 5, focus: "center 18%", ig: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/" },
    { id: "snaps-friends-lake", type: "gown", title: "รับกาวน์ กลุ่มเพื่อน", folder: "friends-lake", photos: 13, coverPhoto: 4, focus: "50% 75%", ig: "https://www.instagram.com/snaps_dash/p/DhMd_e7ESr4/" },
    { id: "snaps-family-home", type: "gown", title: "รับกาวน์ กับครอบครัว", folder: "family-home", photos: 4, coverPhoto: 1, focus: "center 20%", ig: "https://www.instagram.com/snaps_dash/p/Dfy1hPmCcl7/" },
    { id: "snaps-bcn-songkhla", type: "cap", title: "รับหมวกพยาบาล BCN สงขลา", folder: "cap-bcn", photos: 15, coverPhoto: 4, focus: "center 18%", ig: "https://www.instagram.com/snaps_dash/p/DcqG8SsESj_/" },
    { id: "thatlove-story-wu", type: "couple", title: "รูปคู่ ม.วลัยลักษณ์", folder: "backlit", photos: 20, coverPhoto: 13, focus: "50% 60%", ig: "https://www.instagram.com/snaps_dash/p/DelaZ6nkepM/" },
    { id: "snaps-colonial-meadow", type: "couple", title: "รูปคู่ ชุดนักเรียน", folder: "colonial", photos: 10, coverPhoto: 9, focus: "center 22%", ig: "https://www.instagram.com/snaps_dash/p/DZDCNtdGfw3/" },
    { id: "snaps-train-story", type: "couple", title: "รูปคู่ นครศรีธรรมราช", folder: "train", photos: 11, coverPhoto: 6, focus: "center 25%", ig: "https://www.instagram.com/snaps_dash/p/DbnM7d8kf_o/" },
    { id: "thatlove-uniform", type: "couple", title: "รูปคู่ ชุดนักศึกษา", folder: "couple-uniform", photos: 7, coverPhoto: 4, focus: "center 25%", ig: "https://www.instagram.com/snaps_dash/p/Dg7hplckVCz/" },
    { id: "thatlove-midnight-paifang", type: "couple", title: "รูปคู่ กลางคืน", folder: "paifang", photos: 13, coverPhoto: 3, focus: "center center", ig: "https://www.instagram.com/snaps_dash/p/DdyQvNkGTCP/" },
    { id: "snaps-freshy", type: "profile", title: "โปรไฟล์ ชุดนักศึกษา 1", folder: "uniform-freshy", photos: 12, coverPhoto: 1, focus: "center 18%", ig: "https://www.instagram.com/snaps_dash/p/DhNW2CfFr1J/" },
    { id: "snaps-solo-bokeh", type: "profile", title: "พอร์ตโฟลิโอ", folder: "portfolio", photos: 7, coverPhoto: 1, focus: "center 18%", ig: "https://www.instagram.com/snaps_dash/p/DOVSGjAEQ_O/" },
    { id: "snaps-uniform-grass", type: "profile", title: "โปรไฟล์ ชุดนักศึกษา 2", folder: "uniform-grass", photos: 6, coverPhoto: 2, focus: "center 18%", ig: "https://www.instagram.com/snaps_dash/p/DhMuMs0ER-B/" },
    { id: "snaps-family-hug", type: "family", title: "ครอบครัว", folder: "family-hug", photos: 2, focus: "center 20%", ig: "https://www.instagram.com/snaps_dash/p/DgAkTJpGNJE/" },
    { id: "ngai-amarapiprai", type: "video", title: "อัมราภิไพร์", video: "assets/videos/ngai-amarapiprai.mp4", cover: "assets/images/video/ngai-amarapiprai.jpg", focus: "center top", ig: "https://www.instagram.com/ngai_stu/reel/DgLzC2uuX22/" },
    { id: "ngai-kritsana", type: "video", title: "กฤษณสมุทรบดินทร์", video: "assets/videos/ngai-kritsana.mp4", cover: "assets/images/video/ngai-kritsana.jpg", focus: "center 18%", ig: "https://www.instagram.com/ngai_stu/reel/DgOliUGOH-y/" },
    { id: "ngai-suriyan", type: "video", title: "สุริยันพรมแสงอัคนี", video: "assets/videos/ngai-suriyan.mp4", cover: "assets/images/video/ngai-suriyan.jpg", focus: "center 30%", ig: "https://www.instagram.com/ngai_stu/reel/DgKUoi_t5lD/" },
    { id: "ngai-sinrak", type: "video", title: "ง่าย ง่าย", video: "assets/videos/ngai-sinrak.mp4", cover: "assets/images/video/ngai-sinrak.jpg", focus: "center 36%", ig: "https://www.instagram.com/ngai_stu/reel/DgSBJz_P0Mv/" }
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
