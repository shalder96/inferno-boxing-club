import { ArrowRight, Clock3, ExternalLink, MapPin } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

export default function ContactLocation() {
  return (
    <section
      aria-labelledby="contact-location-title"
      className="
        border-t
        border-white/[0.08]
        bg-[#080808]
        px-5
        py-20
        text-[#f3efe7]

        sm:px-8
        sm:py-24

        lg:px-12
        lg:py-32
      "
    >
      <div className="mx-auto max-w-[1180px]">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-8

            lg:grid-cols-[0.75fr_1.25fr]
            lg:items-end
            lg:gap-20
          "
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#ff3b24]" />

              <span
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.24em]
                  text-[#ff3b24]
                "
              >
                Find The Club
              </span>
            </div>

            <h2
              id="contact-location-title"
              className="
                mt-7
                font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                text-[3.8rem]
                font-normal
                uppercase
                leading-[0.84]
                tracking-[-0.04em]
                text-[#f3efe7]

                min-[390px]:text-[4.3rem]

                sm:text-[5.5rem]

                md:text-[6.5rem]

                lg:text-[7.5rem]
              "
            >
              Find
              <br />
              <span className="text-[#ff3b24]">Inferno.</span>
            </h2>
          </div>

          <p
            className="
              max-w-[650px]
              text-[14px]
              leading-7
              text-white/50

              sm:text-[15px]
              sm:leading-8

              lg:text-[16px]
              lg:leading-8
            "
          >
            Located on ITPL Main Road in Hoodi, Whitefield. Use the directions
            link to open the location in your preferred maps application.
          </p>
        </div>

        {/* =====================================================
            LOCATION PANEL
        ===================================================== */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            gap-4

            lg:mt-20
            lg:grid-cols-[1.35fr_0.65fr]
          "
        >
          {/* ===================================================
              MAP / LOCATION VISUAL
          =================================================== */}

          <div
            className="
              relative
              min-h-[380px]
              overflow-hidden
              border
              border-white/[0.10]
              bg-[#101010]

              sm:min-h-[460px]

              lg:min-h-[520px]
            "
          >
            {/* Decorative map grid */}

            <div
              aria-hidden="true"
              className="
                absolute
                inset-0
                opacity-40
                [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]
                [background-size:55px_55px]
              "
            />

            {/* Diagonal road */}

            <div
              aria-hidden="true"
              className="
                absolute
                left-[-10%]
                top-[48%]
                h-12
                w-[120%]
                rotate-[-13deg]
                border-y
                border-white/[0.06]
                bg-white/[0.015]

                sm:h-16
              "
            />

            <div
              aria-hidden="true"
              className="
                absolute
                left-[-10%]
                top-[49%]
                h-px
                w-[120%]
                rotate-[-13deg]
                bg-[#ff3b24]/20
              "
            />

            {/* Secondary road */}

            <div
              aria-hidden="true"
              className="
                absolute
                left-[54%]
                top-[-20%]
                h-[150%]
                w-10
                rotate-[24deg]
                border-x
                border-white/[0.05]
                bg-white/[0.01]
              "
            />

            {/* Location marker */}

            <div
              className="
                absolute
                left-1/2
                top-1/2
                -translate-x-1/2
                -translate-y-1/2
              "
            >
              <div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  size-24
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-[#ff3b24]/10
                  blur-xl
                "
              />

              <div
                className="
                  relative
                  flex
                  size-14
                  items-center
                  justify-center
                  border
                  border-[#ff3b24]/50
                  bg-[#0b0b0b]
                  text-[#ff3b24]
                  shadow-[0_0_40px_rgba(255,59,36,0.15)]
                "
              >
                <MapPin size={23} strokeWidth={1.6} />
              </div>
            </div>

            {/* Location label */}

            <div
              className="
                absolute
                bottom-6
                left-6
                right-6
                flex
                flex-col
                gap-3

                sm:bottom-8
                sm:left-8
                sm:right-8

                md:flex-row
                md:items-end
                md:justify-between
              "
            >
              <div>
                <span
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-[#ff3b24]
                  "
                >
                  Inferno Boxing Club
                </span>

                <strong
                  className="
                    mt-2
                    block
                    text-[15px]
                    font-semibold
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
                    text-white/35
                  "
                >
                  Hoodi · Whitefield · Bengaluru
                </span>
              </div>

              <a
                href={siteConfig.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  min-h-[46px]
                  items-center
                  justify-center
                  gap-3
                  border
                  border-white/[0.14]
                  bg-[#080808]/80
                  px-5
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.14em]
                  text-[#f3efe7]
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:border-[#ff3b24]
                  hover:text-[#ff3b24]
                "
              >
                <span>Get Directions</span>

                <ExternalLink size={14} strokeWidth={1.7} />
              </a>
            </div>
          </div>

          {/* ===================================================
              DETAILS
          =================================================== */}

          <div
            className="
              flex
              flex-col
              border
              border-white/[0.10]
              bg-[#101010]
            "
          >
            {/* Address */}

            <div className="border-b border-white/[0.08] p-6 sm:p-8">
              <div className="flex items-center gap-3">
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
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.18em]
                    text-white/30
                  "
                >
                  Location
                </span>
              </div>

              <h3
                className="
                  mt-6
                  font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                  text-[2.5rem]
                  font-normal
                  uppercase
                  leading-[0.88]
                  tracking-[-0.02em]
                  text-[#f3efe7]

                  sm:text-[3rem]
                "
              >
                ITPL Main
                <br />
                Road
              </h3>

              <p
                className="
                  mt-4
                  text-[11px]
                  leading-6
                  text-white/35
                "
              >
                Hoodi, Whitefield
                <br />
                Bengaluru
              </p>
            </div>

            {/* Hours */}

            <div className="border-b border-white/[0.08] p-6 sm:p-8">
              <div className="flex items-center gap-3">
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
                  <Clock3 size={17} strokeWidth={1.6} />
                </div>

                <span
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.18em]
                    text-white/30
                  "
                >
                  Training Availability
                </span>
              </div>

              <p
                className="
                  mt-5
                  text-[12px]
                  leading-6
                  text-white/45
                "
              >
                Morning and evening sessions are available across the week.
              </p>

              <p
                className="
                  mt-3
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-white/25
                "
              >
                Confirm current timings with the club
              </p>
            </div>

            {/* Directions CTA */}

            <div className="mt-auto p-6 sm:p-8">
              <a
                href={siteConfig.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  flex
                  min-h-[52px]
                  w-full
                  items-center
                  justify-between
                  border
                  border-[#ff3b24]/40
                  px-5
                  text-[9px]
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
                <span>Open In Maps</span>

                <ArrowRight
                  size={16}
                  strokeWidth={1.7}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
