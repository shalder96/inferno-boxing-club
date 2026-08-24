import { ArrowDown, MapPin, Star } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

export default function ReviewsHero() {
  return (
    <section
      aria-labelledby="reviews-hero-title"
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
          BACKGROUND ACCENT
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
              Member Feedback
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
            HEADING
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
              id="reviews-hero-title"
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
              Words From
              <br />
              <span className="text-[#ff3b24]">The Floor.</span>
            </h1>
          </div>

          {/* Rating */}

          <div
            className="
              border
              border-white/[0.10]
              bg-[#101010]
              p-6

              sm:p-7

              lg:p-8
            "
          >
            <div
              className="
                flex
                items-center
                gap-1
                text-[#ffb800]
              "
              aria-label={`Rated ${siteConfig.rating.value} out of 5`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={17}
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              ))}
            </div>

            <div className="mt-4 flex items-end gap-3">
              <strong
                className="
                  font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                  text-5xl
                  font-normal
                  leading-none
                  text-[#f3efe7]
                "
              >
                {siteConfig.rating.value}
              </strong>

              <span
                className="
                  pb-1
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-white/35
                "
              >
                / 5
              </span>
            </div>

            <p
              className="
                mt-3
                text-[9px]
                font-bold
                uppercase
                tracking-[0.15em]
                text-white/30
              "
            >
              Based on {siteConfig.rating.count} Google reviews
            </p>
          </div>
        </div>

        {/* =====================================================
            DESCRIPTION
        ===================================================== */}

        <div
          className="
            mt-10
            flex
            flex-col
            gap-6

            sm:flex-row
            sm:items-end
            sm:justify-between
          "
        >
          <p
            className="
              max-w-[700px]
              text-[14px]
              leading-7
              text-white/50

              sm:text-[15px]
              sm:leading-8
            "
          >
            See what people say about their experience training at Inferno
            Boxing Club — from first sessions to building consistency on the
            floor.
          </p>

          <a
            href="#reviews-list"
            className="
              group
              inline-flex
              w-fit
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
            Read Reviews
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

        <div
          className="
            mt-14
            h-px
            w-full
            bg-white/[0.08]

            lg:mt-20
          "
        />
      </div>
    </section>
  );
}
