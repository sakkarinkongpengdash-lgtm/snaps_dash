# snapsdash.vercel.app

เว็บพอร์ตของ snaps_dash (แด็ส ศักรินทร์ คงเพ็ง) เป็น HTML/CSS/JS ล้วน ไม่ต้อง build

| หน้า | ไฟล์ |
|---|---|
| หน้าแรก เลือกประเภทงาน วิดีโอ ราคา ติดต่อ | `index.html` |
| ผลงานตามประเภท `/<type>`, อัลบั้ม `/job/<id>` | สร้างจาก `work.html` ด้วย `node tools/build.mjs` ห้ามแก้ไฟล์ที่ได้ตรง ๆ |
| ให้ Google อ่าน | `sitemap.xml` (สร้างพร้อมกัน), `robots.txt` |

ข้อมูลทั้งหมด (งาน รูป ราคา ลิงก์) อยู่ใน `js/config.js` วิธีเพิ่มงานเขียนไว้หัวไฟล์

ลิงก์เก่า `/work?type=...` และ `/work?job=...` ยังใช้ได้ (redirect ใน `vercel.json`)

ลิงก์สั้นส่งลูกค้า: `/graduation` `/cap` `/gown` `/couple` `/profile` `/portfolio` `/family` `/video`

push ขึ้น `main` แล้ว Vercel อัปเว็บจริงให้เอง
