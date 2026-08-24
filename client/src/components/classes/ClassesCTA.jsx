import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

export default function ClassesCTA() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(
    "Hi Inferno Boxing Club, I'm interested in joining boxing classes in Whitefield. I'd like to know more about the training and trial class.",
  )}`;

  const phoneHref = `tel:${siteConfig.phoneHref}`;

  return (
    <section
      aria-labelledby="classes-cta-title"
      className="
        relative
        isolate
        overflow-hidden
        border-t
        border-white/[0.08]
        bg-[#080808]
        px-5
        py-20
        text-[#f3efe7]

        sm:px-8
        sm:py-24

        lg:px-12
        lg:py-28
      "
    >
      {/* =====================================================
          BACKGROUND ACCENTS
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10
          overflow-hidden
        "
      >
        <div
          className="
            absolute
            left-1/2
            top-1/2
            size-[300px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#ff3b24]/[0.055]
            blur-[100px]

            sm:size-[420px]

            lg:size-[520px]
          "
        />

        <div
          className="
            absolute
            bottom-0
            left-1/2
            h-px
            w-[85%]
            -translate-x-1/2
            bg-gradient-to-r
            from-transparent
            via-[#ff3b24]/40
            to-transparent
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[1000px]
          flex-col
          items-center
          text-center
        "
      >
        {/* Eyebrow */}

        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-[#ff3b24]" />

          <span
            className="
              text-[10px]
              font-bold
              uppercase
              tracking-[0.25em]
              text-[#ff3b24]

              sm:text-[11px]
            "
          >
            Ready To Train?
          </span>

          <span className="h-px w-7 bg-[#ff3b24]" />
        </div>

        {/* Heading */}

        <h2
          id="classes-cta-title"
          className="
            mt-7
            font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
            text-[3.8rem]
            font-normal
            uppercase
            leading-[0.84]
            tracking-[-0.04em]
            text-[#f3efe7]

            min-[390px]:text-[4.4rem]

            sm:text-[5.8rem]

            md:text-[6.8rem]

            lg:text-[8rem]
          "
        >
          Step Into
          <br />
          <span className="text-[#ff3b24]">Training.</span>
        </h2>

        {/* Description */}

        <p
          className="
            mt-6
            max-w-[620px]
            text-[14px]
            leading-7
            text-white/55

            sm:text-[15px]
            sm:leading-8
          "
        >
          Tell us where you're starting from and what you want to achieve. We'll
          help you understand the right way to begin your boxing training.
        </p>

        {/* =====================================================
            ACTIONS
        ===================================================== */}

        <div
          className="
            mt-8
            flex
            w-full
            flex-col
            gap-3

            sm:w-auto
            sm:flex-row
          "
        >
          {/* WhatsApp */}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              inline-flex
              min-h-[54px]
              w-full
              items-center
              justify-center
              gap-3
              bg-[#ff3b24]
              px-7
              text-[10px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-white
              transition-all
              duration-300
              hover:bg-[#ff4932]
              hover:shadow-[0_0_30px_rgba(255,59,36,0.16)]

              sm:w-auto
              sm:min-w-[220px]
            "
          >
            <MessageCircle size={17} strokeWidth={1.8} />

            <span>Book A Trial</span>

            <ArrowRight
              size={16}
              strokeWidth={1.8}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </a>

          {/* Phone */}

          <a
            href={phoneHref}
            className="
              inline-flex
              min-h-[54px]
              w-full
              items-center
              justify-center
              gap-3
              border
              border-white/[0.14]
              px-7
              text-[10px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-[#f3efe7]
              transition-all
              duration-300
              hover:border-[#ff3b24]
              hover:bg-white/[0.03]

              sm:w-auto
              sm:min-w-[170px]
            "
          >
            <Phone size={17} strokeWidth={1.8} />

            <span>Call Now</span>
          </a>
        </div>

        {/* =====================================================
            LOCATION
        ===================================================== */}

        <div
          className="
            mt-8
            flex
            flex-col
            items-center
            gap-2
            text-[9px]
            font-bold
            uppercase
            tracking-[0.13em]
            text-white/25

            sm:flex-row
            sm:gap-3
          "
        >
          <MapPin size={13} className="text-[#ff3b24]" strokeWidth={1.7} />

          <span>{siteConfig.address.city}</span>

          <span className="hidden text-white/15 sm:block">·</span>

          <span>Hoodi · Whitefield</span>
        </div>
      </div>
    </section>
  );
}
