import {
  ArrowRight,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

export default function MobileCtaBar() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  const phoneHref = `tel:${siteConfig.phoneHref}`;

  return (
    <div
      className="
        fixed
        inset-x-0
        bottom-0
        z-[100]
        grid
        grid-cols-3
        border-t
        border-white/10
        bg-[#090909]/95
        backdrop-blur-xl
        lg:hidden
      "
    >
      {/* CALL */}

      <a
        href={phoneHref}
        className="
          flex
          min-h-[64px]
          flex-col
          items-center
          justify-center
          gap-1.5
          border-r
          border-white/10
          text-white/65
          transition
          hover:text-white
        "
      >
        <Phone size={17} strokeWidth={1.8} />

        <span className="text-[9px] font-bold uppercase tracking-[0.12em]">
          Call
        </span>
      </a>

      {/* WHATSAPP */}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex
          min-h-[64px]
          flex-col
          items-center
          justify-center
          gap-1.5
          border-r
          border-white/10
          text-white/65
          transition
          hover:text-white
        "
      >
        <MessageCircle size={17} strokeWidth={1.8} />

        <span className="text-[9px] font-bold uppercase tracking-[0.12em]">
          WhatsApp
        </span>
      </a>

      {/* BOOK */}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex
          min-h-[64px]
          flex-col
          items-center
          justify-center
          gap-1.5
          bg-[#ff3b24]
          text-white
          transition
          hover:bg-[#ff4932]
        "
      >
        <ArrowRight size={17} strokeWidth={1.8} />

        <span className="text-[9px] font-bold uppercase tracking-[0.12em]">
          Book Trial
        </span>
      </a>
    </div>
  );
}