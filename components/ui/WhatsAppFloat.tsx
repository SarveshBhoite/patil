"use client";

import { WhatsappIcon } from "@/components/ui/SocialIcons";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/917030265985?text=Hi%20ELEVATE05%2C%20I%20would%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ELEVATE05 on WhatsApp"
      title="Chat on WhatsApp (+91 7030265985)"
      className="fixed bottom-6 right-6 z-[990] w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.45)] hover:scale-110 hover:shadow-[0_12px_36px_rgba(37,211,102,0.65)] transition-all duration-300 border border-white/20"
    >
      <WhatsappIcon className="w-7 h-7" />
    </a>
  );
}
