

import { ArrowDown, HelpCircle, MapPin } from "lucide-react";

export default function FAQHero() {
  return (
    <section
      aria-labelledby="faq-hero-title"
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
              Frequently Asked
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
              id="faq-hero-title"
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
              Got
              <br />
              <span className="text-[#ff3b24]">Questions?</span>
            </h1>
          </div>

          <div>
            <div
              className="
                flex
                size-12
                items-center
                justify-center
                border
                border-white/[0.10]
                text-[#ff3b24]
              "
            >
              <HelpCircle size={21} strokeWidth={1.5} />
            </div>

            <p
              className="
                mt-5
                max-w-[500px]
                text-[14px]
                leading-7
                text-white/50

                sm:text-[15px]
                sm:leading-8
              "
            >
              Everything you need to know before stepping onto the training
              floor — from experience levels and classes to what to expect
              during your first session.
            </p>

            <a
              href="#faq-list"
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
              Browse Questions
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
            BOTTOM LINE
        ===================================================== */}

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
