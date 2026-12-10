/**
 * AI Kickoff — Hamster Hub Event Configuration
 * Edit values below to update links, schedule, or add Proof / FAQ / Video Clip later.
 */
window.KICKOFF_DATA = {
  brand: 'Hamster Hub',
  courseName: 'AI Kickoff',
  url: 'https://hamsterhub.co/kickoff',
  price: 'Free',
  priceThai: 'ฟรี! ไม่มีค่าใช้จ่าย',
  date: '18 ธันวาคม 2569',
  shortDate: '18 ธ.ค. 2569',
  time: '19:00 – 21:00 น.',
  fullTimeRange: '18:30 – 21:30 น.',
  platform: 'Discord',
  workMode: 'งานเดี่ยว',
  trackLabel: '1 สายหลัก · ครบจบในคืนเดียว',

  // Core Message
  coreMessageMain: 'ใช้ AI เป็นใน 2 ชั่วโมง',
  coreMessageGift: 'ของขวัญวันปีใหม่ ให้เด็กไทยทุกคน',
  coreSubtext:
    'ฝึกจินตนาการและการเล่าเรื่อง สร้างนิทาน 1 เรื่องครบทั้งรูปภาพและเสียงพากย์ด้วย AI ในกิจกรรมออนไลน์สุดสนุกบน Discord',

  // Replace with your real Discord invite or registration form URL when ready
  registerUrl: 'https://hamsterhub.co/kickoff',
  discordInviteUrl: 'https://discord.gg/hamsterhub',

  // Optional future assets (set url to enable buttons automatically)
  introClipUrl: '', // 1-minute intro video URL (when available)

  // 11. Engine / Content
  contents: [
    {
      icon: '✨',
      tone: 'blue',
      title: 'ฝึกจินตนาการและการเล่าเรื่อง',
      desc: 'ปูพื้นฐานการคิดโครงเรื่องและการสื่อสารไอเดียให้น่าติดตามแบบมือโปร',
    },
    {
      icon: '📖',
      tone: 'violet',
      title: 'สร้างนิทาน 1 เรื่อง ทั้งรูปภาพและเสียงพากย์ด้วย AI',
      desc: 'ลงมือสร้างสรรค์ครบจบในงานเดียว ตั้งแต่ภาพประกอบ คำบรรยาย ไปจนถึงเสียงพากย์',
    },
    {
      icon: '🏆',
      tone: 'berry',
      title: 'แข่งขันหางานที่เล่าเรื่องได้ดีที่สุด',
      desc: 'ประชันไอเดียการเล่าเรื่องสุดสร้างสรรค์ พร้อมรับคำแนะนำจากพี่ๆ แบบเป็นกันเอง',
    },
    {
      icon: '🌟',
      tone: 'gold',
      title: 'Lucky Prize บัตรสอยดาว',
      desc: 'ลุ้นรับบัตรสอยดาวสุดพิเศษ สำหรับนำไปใช้ร่วมสนุกในกิจกรรมวันปีใหม่ของ Hamster Hub',
    },
  ],

  // 13. Day by Day Timeline (styled after the Hamster Hub December Timeline poster)
  schedule: [
    {
      time: '18.30 – 19.00',
      tag: 'Check-in',
      title: 'เตรียมตัว ลงทะเบียนกิจกรรม',
      desc: 'เข้าห้อง Discord เช็กชื่อ เตรียมอุปกรณ์ให้พร้อมก่อนเริ่มความสนุก',
      tone: 'blue',
    },
    {
      time: '19.00 – 19.20',
      tag: 'Ice Breaking',
      title: 'กิจกรรมสันทนาการ',
      desc: 'ละลายพฤติกรรม ทำความรู้จักเพื่อนใหม่และพี่ๆ ทีมงานผ่านเกมสนุกๆ',
      tone: 'blue',
    },
    {
      time: '19.40 – 20.00',
      tag: 'Workshop 1',
      title: 'สร้างสรรค์ภาพและคำบรรยายด้วย AI',
      desc: 'เรียนรู้การเขียน Prompt และใช้เครื่องมือ AI สร้างภาพประกอบนิทานให้น่าดึงดูด',
      tone: 'violet',
    },
    {
      time: '20.00 – 20.20',
      tag: 'Workshop 2',
      title: 'สร้างเสียงบรรยาย (Voiceover) ด้วย AI',
      desc: 'เติมชีวิตให้นิทานด้วยเสียงพากย์จาก AI ให้เล่าเรื่องได้สนุกเหมือนสื่อโซเชียล',
      tone: 'violet',
    },
    {
      time: '20.20 – 20.50',
      tag: 'Create',
      title: 'สร้างสรรค์เรื่องราวในแบบของตัวเอง',
      desc: 'ลงมือทำนิทานเดี่ยวของตัวเอง 1 เรื่องเต็ม โดยมีพี่ๆ คอยช่วยจับมือทำตลอดช่วง',
      tone: 'berry',
    },
    {
      time: '20.50 – 21.10',
      tag: 'Wrap-up',
      title: 'สรุปภาพรวมและปิดกิจกรรมหลัก',
      desc: 'รวบรวมผลงาน สรุปทักษะ AI ที่ได้เรียนรู้ และแนวทางนำไปต่อยอดสร้างพอร์ต',
      tone: 'blue',
    },
    {
      time: '21.10 – 21.30',
      tag: 'Award & Q&A',
      title: 'ประกาศรางวัล และช่วงถาม-ตอบกับพี่ๆ',
      desc: 'ประกาศผู้ชนะการเล่าเรื่อง จับรางวัลบัตรสอยดาว Lucky Prize และคุยเล่นถาม-ตอบ',
      tone: 'berry',
    },
  ],

  // 14. For What's
  benefits: [
    {
      badge: '01',
      tone: 'blue',
      title: 'พื้นฐานการใช้ AI',
      desc: 'เริ่มต้นใช้เครื่องมือ AI ได้จริงใน 2 ชั่วโมง แม้ไม่เคยมีพื้นฐานมาก่อน',
    },
    {
      badge: '02',
      tone: 'violet',
      title: 'วิธีใช้ AI สร้างสื่อ เหมือนในโซเชียล',
      desc: 'รู้ขั้นตอนสร้างทั้งภาพ บทบรรยาย และเสียงพากย์สไตล์คอนเทนต์ยุคใหม่',
    },
    {
      badge: '03',
      tone: 'berry',
      title: 'ผลงานเอาไปใส่พอร์ตได้',
      desc: 'จบกิจกรรมพร้อมผลงานนิทาน AI ชิ้นจริงของตัวเองสำหรับต่อยอดใส่ Portfolio',
    },
    {
      badge: '04',
      tone: 'gold',
      title: 'ลุ้นบัตรสอยดาวกิจกรรมปีใหม่',
      desc: 'สิทธิ์ลุ้นรับ Lucky Prize บัตรสอยดาวไปใช้สนุกต่อในกิจกรรมวันปีใหม่',
    },
  ],

  // 15. วิธีเรียน และบรรยากาศ
  atmosphere: [
    {
      icon: '🎮',
      title: 'เรียนสนุกด้วยเกม พี่ๆ ใจดี สอนแบบจับมือทำ',
      desc: 'ไม่เครียด ไม่ใช่การนั่งฟังบรรยายน่าเบื่อ มีเกมสลับเวิร์กชอปและพี่เลี้ยงคอยช่วยทีละขั้น',
    },
    {
      icon: '🤝',
      title: 'สภาพแวดล้อมดี เรียนรู้ไปพร้อมกับเพื่อน',
      desc: 'สังคมการเรียนรู้อบอุ่นบน Discord ได้แลกเปลี่ยนไอเดียและสร้างผลงานไปพร้อมกับเพื่อนวัยเดียวกัน',
    },
    {
      icon: '🧑‍💻',
      title: 'งานเดี่ยว ทำตามจังหวะของตัวเองได้เต็มที่',
      desc: 'ทุกคนได้ลงมือทำจริงด้วยตัวเอง 100% ปล่อยจินตนาการได้เต็มที่และได้ผลงานเป็นของตัวเอง',
    },
  ],
};
