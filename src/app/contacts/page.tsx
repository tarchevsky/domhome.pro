import type { Metadata } from "next";
import { ContactsClient } from "@/components/ContactsClient";
import { SITE_URL } from "@/data/projects";

export const metadata: Metadata = {
  title: "Контакты архитектурной мастерской ДОМЪ — Москва",
  description:
    "Телефоны, почта, Telegram, WhatsApp и MAX мастерской ДОМЪ. Свяжитесь с мастерской, чтобы обсудить интерьер, художественное оформление или мебель.",
  alternates: { canonical: `${SITE_URL}/contacts/` },
  openGraph: {
    url: `${SITE_URL}/contacts/`,
    title: "Контакты архитектурной мастерской ДОМЪ — Москва",
    description:
      "Телефоны, почта, Telegram, WhatsApp и MAX мастерской ДОМЪ. Свяжитесь с мастерской, чтобы обсудить интерьер, художественное оформление или мебель.",
    images: [
      {
        url: `${SITE_URL}/assets/social/apartment-design-1-1536.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Фотография 1 — Проектирование квартир",
      },
    ],
  },
  twitter: {
    title: "Контакты архитектурной мастерской ДОМЪ — Москва",
    description:
      "Телефоны, почта, Telegram, WhatsApp и MAX мастерской ДОМЪ. Свяжитесь с мастерской, чтобы обсудить интерьер, художественное оформление или мебель.",
    images: [
      {
        url: `${SITE_URL}/assets/social/apartment-design-1-1536.jpg`,
        alt: "Фотография 1 — Проектирование квартир",
      },
    ],
  },
};

export default function ContactsPage() {
  return <ContactsClient />;
}
