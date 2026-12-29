// ==========================================
// การตั้งค่าระบบ (Configuration)
// ==========================================

const CONFIG = {
  // 1. นำ LIFF ID จาก LINE Developers (Channel: LINE Login > LIFF) มาใส่ที่นี่
  LIFF_ID: "2011816065-ZxPGoNdk",

  // 2. นำ Web App URL ที่ได้จากการ Deploy Google Apps Script มาใส่ที่นี่
  // ตัวอย่าง: "https://script.google.com/macros/s/AKfycb.../exec"
  API_URL: "https://script.google.com/macros/s/AKfycbxLzO4BqkWuiMP3rSFvcZNjQ3Ai2Exr5b43X0hvQ43ZGhy-395UOhbmC3orTYjyJ6B2/exec",

  // ชื่อร้าน
  SHOP_NAME: "[ศูนย์บริการ]แพทย์แผนไทย เทศบาลเมืองกำแพงเพชร",

  // ช่วงเวลานัดหมายล่วงหน้าสูงสุด (วัน)
  MAX_ADVANCE_DAYS: 30,

  // รหัส PIN สำหรับเข้าหน้าแอดมิน (admin.html) ค่าเริ่มต้น: 8888
  ADMIN_PIN: "8888",

  // ข้อมูล 2 ศูนย์บริการและลิงก์ Google Maps (GPS)
  CENTERS: {
    THAI_MED: {
      id: "THAI_MED",
      name: "ศูนย์แพทย์แผนไทย",
      map_url: "https://maps.app.goo.gl/eniZXZFf9swfq3YT9"
    },
    ELDERLY: {
      id: "ELDERLY",
      name: "ศูนย์ผู้สูงอายุ",
      map_url: "https://maps.app.goo.gl/w2V4sBR8MUbiMew99"
    }
  }
};
