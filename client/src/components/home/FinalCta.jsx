// src/components/home/FinalCTA.jsx

import { ArrowRight, MessageCircle, Phone } from "lucide-react";

const PHONE_NUMBER = "919035093423";

const whatsappHref = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
  "Hi Inferno Boxing Club, I would like to book a trial class.",
)}`;

const phoneHref = `tel:+91-90350-93423`;

export default function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="
        relative
        isolate
        overflow-hidden
        border-b
        border-white/[0.08]
        bg-[#0b0b0b]
        px-5
        py-24
        text-[#f3efe7]

        sm:px-8
        sm:py-28

        lg:px-12
        lg:py-36
      "
    >
      {/* =====================================================
          BACKGROUND DETAILS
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
        {/* Red glow */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[420px]
            w-[420px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#ff3b24]/[0.07]
            blur-[110px]

            sm:h-[520px]
            sm:w-[520px]

            lg:h-[650px]
            lg:w-[650px]
          "
        />

        {/* Top line */}

        <div
          className="
            absolute
            left-0
            right-0
            top-0
            h-px
            bg-white/[0.08]
          "
        />

        {/* Large decorative text */}

        <div
          className="
            absolute
            bottom-[-20px]
            left-1/2
            -translate-x-1/2
            whitespace-nowrap
            select-none
            font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
            text-[9rem]
            uppercase
            leading-none
            tracking-[-0.06em]
            text-white/[0.025]

            sm:text-[14rem]

            lg:text-[20rem]

            xl:text-[24rem]
          "
        >
          INFERNO
        </div>
      </div>

      {/* =====================================================
          CONTENT
          ===================================================== */}

      <div
        className="
          relative
          mx-auto
          flex
          w-full
          max-w-[1050px]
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
              tracking-[0.28em]
              text-[#ff3b24]

              sm:text-[11px]
            "
          >
            Ready?
          </span>

          <span className="h-px w-7 bg-[#ff3b24]" />
        </div>

        {/* Heading */}

        <h2
          id="final-cta-title"
          className="
            mt-7
            max-w-[1000px]
            font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
            text-[4.2rem]
            font-normal
            uppercase
            leading-[0.84]
            tracking-[-0.04em]
            text-[#f3efe7]

            min-[390px]:text-[4.7rem]

            sm:mt-8
            sm:text-[6.5rem]

            md:text-[7.5rem]

            lg:text-[9rem]

            xl:text-[10rem]
          "
        >
          Ready to
          <br />
          <span className="text-[#ff3b24]">Step Into</span>
          <br />
          The Ring?
        </h2>

        {/* Description */}

        <p
          className="
            mt-7
            max-w-[650px]
            text-[14px]
            leading-7
            text-white/55

            sm:mt-8
            sm:text-[15px]
            sm:leading-7

            lg:text-[16px]
          "
        >
          Book your trial class today and start training with real boxing
          fundamentals in Hoodi, Whitefield.
        </p>

        {/* ===================================================
            ACTIONS
            =================================================== */}

        <div
          className="
            mt-9
            flex
            w-full
            flex-col
            items-stretch
            justify-center
            gap-3

            sm:mt-10
            sm:w-auto
            sm:flex-row
            sm:items-center
          "
        >
          {/* Primary */}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              inline-flex
              min-h-[56px]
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
              hover:bg-[#ff4a30]
              hover:shadow-[0_0_35px_rgba(255,59,36,0.18)]

              sm:w-auto
              sm:min-w-[245px]
            "
          >
            <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />

            <span>Book Your Trial Class</span>

            <ArrowRight
              size={17}
              strokeWidth={1.8}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
              aria-hidden="true"
            />
          </a>

          {/* Secondary */}

          <a
            href={phoneHref}
            className="
              inline-flex
              min-h-[56px]
              w-full
              items-center
              justify-center
              gap-3
              border
              border-white/[0.16]
              bg-white/[0.015]
              px-7
              text-[10px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-[#f3efe7]
              transition-all
              duration-300
              hover:border-[#ff3b24]
              hover:bg-white/[0.04]

              sm:w-auto
              sm:min-w-[190px]
            "
          >
            <Phone size={17} strokeWidth={1.8} aria-hidden="true" />

            <span>Call Now</span>
          </a>
        </div>

        {/* ===================================================
            TRUST MICRO INFO
            =================================================== */}

        <div
          className="
            mt-9
            flex
            flex-col
            items-center
            gap-3
            text-[9px]
            font-bold
            uppercase
            tracking-[0.14em]
            text-white/30

            sm:flex-row
            sm:gap-5
          "
        >
          <span>Hoodi · Whitefield</span>

          <span
            aria-hidden="true"
            className="
              hidden
              h-1
              w-1
              rounded-full
              bg-[#ff3b24]

              sm:block
            "
          />

          <span>Beginner Friendly</span>

          <span
            aria-hidden="true"
            className="
              hidden
              h-1
              w-1
              rounded-full
              bg-[#ff3b24]

              sm:block
            "
          />

          <span>Coach Guided</span>
        </div>
      </div>
    </section>
  );
}
