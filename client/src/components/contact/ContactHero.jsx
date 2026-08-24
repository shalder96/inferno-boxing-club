import { ArrowDown, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

export default function ContactHero() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <section
      aria-labelledby="contact-hero-title"
      className="
        relative
        isolate
        overflow-hidden
        bg-[#080808]
        px-5
        pb-16
        pt-32
        text-[#f3efe7]

        sm:px-8
        sm:pb-20
        sm:pt-36

        lg:px-12
        lg:pb-24
        lg:pt-40
      "
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          right-[-120px]
          top-[-100px]
          -z-10
          size-[360px]
          rounded-full
          bg-[#ff3b24]/[0.045]
          blur-[100px]

          sm:right-[-80px]
          sm:top-[-80px]
          sm:size-[450px]

          lg:right-[-60px]
          lg:top-[-60px]
          lg:size-[550px]
        "
      />

      <div className="mx-auto max-w-[1180px]">
        {/* =====================================================
            META
        ===================================================== */}

        <div
          className="
            flex
            flex-col
            gap-5

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#ff3b24]" />

            <span
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.24em]
                text-[#ff3b24]

                sm:text-[11px]
              "
            >
              Get In Touch
            </span>
          </div>

          <div
            className="
              flex
              items-center
              gap-2
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-white/30

              sm:text-[10px]
            "
          >
            <MapPin size={13} className="text-[#ff3b24]" strokeWidth={1.7} />
            Hoodi · Whitefield · Bengaluru
          </div>
        </div>

        {/* =====================================================
            MAIN HERO
        ===================================================== */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            gap-10

            lg:mt-16
            lg:grid-cols-[1fr_0.55fr]
            lg:items-end
            lg:gap-20
          "
        >
          <div>
            <h1
              id="contact-hero-title"
              className="
                font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                text-[4.8rem]
                font-normal
                uppercase
                leading-[0.8]
                tracking-[-0.045em]
                text-[#f3efe7]

                min-[390px]:text-[5.3rem]

                sm:text-[7rem]

                md:text-[8rem]

                lg:text-[10rem]

                xl:text-[11rem]
              "
            >
              Let's
              <br />
              <span className="text-[#ff3b24]">Talk.</span>
            </h1>
          </div>

          <div>
            <p
              className="
                max-w-[500px]
                text-[14px]
                leading-7
                text-white/50

                sm:text-[15px]
                sm:leading-8
              "
            >
              Have a question about classes, timings, training levels or booking
              a trial? Get in touch with the Inferno team.
            </p>

            <a
              href="#contact-options"
              className="
                group
                mt-6
                inline-flex
                items-center
                gap-3
                text-[10px]
                font-bold
                uppercase
                tracking-[0.15em]
                text-[#f3efe7]
                transition-colors
                duration-300
                hover:text-[#ff3b24]
              "
            >
              Contact Options
              <ArrowDown
                size={15}
                strokeWidth={1.8}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-y-1
                "
              />
            </a>
          </div>
        </div>

        {/* =====================================================
            QUICK CONTACT ACTIONS
        ===================================================== */}

        <div
          id="contact-options"
          className="
            mt-12
            grid
            grid-cols-1
            gap-3

            sm:grid-cols-2

            lg:mt-16
            lg:grid-cols-[1fr_1fr_1.2fr]
          "
        >
          {/* Phone */}

          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="
              group
              border
              border-white/[0.10]
              bg-[#101010]
              p-6
              transition-all
              duration-300
              hover:border-[#ff3b24]/50

              sm:p-7
            "
          >
            <div
              className="
                flex
                size-10
                items-center
                justify-center
                border
                border-white/[0.10]
                text-[#ff3b24]
              "
            >
              <Phone size={17} strokeWidth={1.6} />
            </div>

            <span
              className="
                mt-6
                block
                text-[9px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-white/30
              "
            >
              Call Us
            </span>

            <strong
              className="
                mt-2
                block
                text-[13px]
                font-medium
                text-[#f3efe7]
              "
            >
              {siteConfig.phoneDisplay}
            </strong>
          </a>

          {/* WhatsApp */}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              border
              border-white/[0.10]
              bg-[#101010]
              p-6
              transition-all
              duration-300
              hover:border-[#ff3b24]/50

              sm:p-7
            "
          >
            <div
              className="
                flex
                size-10
                items-center
                justify-center
                border
                border-white/[0.10]
                text-[#ff3b24]
              "
            >
              <MessageCircle size={17} strokeWidth={1.6} />
            </div>

            <span
              className="
                mt-6
                block
                text-[9px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-white/30
              "
            >
              WhatsApp
            </span>

            <strong
              className="
                mt-2
                block
                text-[13px]
                font-medium
                text-[#f3efe7]
              "
            >
              Message The Club
            </strong>
          </a>

          {/* Location */}

          <a
            href={siteConfig.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              border
              border-white/[0.10]
              bg-[#101010]
              p-6
              transition-all
              duration-300
              hover:border-[#ff3b24]/50

              sm:p-7
            "
          >
            <div
              className="
                flex
                size-10
                items-center
                justify-center
                border
                border-white/[0.10]
                text-[#ff3b24]
              "
            >
              <MapPin size={17} strokeWidth={1.6} />
            </div>

            <span
              className="
                mt-6
                block
                text-[9px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-white/30
              "
            >
              Visit Us
            </span>

            <strong
              className="
                mt-2
                block
                text-[13px]
                font-medium
                text-[#f3efe7]
              "
            >
              ITPL Main Road
            </strong>

            <span
              className="
                mt-1
                block
                text-[10px]
                uppercase
                tracking-[0.08em]
                text-white/30
              "
            >
              Hoodi, Whitefield
            </span>
          </a>
        </div>

        {/* Divider */}

        <div className="mt-14 h-px w-full bg-white/[0.08] lg:mt-20" />
      </div>
    </section>
  );
}
