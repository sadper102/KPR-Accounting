import { SITE_CONFIG } from "@/lib/constants";
import type { Language } from "@/lib/translations";

interface PrivacyNotice {
  badge: string;
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; paragraphs?: string[]; items?: string[] }[];
}

export const PRIVACY_NOTICE: Record<Language, PrivacyNotice> = {
  th: {
    badge: "PRIVACY — ความเป็นส่วนตัว",
    title: "ประกาศความเป็นส่วนตัว",
    description: "เว็บไซต์นี้เก็บข้อมูลอะไร ใช้ทำอะไร และคุณมีสิทธิอะไรบ้าง ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
    updated: "ปรับปรุงล่าสุด 25 ธันวาคม 2569",
    sections: [
      {
        heading: "1. ใครเป็นผู้ดูแลข้อมูล",
        paragraphs: [
          `${SITE_CONFIG.companyName} (“เรา”) เป็นผู้ควบคุมข้อมูลส่วนบุคคลที่เก็บผ่านเว็บไซต์ kpraccount.com`,
          "ประกาศนี้ใช้กับเว็บไซต์นี้เท่านั้น ไม่รวมระบบลูกค้า 50 ทวิ และเอกสารที่ลูกค้าส่งให้เราทำบัญชี ซึ่งเป็นไปตามสัญญาบริการ",
        ],
      },
      {
        heading: "2. ข้อมูลที่เก็บ และใช้ทำอะไร",
        items: [
          "ข้อมูลที่คุณกรอกในแบบฟอร์ม ได้แก่ ชื่อ เบอร์โทร อีเมล บริการที่สนใจ และข้อความ ใช้เพื่อติดต่อกลับ ให้คำปรึกษา และเสนอราคาตามที่คุณขอ ต้องมีชื่อและเบอร์โทร ถ้าไม่ให้ เราจะติดต่อกลับไม่ได้",
          "ข้อมูลทางเทคนิค เช่น หมายเลข IP และเวลาที่ใช้งาน ใช้เพื่อให้เว็บไซต์ทำงาน ป้องกันสแปม และรักษาความปลอดภัย ซึ่งเป็นประโยชน์โดยชอบด้วยกฎหมายของเรา",
          "ข้อมูลการใช้เว็บไซต์ เช่น หน้าที่เปิด ช่องทางที่เข้ามา และการกดปุ่มโทรหรือ LINE ใช้เพื่อปรับปรุงเว็บไซต์และวัดผลโฆษณา เก็บเมื่อคุณกดยอมรับคุกกี้เท่านั้น",
        ],
        paragraphs: ["กรุณาอย่าส่งเลขบัตรประชาชน รหัสผ่าน หรือข้อมูลอ่อนไหวผ่านแบบฟอร์ม"],
      },
      {
        heading: "3. คุกกี้",
        items: [
          "ข้อมูลที่จำเป็น: เบราว์เซอร์ของคุณจำภาษาที่เลือกและตัวเลือกเรื่องคุกกี้",
          "คุกกี้วิเคราะห์และวัดผลโฆษณาของ Google (ชื่อขึ้นต้นด้วย _ga หรือ _gcl): ทำงานเมื่อคุณกดยอมรับเท่านั้น และมีอายุไม่เกิน 2 ปี",
        ],
        paragraphs: [
          "คุณเปลี่ยนใจได้ทุกเมื่อโดยกด “ตั้งค่าคุกกี้” ที่ท้ายหน้าเว็บ ถ้าไม่ยอมรับ คุณยังใช้เว็บไซต์ได้ตามปกติ",
        ],
      },
      {
        heading: "4. ใครได้รับข้อมูลบ้าง",
        items: [
          "ทีมงานของเราที่ดูแลเรื่องที่คุณติดต่อ",
          "ผู้ให้บริการระบบ ได้แก่ Vercel (โฮสต์เว็บไซต์) และ Hostinger (อีเมล)",
          "Google เมื่อคุณยอมรับคุกกี้",
          "หน่วยงานรัฐ เมื่อกฎหมายกำหนด",
        ],
        paragraphs: [
          "ผู้ให้บริการเหล่านี้อาจเก็บข้อมูลในต่างประเทศ เราไม่ขายข้อมูลของคุณ",
          "ถ้าคุณติดต่อเราทาง LINE หรือ Facebook ข้อมูลในแอปนั้นเป็นไปตามนโยบายของผู้ให้บริการด้วย",
        ],
      },
      {
        heading: "5. เก็บไว้นานแค่ไหน",
        items: [
          "ข้อมูลจากแบบฟอร์ม: ไม่เกิน 1 ปีนับจากการติดต่อครั้งล่าสุด ถ้าคุณเป็นลูกค้าของเรา จะเก็บตามสัญญาและระยะเวลาที่กฎหมายกำหนด",
          "ข้อมูลการใช้เว็บไซต์รายบุคคลใน Google Analytics: ไม่เกิน 14 เดือน",
        ],
      },
      {
        heading: "6. สิทธิของคุณ",
        paragraphs: [
          "คุณขอดูหรือขอสำเนาข้อมูล ขอแก้ไข ขอลบ ขอระงับการใช้ ขอคัดค้าน ขอให้โอนข้อมูล และถอนความยินยอมได้ตามที่กฎหมายกำหนด การถอนความยินยอมไม่กระทบสิ่งที่ทำไปแล้วก่อนหน้านั้น",
          "ถ้าเห็นว่าเราไม่ปฏิบัติตามกฎหมาย คุณร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) ได้",
        ],
      },
      {
        heading: "7. ติดต่อเรา",
        items: [
          `อีเมล ${SITE_CONFIG.email}`,
          `โทร ${SITE_CONFIG.phone}`,
          `ที่อยู่ ${SITE_CONFIG.address}`,
        ],
      },
    ],
  },
  en: {
    badge: "PRIVACY",
    title: "Privacy Notice",
    description: "What this website collects, what we use it for, and your rights under Thailand's Personal Data Protection Act B.E. 2562 (PDPA).",
    updated: "Last updated 25 December 2026",
    sections: [
      {
        heading: "1. Who is responsible for your data",
        paragraphs: [
          `${SITE_CONFIG.companyNameEn} (“we”) is the data controller for personal data collected through kpraccount.com.`,
          "This notice covers this website only. It does not cover the 50 Tawi client system or documents that clients send us for accounting work, which are governed by the service agreement.",
        ],
      },
      {
        heading: "2. What we collect and why",
        items: [
          "Details you enter in the form: name, phone number, email, the service you are interested in and your message. We use them to reply, advise and prepare a quote at your request. A name and phone number are required, as we cannot contact you without them.",
          "Technical data such as IP address and time of use. We use it to run the website, block spam and keep the site secure, which is our legitimate interest.",
          "Website usage such as pages viewed, how you reached us, and taps on the phone or LINE buttons. We use it to improve the website and measure our ads. We collect it only if you accept cookies.",
        ],
        paragraphs: ["Please do not send ID card numbers, passwords or sensitive data through the form."],
      },
      {
        heading: "3. Cookies",
        items: [
          "Necessary storage: your browser remembers your language and your cookie choice.",
          "Google analytics and ad measurement cookies (names starting with _ga or _gcl): used only if you accept, and kept for up to 2 years.",
        ],
        paragraphs: [
          "You can change your mind at any time with “Cookie settings” at the bottom of the page. The website works normally if you decline.",
        ],
      },
      {
        heading: "4. Who receives your data",
        items: [
          "Members of our team who handle your enquiry",
          "Our system providers: Vercel (website hosting) and Hostinger (email)",
          "Google, if you accept cookies",
          "Government agencies, where the law requires it",
        ],
        paragraphs: [
          "These providers may store data outside Thailand. We do not sell your data.",
          "If you contact us on LINE or Facebook, that provider's own policy also applies.",
        ],
      },
      {
        heading: "5. How long we keep it",
        items: [
          "Form details: up to 1 year after our last contact. If you become a client, we keep them for the period set by the agreement and the law.",
          "Individual website usage data in Google Analytics: up to 14 months.",
        ],
      },
      {
        heading: "6. Your rights",
        paragraphs: [
          "As the law allows, you may ask to see or copy your data, correct it, delete it, restrict its use, object to its use or transfer it, and you may withdraw consent. Withdrawing consent does not affect what was done before.",
          "If you believe we have not followed the law, you may complain to Thailand's Personal Data Protection Committee (PDPC).",
        ],
      },
      {
        heading: "7. Contact us",
        items: [
          `Email ${SITE_CONFIG.email}`,
          `Phone ${SITE_CONFIG.phone}`,
          "Address 735/1 Building A, Room A147-148, 1st Fl., Srinakarin Rd., Phatthanakan, Suan Luang, Bangkok 10250",
        ],
      },
    ],
  },
};
