// src/components/contact/ContactCTA.jsx

import { ArrowRight, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

export default function ContactCTA() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <section
      aria-labelledby="contact-cta-title"
      className="
        relative
        isolate
        overflow-hidden
        border-t
        border-white/[0.08]
        bg-[#111111]
        px-5
        py-20
        text-[#f3efe7]

        sm:px-8
        sm:py-24

        lg:px-12
        lg:py-28
      "
    >
      {/* Background glow */}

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
            size-[280px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#ff3b24]/[0.055]
            blur-[100px]

            sm:size-[400px]

            lg:size-[500px]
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

      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[980px]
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
            Start Training
          </span>

          <span className="h-px w-7 bg-[#ff3b24]" />
        </div>

        {/* Heading */}

        <h2
          id="contact-cta-title"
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
          Your First
          <br />
          <span className="text-[#ff3b24]">Round.</span>
        </h2>

        <p
          className="
            mt-6
            max-w-[600px]
            text-[14px]
            leading-7
            text-white/50

            sm:text-[15px]
            sm:leading-8
          "
        >
          Have questions? Talk to the team, find out which training option suits
          you, and take the first step toward getting on the floor.
        </p>

        {/* Actions */}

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

          <a
            href={`tel:${siteConfig.phoneHref}`}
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

        {/* Location */}

        <div
          className="
            mt-8
            flex
            flex-col
            items-center
            gap-2

            sm:flex-row
            sm:gap-3
          "
        >
          <span
            className="
              text-[9px]
              font-bold
              uppercase
              tracking-[0.15em]
              text-white/25
            "
          >
            Hoodi · Whitefield · Bengaluru
          </span>

          <span
            aria-hidden="true"
            className="
              hidden
              h-1
              w-1
              rounded-full
              bg-[#ff3b24]/60

              sm:block
            "
          />

          <span
            className="
              text-[9px]
              font-bold
              uppercase
              tracking-[0.15em]
              text-white/25
            "
          >
            ITPL Main Road
          </span>
        </div>
      </div>
    </section>
  );
}
