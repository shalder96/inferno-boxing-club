// src/components/reviews/ReviewsHighlights.jsx

import { ArrowRight, Dumbbell, HeartHandshake, Target } from "lucide-react";

const highlights = [
  {
    number: "01",
    icon: Target,
    title: "COACHING",
    subtitle: "Learn With Direction",
    text: "Build your boxing fundamentals through structured practice, technical correction and consistent repetition.",
  },
  {
    number: "02",
    icon: Dumbbell,
    title: "TRAINING",
    subtitle: "Work With Purpose",
    text: "Combine boxing technique with movement and conditioning to develop a more complete training experience.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "COMMUNITY",
    subtitle: "Train Alongside Others",
    text: "A consistent training environment can make it easier to stay accountable, keep practising and keep progressing.",
  },
];

export default function ReviewsHighlights() {
  return (
    <section
      aria-labelledby="reviews-highlights-title"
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

            lg:grid-cols-[0.8fr_1.2fr]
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

                  sm:text-[11px]
                "
              >
                The Experience
              </span>
            </div>

            <h2
              id="reviews-highlights-title"
              className="
                mt-7
                font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                text-[3.7rem]
                font-normal
                uppercase
                leading-[0.84]
                tracking-[-0.04em]
                text-[#f3efe7]

                min-[390px]:text-[4.2rem]

                sm:text-[5.5rem]

                md:text-[6.5rem]

                lg:text-[7.6rem]
              "
            >
              More Than
              <br />
              <span className="text-[#ff3b24]">A Rating.</span>
            </h2>
          </div>

          <p
            className="
              max-w-[680px]
              text-[14px]
              leading-7
              text-white/50

              sm:text-[15px]
              sm:leading-8

              lg:text-[16px]
              lg:leading-8
            "
          >
            A rating gives you one number. The training experience is made up of
            many smaller things — how you're coached, how you train and the
            environment you train in.
          </p>
        </div>

        {/* =====================================================
            HIGHLIGHT CARDS
        ===================================================== */}

        <div
          className="
            mt-14
            grid
            grid-cols-1
            gap-px
            overflow-hidden
            border
            border-white/[0.10]
            bg-white/[0.08]

            md:grid-cols-3

            lg:mt-20
          "
        >
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="
                  group
                  relative
                  min-h-[320px]
                  bg-[#0b0b0b]
                  p-7
                  transition-colors
                  duration-300
                  hover:bg-[#101010]

                  sm:p-8

                  lg:min-h-[370px]
                  lg:p-9
                "
              >
                {/* Top */}

                <div className="flex items-center justify-between">
                  <span
                    className="
                      text-[10px]
                      font-bold
                      tracking-[0.14em]
                      text-[#ff3b24]
                    "
                  >
                    {item.number}
                  </span>

                  <div
                    className="
                      flex
                      size-10
                      items-center
                      justify-center
                      border
                      border-white/[0.10]
                      text-white/30
                      transition-all
                      duration-300
                      group-hover:border-[#ff3b24]/40
                      group-hover:text-[#ff3b24]
                    "
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}

                <div className="mt-14">
                  <span
                    className="
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.2em]
                      text-[#ff3b24]
                    "
                  >
                    {item.title}
                  </span>

                  <h3
                    className="
                      mt-3
                      font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                      text-[2.3rem]
                      font-normal
                      uppercase
                      leading-[0.88]
                      tracking-[-0.02em]
                      text-[#f3efe7]

                      sm:text-[2.5rem]

                      lg:text-[2.7rem]
                    "
                  >
                    {item.subtitle}
                  </h3>

                  <p
                    className="
                      mt-5
                      max-w-[320px]
                      text-[13px]
                      leading-6
                      text-white/40

                      sm:text-[14px]
                      sm:leading-7
                    "
                  >
                    {item.text}
                  </p>
                </div>

                {/* Bottom */}

                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    flex
                    items-center
                    gap-3
                    px-7
                    pb-6

                    sm:px-8

                    lg:px-9
                  "
                >
                  <span className="h-px flex-1 bg-white/[0.08]" />

                  <ArrowRight
                    size={14}
                    strokeWidth={1.7}
                    className="
                      text-[#ff3b24]
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />
                </div>

                {/* Accent */}

                <span
                  aria-hidden="true"
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-[2px]
                    w-0
                    bg-[#ff3b24]
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />
              </article>
            );
          })}
        </div>

        {/* =====================================================
            NOTE
        ===================================================== */}

        <p
          className="
            mt-7
            text-[9px]
            uppercase
            tracking-[0.1em]
            text-white/25

            sm:text-[10px]
          "
        >
          Individual experiences vary. Speak with the club to understand which
          training approach is right for you.
        </p>
      </div>
    </section>
  );
}
