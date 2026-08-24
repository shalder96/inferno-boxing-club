import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

import { siteConfig } from "../../config/siteConfig";

const quickLinks = [
  ["/", "Home"],
  ["/about", "About"],
  ["/boxing-classes", "Classes"],
  ["/trainers", "Trainers"],
];

const exploreLinks = [
  ["/gallery", "Gallery"],
  ["/reviews", "Reviews"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
];

export default function Footer() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  const phoneHref = `tel:${siteConfig.phoneHref}`;

  return (
    <footer className="w-full bg-[#070707] text-[#f3efe7]">
      {/* =====================================================
          FOOTER MAIN
      ===================================================== */}

      <div className="border-t border-white/10 pb-16 lg:pb-0">
        <div className="mx-auto w-full max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          {/* =================================================
              TOP BRAND BLOCK
          ================================================= */}

          <div
            className="
              flex
              flex-col
              gap-10

              lg:flex-row
              lg:items-start
              lg:justify-between
            "
          >
            {/* Brand */}

            <div className="max-w-[520px]">
              <Link
                to="/"
                className="
                  inline-block
                  font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                  text-[3.2rem]
                  uppercase
                  leading-[0.8]
                  tracking-[-0.025em]
                  text-[#f3efe7]

                  sm:text-[4rem]
                "
              >
                <span className="text-[#ff3b24]">Inferno</span>

                <span className="block">Boxing Club</span>
              </Link>

              <p
                className="
                  mt-7
                  max-w-[470px]
                  text-[14px]
                  leading-7
                  text-white/45

                  sm:text-[15px]
                  sm:leading-7
                "
              >
                Boxing coaching for beginners, intermediate and advanced
                learners in Hoodi, Whitefield, Bengaluru.
              </p>

              {/* Social */}

              <div className="mt-7 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/infernoboxingclub_bangalore?"
                  aria-label="Instagram"
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    border
                    border-white/10
                    text-white/50
                    transition-all
                    duration-300
                    hover:border-[#ff3b24]
                    hover:text-[#ff3b24]
                  "
                >
                  <Instagram size={17} strokeWidth={1.7} />
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    border
                    border-white/[0.10]
                    text-white/50
                    transition-all
                    duration-300
                    hover:border-[#ff3b24]
                    hover:text-[#ff3b24]
                  "
                >
                  <MessageCircle size={17} strokeWidth={1.7} />
                </a>
              </div>
            </div>

            {/* =================================================
                NAVIGATION
            ================================================= */}

            <div
              className="
                grid
                grid-cols-2
                gap-x-12
                gap-y-10

                sm:grid-cols-3
                sm:gap-x-16

                lg:grid-cols-3
                lg:gap-x-20
              "
            >
              {/* Quick Links */}

              <div>
                <h3
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.22em]
                    text-[#ff3b24]
                  "
                >
                  Navigate
                </h3>

                <nav className="mt-5 flex flex-col gap-3">
                  {quickLinks.map(([to, label]) => (
                    <Link
                      key={to}
                      to={to}
                      className="
                        w-fit
                        text-[13px]
                        text-white/50
                        transition-colors
                        duration-300
                        hover:text-[#f3efe7]
                      "
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Explore */}

              <div>
                <h3
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.22em]
                    text-[#ff3b24]
                  "
                >
                  Explore
                </h3>

                <nav className="mt-5 flex flex-col gap-3">
                  {exploreLinks.map(([to, label]) => (
                    <Link
                      key={to}
                      to={to}
                      className="
                        w-fit
                        text-[13px]
                        text-white/50
                        transition-colors
                        duration-300
                        hover:text-[#f3efe7]
                      "
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Contact */}

              <div className="col-span-2 sm:col-span-1">
                <h3
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.22em]
                    text-[#ff3b24]
                  "
                >
                  Contact
                </h3>

                <div className="mt-5 flex flex-col gap-4">
                  <a
                    href={phoneHref}
                    className="
                      flex
                      items-start
                      gap-3
                      text-[13px]
                      text-white/50
                      transition-colors
                      hover:text-[#f3efe7]
                    "
                  >
                    <Phone
                      size={15}
                      className="mt-0.5 shrink-0"
                      strokeWidth={1.7}
                    />

                    <span>{siteConfig.phoneDisplay}</span>
                  </a>

                  <a
                    href={siteConfig.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex
                      items-start
                      gap-3
                      text-[13px]
                      leading-6
                      text-white/50
                      transition-colors
                      hover:text-[#f3efe7]
                    "
                  >
                    <MapPin
                      size={15}
                      className="mt-1 shrink-0"
                      strokeWidth={1.7}
                    />

                    <span>
                      Hoodi, Whitefield,
                      <br />
                      Bengaluru 560048
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              CONTACT CTA
          ================================================= */}

          <div
            className="
              mt-14
              flex
              flex-col
              gap-5
              border-y
              border-white/[0.08]
              py-7

              sm:flex-row
              sm:items-center
              sm:justify-between

              lg:mt-20
            "
          >
            <div>
              <p
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.2em]
                  text-[#ff3b24]
                "
              >
                Start Training
              </p>

              <p
                className="
                  mt-2
                  text-[14px]
                  text-white/50
                "
              >
                Ready to step onto the floor?
              </p>
            </div>

            <Link
              to="/contact"
              className="
                inline-flex
                min-h-[50px]
                items-center
                justify-center
                gap-3
                border
                border-white/[0.14]
                px-6
                text-[10px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-[#f3efe7]
                transition-all
                duration-300
                hover:border-[#ff3b24]
                hover:bg-[#ff3b24]
                hover:text-white
              "
            >
              Contact the Club
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </Link>
          </div>

          {/* =================================================
              BOTTOM
          ================================================= */}

          <div
            className="
              mt-8
              flex
              flex-col
              gap-4
              text-[9px]
              font-medium
              uppercase
              tracking-[0.12em]
              text-white/25

              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <span>© {new Date().getFullYear()} Inferno Boxing Club</span>

            <span>Hoodi · Whitefield · Bengaluru</span>
          </div>
        </div>
      </div>

      {/* =====================================================
          MOBILE STICKY CTA
      ===================================================== */}

      <div
        className="
          fixed
          inset-x-0
          bottom-0
          z-50
          grid
          grid-cols-3
          border-t
          border-white/[0.10]
          bg-[#090909]/95
          backdrop-blur-md

          lg:hidden
        "
      >
        <a
          href={phoneHref}
          className="
            flex
            min-h-[58px]
            items-center
            justify-center
            gap-2
            border-r
            border-white/[0.08]
            text-[9px]
            font-bold
            uppercase
            tracking-[0.12em]
            text-white/70
          "
        >
          <Phone size={15} />

          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex
            min-h-[58px]
            items-center
            justify-center
            gap-2
            border-r
            border-white/[0.08]
            text-[9px]
            font-bold
            uppercase
            tracking-[0.12em]
            text-white/70
          "
        >
          <MessageCircle size={15} />

          <span>WhatsApp</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex
            min-h-[58px]
            items-center
            justify-center
            gap-2
            bg-[#ff3b24]
            text-[9px]
            font-bold
            uppercase
            tracking-[0.12em]
            text-white
          "
        >
          <ArrowRight size={15} />

          <span>Book Trial</span>
        </a>
      </div>
    </footer>
  );
}
