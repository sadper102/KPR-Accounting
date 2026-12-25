import React from "react";
import type { Metadata } from "next";
import AboutPageContent from "@/components/pages/AboutPageContent";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา | บริษัท เคพีอาร์ แอคเคาน์ติ้ง จำกัด",
  description:
    "รู้จัก KPR ACCOUNTING สำนักงานบัญชีย่านศรีนครินทร์ ดูแลโดยทีมที่มีประสบการณ์บัญชีกว่า 20 ปี",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
