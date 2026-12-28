import React from "react";
import type { Metadata } from "next";
import PrivacyPageContent from "@/components/pages/PrivacyPageContent";

export const metadata: Metadata = {
  title: "ประกาศความเป็นส่วนตัว | บริษัท เคพีอาร์ แอคเคาน์ติ้ง จำกัด",
  description: "เว็บไซต์ KPR ACCOUNTING เก็บข้อมูลอะไร ใช้ทำอะไร เก็บนานแค่ไหน และคุณมีสิทธิอะไรบ้างตาม PDPA",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyPageContent />;
}
