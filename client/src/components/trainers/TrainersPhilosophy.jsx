import { ArrowDown, Eye, MoveRight, Target } from "lucide-react";

const coachingSteps = [
  {
    number: "01",
    icon: Eye,
    title: "OBSERVE",
    text: "Understand where you are starting from, how you move and which parts of your technique need attention.",
  },
  {
    number: "02",
    icon: Target,
    title: "CORRECT",
    text: "Identify the details that can be improved and make the adjustment clear enough to apply during training.",
  },
  {
    number: "03",
    icon: MoveRight,
    title: "DEMONSTRATE",
    text: "Break movements and combinations down so you can see, practise and understand the technique.",
  },
  {
    number: "04",
    icon: ArrowDown,
    title: "PROGRESS",
    text: "Build on the fundamentals through repetition, consistent practice and progressively more demanding work.",
  },
];

export default function TrainersPhilosophy() {
  return (
    <section
      aria-labelledby="trainers-philosophy-title"
      className="
        border-t
        border-white/[0.08]
        bg-[#111111]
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
            INTRO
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
                Coaching Philosophy
              </span>
            </div>

            <h2
              id="trainers-philosophy-title"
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
              Coaching
              <br />
              <span className="text-[#ff3b24]">With Purpose.</span>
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
              Good boxing coaching isn't just about making you work harder. It's
              about understanding what you're doing, identifying what needs to
              change and helping you apply that change through practice.
            </p>

            <p
              className="
                mt-5
                max-w-[680px]
                text-[12px]
                leading-6
                text-white/35

                sm:text-[13px]
                sm:leading-7
              "
            >
              Whether you're learning your first combination or refining
              established fundamentals, the process starts with the same
              principle: understand the movement, then practise it properly.
            </p>
          </div>
        </div>

        {/* =====================================================
            COACHING PROCESS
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

            sm:grid-cols-2

            lg:mt-20
            lg:grid-cols-4
          "
        >
          {coachingSteps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="
                  group
                  relative
                  min-h-[300px]
                  bg-[#0b0b0b]
                  p-7
                  transition-colors
                  duration-300
                  hover:bg-[#101010]

                  sm:p-8

                  lg:min-h-[350px]
                  lg:p-9
                "
              >
                {/* Number */}

                <div className="flex items-center justify-between">
                  <span
                    className="
                      text-[11px]
                      font-bold
                      tracking-[0.12em]
                      text-[#ff3b24]
                    "
                  >
                    {step.number}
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
                      group-hover:border-[#ff3b24]/50
                      group-hover:text-[#ff3b24]
                    "
                  >
                    <Icon size={17} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Title */}

                <h3
                  className="
                    mt-14
                    font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                    text-[2.1rem]
                    font-normal
                    uppercase
                    leading-[0.88]
                    tracking-[-0.02em]
                    text-[#f3efe7]

                    sm:text-[2.3rem]

                    lg:text-[2.5rem]
                  "
                >
                  {step.title}
                </h3>

                {/* Text */}

                <p
                  className="
                    mt-5
                    max-w-[280px]
                    text-[13px]
                    leading-6
                    text-white/45

                    sm:text-[14px]
                    sm:leading-7
                  "
                >
                  {step.text}
                </p>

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
            BOTTOM STATEMENT
        ===================================================== */}

        <div
          className="
            mt-10
            flex
            flex-col
            gap-4
            border-t
            border-white/[0.08]
            pt-7

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p
            className="
              max-w-[680px]
              text-[10px]
              uppercase
              leading-6
              tracking-[0.08em]
              text-white/30

              sm:text-[11px]
            "
          >
            The goal isn't simply to complete a workout. It's to understand what
            you're practising and keep getting better at it.
          </p>

          <span
            className="
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-[#ff3b24]
            "
          >
            Train With Intention
          </span>
        </div>
      </div>
    </section>
  );
}
