import { ArrowRight, MapPin, MessageCircle, Phone, Star } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";
import heroImage from "../../assets/images/hero-group-ring.webp";
import ButtonLink from "../common/ButtonLink";
import { trackCta } from "../../hooks/useCtaTracking";

export default function Hero() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <section
      aria-labelledby="hero-title"
      className="
        relative
        flex
        min-h-[calc(100svh-76px)]
        w-full
        min-w-0
        flex-col
        overflow-hidden
        isolate
        bg-[#080808]
        text-[#f3efe6]

        md:min-h-[calc(100svh-82px)]

        lg:min-h-[calc(100svh-90px)]
      "
    >
      {/* =========================================================
          BACKGROUND IMAGE
          ========================================================= */}

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-30
          h-full
          w-full
          overflow-hidden
        "
      >
        <img
          src={heroImage}
          alt=""
         
          decoding="async"
          className="
            block
            h-full
            min-h-full
            w-full
            min-w-full
            object-cover
            object-[58%_center]
            brightness-[0.58]
            contrast-[1.05]

            sm:object-center
            sm:brightness-[0.64]

            lg:object-[62%_center]
            lg:brightness-[0.68]
          "
        />
      </div>

      {/* =========================================================
          CINEMATIC OVERLAYS
          ========================================================= */}

      {/* Top darkness */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-20
          bg-linear-to-b
          from-black/[0.94]
          via-black/[0.5]
          to-black/[0.08]
        "
      />

      {/* Left readability */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-20
          bg-linear-to-r
          from-black/[0.78]
          via-black/[0.36]
          to-transparent
        "
      />

      {/* Bottom darkness */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-x-0
          bottom-0
          -z-20
          h-[65%]
          bg-linear-to-t
          from-[#080808]
          via-black/[0.68]
          to-transparent
        "
      />

      {/* Mobile readability */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-10
          bg-black/[0.12]
          sm:hidden
        "
      />

      {/* =========================================================
          MAIN HERO CONTENT

          IMPORTANT:
          This is now flex-1 instead of having its own viewport
          height. Therefore it cannot fight with the bottom bar.
          ========================================================= */}

      <div
        className="
          relative
          z-10
          flex
          flex-1
          min-h-0
          w-full
          min-w-0
        "
      >
        <div
          className="
            mx-auto
            flex
            h-full
            w-full
            min-w-0
            max-w-4xl
            flex-col
            justify-center

            px-5
            pb-10
            pt-12

            sm:px-6
            sm:pb-12
            sm:pt-14

            lg:px-0
            lg:pb-10
            lg:pt-8

            xl:max-w-4xl
          "
        >
          {/* ===================================================
              LOCATION
              =================================================== */}

          <div
            className="
              flex
              w-full
              min-w-0
              items-center
              gap-2.5
              text-[9px]
              font-bold
              uppercase
              tracking-[0.12em]
              text-[#f3efe6]

              sm:text-[10px]
              sm:tracking-[0.14em]

              lg:text-[11px]
            "
          >
            <span
              aria-hidden="true"
              className="
                size-2
                shrink-0
                rounded-full
                bg-[#ff3b1f]
                shadow-[0_0_0_5px_rgba(255,59,31,0.12)]
              "
            />

            <span className="min-w-0 truncate">
              Hoodi · Whitefield · Bengaluru
            </span>
          </div>

          {/* ===================================================
              KICKER
              =================================================== */}

          <div
            className="
              mt-5
              flex
              w-full
              max-w-2xl
              flex-wrap
              items-center
              gap-x-3
              gap-y-2
              text-[8px]
              font-bold
              uppercase
              tracking-[0.11em]
              text-white/65

              sm:mt-5
              sm:text-[9px]

              lg:mt-6
              lg:text-[10px]
              lg:tracking-[0.15em]
            "
          >
            <span>Inferno Boxing Club</span>

            <span
              aria-hidden="true"
              className="
                h-px
                w-6
                shrink-0
                bg-white/30

                sm:w-8

                lg:w-10
              "
            />

            <span>Est. Training Community</span>
          </div>

          {/* ===================================================
              MAIN HEADING
              =================================================== */}

          <h1
            id="hero-title"
            className="
              mt-2
              flex
              w-fit
              max-w-full
              flex-col
              font-[Impact,'Arial_Narrow',sans-serif]
              text-[3.7rem]
              font-normal
              uppercase
              leading-[0.78]
              tracking-[-0.035em]
              text-[#f3efe6]

              min-[391px]:text-[4.1rem]

              sm:mt-3
              sm:text-[5rem]
              sm:tracking-[-0.04em]

              md:text-[5.5rem]

              lg:mt-2
              lg:text-[6.1rem]
              lg:leading-[0.77]

              xl:text-[6.5rem]
            "
          >
            <span>Box.</span>
            <span>Train.</span>
            <span className="text-[#ff3b1f]">Evolve.</span>
          </h1>

          {/* ===================================================
              DESCRIPTION
              =================================================== */}

          <p
            className="
              mt-3
              w-full
              max-w-[580px]
              text-[13px]
              leading-[1.55]
              text-white/70

              sm:mt-4
              sm:max-w-[600px]
              sm:text-[14px]
              sm:leading-[1.6]

              lg:mt-4
              lg:max-w-[620px]
              lg:text-[15px]
              lg:leading-[1.6]
            "
          >
            Boxing training for beginners, intermediate and advanced learners —
            build technique, conditioning, discipline and confidence at Inferno
            Boxing Club in Hoodi, Whitefield.
          </p>

          {/* ===================================================
              ACTIONS
              =================================================== */}

          <div
            className="
              mt-5
              flex
              w-full
              flex-col
              gap-2.5

              sm:mt-6
              sm:w-auto
              sm:flex-row
              sm:items-center

              lg:mt-5
            "
          >
            <ButtonLink
              href={whatsappHref}
              variant="primary"
              cta="hero_book_trial"
              external
              className="
                !min-h-[54px]
                !w-full
                !justify-center
                !gap-2
                !px-5
                !text-[10px]

                sm:!w-auto
                sm:!min-w-[245px]

                lg:!min-h-[56px]
                lg:!min-w-[270px]
                lg:!text-[11px]
              "
            >
              <MessageCircle size={18} aria-hidden="true" />

              <span>Book a Trial Class</span>

              <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>

            <ButtonLink
              href={`tel:${siteConfig.phoneHref}`}
              variant="outline"
              cta="hero_call"
              className="
                !min-h-[54px]
                !w-full
                !justify-center
                !gap-2
                !px-5
                !text-[10px]

                sm:!w-auto
                sm:!min-w-[235px]

                lg:!min-h-[56px]
                lg:!min-w-[245px]
                lg:!text-[11px]
              "
            >
              <Phone size={17} aria-hidden="true" />

              <span>Call {siteConfig.phoneDisplay}</span>
            </ButtonLink>
          </div>

          {/* ===================================================
              TRUST / RATING
              =================================================== */}

          <div
            className="
              mt-3
              flex
              flex-wrap
              items-center
              gap-x-4
              gap-y-3

              sm:mt-5
              sm:gap-x-5

              lg:mt-4
            "
          >
            {/* Rating */}

            <div
              className="
                flex
                items-center
                gap-1.5
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-px
                  text-[#f5b21b]
                "
                aria-label={`Rated ${siteConfig.rating.value} out of 5`}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    fill="currentColor"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <strong
                className="
                  font-[Impact,'Arial_Narrow',sans-serif]
                  text-[18px]
                  font-normal
                  leading-none
                  text-[#f3efe6]
                "
              >
                {siteConfig.rating.value}
              </strong>

              <span
                className="
                  text-[9px]
                  text-white/45

                  sm:text-[10px]
                "
              >
                ({siteConfig.rating.count} reviews)
              </span>
            </div>

            {/* Divider */}

            <span
              aria-hidden="true"
              className="
                hidden
                h-7
                w-px
                bg-white/15

                sm:block
              "
            />

            {/* Location */}

            <div
              className="
                flex
                items-center
                gap-2
                text-white/75
              "
            >
              <MapPin
                size={15}
                className="shrink-0 text-[#ff3b1f]"
                aria-hidden="true"
              />

              <span
                className="
                  flex
                  flex-col
                  gap-0.5
                  text-[9px]
                  leading-tight

                  sm:text-[10px]
                "
              >
                <span>ITPL Main Road</span>

                <small
                  className="
                    text-[8px]
                    uppercase
                    tracking-[0.1em]
                    text-white/35

                    sm:text-[9px]
                  "
                >
                  Hoodi, Whitefield
                </small>
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* =====================================================
    HERO INFORMATION BAR
    ===================================================== */}

      <div
        className="
    relative
    z-10
    w-full
    border-t
    border-white/[0.08]
    bg-[#090909]/95
  "
      >
        <div
          className="
      mx-auto
      grid
      w-full
      max-w-7xl

      grid-cols-1

      md:grid-cols-[1fr_1fr_1fr_auto]
      md:items-center
    "
        >
          {/* =================================================
        ITEM 01
        ================================================= */}

          <div
            className="
        flex
        min-h-[88px]
        items-center
        gap-4
        border-b
        border-white/[0.08]
        px-6
        py-5

        sm:px-8

        md:min-h-[92px]
        md:border-b-0
        md:px-8
        lg:px-10
      "
          >
            <span
              className="
          shrink-0
          font-[Impact,'Arial_Narrow',sans-serif]
          text-[1rem]
          font-normal
          leading-none
          text-[#ff3b1f]

          md:text-[1.1rem]
        "
            >
              01
            </span>

            <div className="min-w-0">
              <strong
                className="
            block
            text-[0.72rem]
            font-bold
            uppercase
            tracking-[0.08em]
            text-[#f3efe6]

            md:text-[0.75rem]
          "
              >
                All Levels
              </strong>

              <span
                className="
            mt-1
            block
            text-[0.65rem]
            leading-tight
            text-white/40

            md:text-[0.68rem]
          "
              >
                Beginner to advanced
              </span>
            </div>
          </div>

          {/* =================================================
        ITEM 02
        ================================================= */}

          <div
            className="
        flex
        min-h-[88px]
        items-center
        gap-4
        border-b
        border-white/[0.08]
        px-6
        py-5

        sm:px-8

        md:min-h-[92px]
        md:border-b-0
        md:px-8
        lg:px-10
      "
          >
            <span
              className="
          shrink-0
          font-[Impact,'Arial_Narrow',sans-serif]
          text-[1rem]
          font-normal
          leading-none
          text-[#ff3b1f]

          md:text-[1.1rem]
        "
            >
              02
            </span>

            <div className="min-w-0">
              <strong
                className="
            block
            text-[0.72rem]
            font-bold
            uppercase
            tracking-[0.08em]
            text-[#f3efe6]

            md:text-[0.75rem]
          "
              >
                7 Days
              </strong>

              <span
                className="
            mt-1
            block
            text-[0.65rem]
            leading-tight
            text-white/40

            md:text-[0.68rem]
          "
              >
                Morning & evening sessions
              </span>
            </div>
          </div>

          {/* =================================================
        ITEM 03
        ================================================= */}

          <div
            className="
        flex
        min-h-[88px]
        items-center
        gap-4
        border-b
        border-white/[0.08]
        px-6
        py-5

        sm:px-8

        md:min-h-[92px]
        md:border-b-0
        md:px-8
        lg:px-10
      "
          >
            <span
              className="
          shrink-0
          font-[Impact,'Arial_Narrow',sans-serif]
          text-[1rem]
          font-normal
          leading-none
          text-[#ff3b1f]

          md:text-[1.1rem]
        "
            >
              03
            </span>

            <div className="min-w-0">
              <strong
                className="
            block
            text-[0.72rem]
            font-bold
            uppercase
            tracking-[0.08em]
            text-[#f3efe6]

            md:text-[0.75rem]
          "
              >
                Real Coaching
              </strong>

              <span
                className="
            mt-1
            block
            text-[0.65rem]
            leading-tight
            text-white/40

            md:text-[0.68rem]
          "
              >
                Technique & conditioning
              </span>
            </div>
          </div>

          {/* =================================================
        DIRECTIONS
        ================================================= */}

          <a
            href={siteConfig.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("hero_directions")}
            className="
        flex
        min-h-[72px]
        items-center
        justify-between
        gap-4
        px-6
        py-5
        text-[#f3efe6]
        transition-colors
        hover:bg-white/[0.03]

        sm:px-8

        md:mx-5
        md:min-h-[48px]
        md:border
        md:border-white/[0.12]
        md:px-5
        md:py-3

        lg:mx-8
        lg:px-6
      "
          >
            <span className="flex items-center gap-3">
              <MapPin
                size={17}
                strokeWidth={1.8}
                className="shrink-0 text-[#ff3b1f]"
                aria-hidden="true"
              />

              <span
                className="
            text-[0.7rem]
            font-bold
            uppercase
            tracking-[0.08em]
          "
              >
                Get Directions
              </span>
            </span>

            <ArrowRight
              size={17}
              strokeWidth={1.8}
              className="shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
