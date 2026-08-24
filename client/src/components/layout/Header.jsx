import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import { siteConfig } from "../../config/siteConfig";
import { trackCta } from "../../hooks/useCtaTracking";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/boxing-classes", "Classes"],
  ["/trainers", "Trainers"],
  ["/gallery", "Gallery"],
  ["/reviews", "Reviews"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  /* =========================================================
     CLOSE MOBILE MENU WHEN ROUTE / ESCAPE CHANGES
     ========================================================= */

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  /* =========================================================
     PREVENT BODY SCROLL WHEN MOBILE MENU IS OPEN
     ========================================================= */

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* =========================================================
     CTA TRACKING
     ========================================================= */

  const handleCta = (label) => {
    trackCta(label);
  };

  return (
    <>
      {/* =====================================================
          SKIP LINK
          ===================================================== */}

      <a
        href="#main"
        className="
          fixed
          left-4
          top-4
          z-[999]
          -translate-y-[150%]
          bg-[#ff3b1f]
          px-4
          py-2
          text-sm
          font-bold
          text-black
          transition-transform
          focus:translate-y-0
        "
      >
        Skip to content
      </a>

      {/* =====================================================
          HEADER
          ===================================================== */}

      <header
        className="
          relative
          z-50
          w-full
          border-b
          border-white/[0.08]
          bg-[#0b0b0b]
          text-[#f3efe6]
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[82px]
            w-full
            max-w-7xl
            items-center
            justify-between
            px-5

            sm:px-7

            lg:h-[90px]
            lg:px-8

            xl:px-10
          "
        >
          {/* =================================================
              LOGO / BRAND
              ================================================= */}

          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="
              group
              flex
              min-w-0
              flex-col
              leading-none
              no-underline
            "
            aria-label="Inferno Boxing Club - Home"
          >
            <span
              className="
                font-[Impact,'Arial_Narrow',sans-serif]
                text-[1.65rem]
                font-normal
                tracking-[-0.03em]
                text-[#ff3b1f]

                sm:text-[1.75rem]

                lg:text-[1.8rem]
              "
            >
              Inferno
            </span>

            <span
              className="
                -mt-[2px]
                font-[Impact,'Arial_Narrow',sans-serif]
                text-[1.45rem]
                font-normal
                tracking-[-0.02em]
                text-[#f3efe6]

                sm:text-[1.55rem]

                lg:text-[1.6rem]
              "
            >
              Boxing Club
            </span>

            <span
              className="
                mt-[5px]
                text-[7px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-white/40

                sm:text-[8px]
              "
            >
              {siteConfig.locationLabel}
            </span>
          </Link>

          {/* =================================================
              DESKTOP NAVIGATION
              ================================================= */}

          <nav
            aria-label="Primary navigation"
            className="
              hidden
              items-center
              gap-6

              lg:flex
              xl:gap-7
            "
          >
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => `
                  group
                  relative
                  py-8
                  text-[11px]
                  font-bold
                  uppercase
                  tracking-[0.08em]
                  transition-colors
                  duration-200

                  ${
                    isActive
                      ? "text-[#f3efe6]"
                      : "text-white/55 hover:text-[#f3efe6]"
                  }
                `}
              >
                {({ isActive }) => (
                  <>
                    {label}

                    <span
                      className={`
                        absolute
                        bottom-[17px]
                        left-0
                        h-[2px]
                        bg-[#ff3b1f]
                        transition-all
                        duration-200

                        ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                      `}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* =================================================
              DESKTOP ACTIONS
              ================================================= */}

          <div
            className="
              hidden
              items-center
              gap-3

              lg:flex
            "
          >
            {/* Call */}

            <a
              href={`tel:${siteConfig.phoneHref}`}
              onClick={() => handleCta("header_call")}
              className="
                inline-flex
                h-[52px]
                items-center
                justify-center
                border
                border-white/[0.14]
                bg-transparent
                px-6
                text-[11px]
                font-bold
                uppercase
                tracking-[0.1em]
                text-[#f3efe6]
                transition-all
                duration-200
                hover:border-white/30
                hover:bg-white/[0.04]
              "
            >
              <Phone
                size={15}
                strokeWidth={1.8}
                className="mr-2"
                aria-hidden="true"
              />
              Call Now
            </a>

            {/* Book Trial */}

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleCta("header_whatsapp")}
              className="
                inline-flex
                h-[52px]
                items-center
                justify-center
                bg-[#ff3b1f]
                px-7
                text-[11px]
                font-black
                uppercase
                tracking-[0.1em]
                text-black
                transition-all
                duration-200
                hover:bg-[#ff4b32]
                hover:shadow-[0_8px_30px_rgba(255,59,31,0.18)]
              "
            >
              Book Trial
              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="ml-2"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* =================================================
              MOBILE ACTIONS
              ================================================= */}

          <div
            className="
              flex
              items-center
              gap-2

              lg:hidden
            "
          >
            {/* Mobile Book Trial */}

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleCta("header_mobile_whatsapp")}
              className="
                inline-flex
                h-[48px]
                items-center
                justify-center
                bg-[#ff3b1f]
                px-5
                text-[10px]
                font-black
                uppercase
                tracking-[0.09em]
                text-black

                sm:px-6
              "
            >
              Book Trial
            </a>

            {/* Hamburger */}

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
              className="
                inline-flex
                h-[48px]
                w-[48px]
                items-center
                justify-center
                border
                border-white/[0.14]
                bg-transparent
                text-[#f3efe6]
                transition-colors
                duration-200
                hover:bg-white/[0.05]
              "
            >
              {open ? (
                <X size={23} strokeWidth={1.6} />
              ) : (
                <Menu size={23} strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================
          MOBILE NAVIGATION
          ===================================================== */}

      <div
        className={`
          fixed
          inset-0
          z-40
          bg-black/70
          backdrop-blur-sm
          transition-opacity
          duration-300
          lg:hidden

          ${open ? "visible opacity-100" : "invisible opacity-0"}
        `}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />

      <aside
        id="mobile-navigation"
        className={`
          fixed
          right-0
          top-0
          z-[60]
          flex
          h-[100dvh]
          w-[min(88vw,380px)]
          flex-col
          overflow-y-auto
          border-l
          border-white/[0.08]
          bg-[#0b0b0b]
          px-6
          pb-8
          pt-6
          shadow-2xl
          transition-transform
          duration-300
          ease-out
          lg:hidden

          ${open ? "translate-x-0" : "translate-x-full"}
        `}
        aria-hidden={!open}
      >
        {/* =================================================
            MOBILE MENU HEADER
            ================================================= */}

        <div
          className="
            flex
            items-start
            justify-between
            border-b
            border-white/[0.08]
            pb-6
          "
        >
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex flex-col leading-none"
          >
            <span
              className="
                font-[Impact,'Arial_Narrow',sans-serif]
                text-[1.55rem]
                text-[#ff3b1f]
              "
            >
              Inferno
            </span>

            <span
              className="
                -mt-[2px]
                font-[Impact,'Arial_Narrow',sans-serif]
                text-[1.35rem]
                text-[#f3efe6]
              "
            >
              Boxing Club
            </span>

            <span
              className="
                mt-1
                text-[7px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-white/40
              "
            >
              {siteConfig.locationLabel}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              border
              border-white/[0.12]
              text-white
              transition-colors
              hover:bg-white/[0.05]
            "
          >
            <X size={21} strokeWidth={1.6} />
          </button>
        </div>

        {/* =================================================
            MOBILE LINKS
            ================================================= */}

        <nav aria-label="Mobile navigation" className="mt-6 flex flex-col">
          {links.map(([to, label], index) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `
                group
                flex
                items-center
                justify-between
                border-b
                border-white/[0.08]
                py-4
                text-[1.15rem]
                font-bold
                uppercase
                tracking-[0.06em]
                transition-colors

                ${
                  isActive
                    ? "text-[#ff3b1f]"
                    : "text-[#f3efe6] hover:text-[#ff3b1f]"
                }
              `}
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-4">
                    <span
                      className="
                        w-5
                        text-[9px]
                        font-bold
                        tracking-normal
                        text-white/25
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {label}
                  </span>

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.7}
                    className={`
                      transition-transform
                      duration-200
                      ${
                        isActive
                          ? "translate-x-0 text-[#ff3b1f]"
                          : "-translate-x-1 text-white/20 group-hover:translate-x-0 group-hover:text-[#ff3b1f]"
                      }
                    `}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* =================================================
            MOBILE CTA AREA
            ================================================= */}

        <div
          className="
            mt-auto
            flex
            flex-col
            gap-3
            border-t
            border-white/[0.08]
            pt-6
          "
        >
          <a
            href={`tel:${siteConfig.phoneHref}`}
            onClick={() => {
              handleCta("mobile_call");
              setOpen(false);
            }}
            className="
              flex
              h-14
              items-center
              justify-center
              border
              border-white/[0.14]
              text-[11px]
              font-bold
              uppercase
              tracking-[0.1em]
              text-[#f3efe6]
              transition-colors
              hover:bg-white/[0.04]
            "
          >
            <Phone size={17} strokeWidth={1.8} className="mr-3" />
            Call {siteConfig.phoneDisplay}
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              handleCta("mobile_whatsapp");
              setOpen(false);
            }}
            className="
              flex
              h-14
              items-center
              justify-center
              bg-[#ff3b1f]
              text-[11px]
              font-black
              uppercase
              tracking-[0.1em]
              text-black
              transition-colors
              hover:bg-[#ff4b32]
            "
          >
            WhatsApp Us
            <ArrowUpRight size={17} strokeWidth={2} className="ml-3" />
          </a>
        </div>
      </aside>
    </>
  );
}
