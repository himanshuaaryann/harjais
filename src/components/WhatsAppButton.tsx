import { MessageCircle } from "lucide-react";
import { BRAND } from "../data/content";

export default function WhatsAppButton() {
  return (
    <a
      href={BRAND.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#1f1f1d] text-[#f4efe6] shadow-lg shadow-black/40 ring-1 ring-[var(--color-line)] transition-transform hover:scale-105 md:hidden"
    >
      <MessageCircle size={20} strokeWidth={1.5} />
    </a>
  );
}
