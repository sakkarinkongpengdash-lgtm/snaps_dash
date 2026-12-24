# snapsdash.vercel.app

เว็บพอร์ตของ snaps_dash (แด็ส ศักรินทร์ คงเพ็ง) เป็น HTML/CSS/JS ล้วน ไม่ต้อง build

| หน้า | ไฟล์ |
|---|---|
| หน้าแรก เลือกประเภทงานจากรูป | `index.html` |
| ผลงานทั้งหมด `/work`, ตามประเภท `/work?type=<type>`, อัลบั้ม `/work?job=<id>` | `work.html` |
| ราคา | `pricing.html` |

ข้อมูลทั้งหมด (งาน รูป ราคา ลิงก์) อยู่ใน `js/config.js` วิธีเพิ่มงานเขียนไว้หัวไฟล์

ลิงก์สั้นส่งลูกค้า: `/graduation` `/cap` `/gown` `/couple` `/profile` `/portfolio` `/family` `/video`

push ขึ้น `main` แล้ว Vercel อัปเว็บจริงให้เอง
