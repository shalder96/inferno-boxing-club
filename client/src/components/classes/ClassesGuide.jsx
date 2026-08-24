import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const guideItems = [
  {
    number: "01",
    question: "I'm completely new to boxing.",
    answer: "Start with beginner-focused training.",
    detail:
      "Build your stance, guard, footwork and basic punches before progressing into more complex combinations and drills.",
  },
  {
    number: "02",
    question: "I mainly want to get fit.",
    answer: "Boxing fitness could be a good starting point.",
    detail:
      "Use boxing-based movement, drills and conditioning to work on stamina, coordination and overall fitness while learning the sport.",
  },
  {
    number: "03",
    question: "I already know the basics.",
    answer: "Continue developing your boxing skills.",
    detail:
      "Training can progress toward combinations, defensive movement, pad work and more demanding boxing-specific conditioning.",
  },
];

export default function ClassesGuide() {
  return (
    <section
      aria-labelledby="classes-guide-title"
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

                  sm:text-[11px]
                "
              >
                Not Sure Where To Start?
              </span>
            </div>

            <h2
              id="classes-guide-title"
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

                lg:text-[7.4rem]
              "
            >
              Find Your
              <br />
              <span className="text-[#ff3b24]">Starting Point.</span>
            </h2>
          </div>

          <div>
            <p
              className="
                max-w-[680px]
                text-[14px]
                leading-7
                text-white/55

                sm:text-[15px]
                sm:leading-8

                lg:text-[16px]
                lg:leading-8
              "
            >
              You don't need to arrive knowing exactly what you need. Start from
              your current experience and goals, then discuss the right training
              approach with the club.
            </p>
          </div>
        </div>

        {/* =====================================================
            GUIDE
        ===================================================== */}

        <div
          className="
            mt-14
            border-y
            border-white/[0.10]

            lg:mt-20
          "
        >
          {guideItems.map((item) => (
            <article
              key={item.number}
              className="
                group
                relative
                border-b
                border-white/[0.08]
                py-8
                last:border-b-0

                sm:py-10

                lg:py-12
              "
            >
              <div
                className="
                  grid
                  grid-cols-1
                  gap-6

                  md:grid-cols-[70px_1fr_1fr]
                  md:items-start
                  md:gap-8

                  lg:grid-cols-[90px_1fr_1fr]
                  lg:gap-12
                "
              >
                {/* Number */}

                <div
                  className="
                    text-[11px]
                    font-bold
                    tracking-[0.12em]
                    text-[#ff3b24]
                  "
                >
                  {item.number}
                </div>

                {/* Question */}

                <div>
                  <p
                    className="
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-white/35
                    "
                  >
                    If this sounds like you
                  </p>

                  <h3
                    className="
                      mt-3
                      max-w-[520px]
                      font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                      text-[1.9rem]
                      font-normal
                      uppercase
                      leading-[0.92]
                      tracking-[-0.02em]
                      text-[#f3efe7]

                      sm:text-[2.2rem]

                      lg:text-[2.5rem]
                    "
                  >
                    {item.question}
                  </h3>
                </div>

                {/* Answer */}

                <div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      strokeWidth={1.7}
                      className="
                        mt-0.5
                        shrink-0
                        text-[#ff3b24]
                      "
                    />

                    <div>
                      <p
                        className="
                          text-[13px]
                          font-semibold
                          leading-6
                          text-[#f3efe7]

                          sm:text-[14px]
                          sm:leading-7
                        "
                      >
                        {item.answer}
                      </p>

                      <p
                        className="
                          mt-3
                          max-w-[500px]
                          text-[12px]
                          leading-6
                          text-white/45

                          sm:text-[13px]
                          sm:leading-7
                        "
                      >
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover accent */}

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
          ))}
        </div>

        {/* =====================================================
            HELP BOX
        ===================================================== */}

        <div
          className="
            mt-8
            flex
            flex-col
            gap-5
            border
            border-white/[0.10]
            bg-[#101010]
            p-6

            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:p-7

            lg:mt-10
            lg:p-8
          "
        >
          <div className="flex items-start gap-4">
            <div
              className="
                flex
                size-10
                shrink-0
                items-center
                justify-center
                border
                border-[#ff3b24]/30
                text-[#ff3b24]
              "
            >
              <HelpCircle size={18} strokeWidth={1.6} />
            </div>

            <div>
              <p
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-[#f3efe7]
                "
              >
                Still not sure?
              </p>

              <p
                className="
                  mt-1
                  text-[12px]
                  leading-6
                  text-white/40
                "
              >
                Talk to the club about your goals and current experience.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="
              group
              inline-flex
              min-h-[48px]
              shrink-0
              items-center
              justify-center
              gap-3
              border
              border-white/[0.14]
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
            "
          >
            Ask The Club
            <ArrowRight
              size={15}
              strokeWidth={1.8}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
