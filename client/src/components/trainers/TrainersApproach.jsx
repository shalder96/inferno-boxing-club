import { Activity, ArrowRight, Footprints, Hand, Target } from "lucide-react";

const approachItems = [
  {
    number: "01",
    icon: Target,
    title: "TECHNIQUE",
    label: "Build the foundation",
    text: "Learn the fundamentals of stance, guard, punches and combinations with attention to proper form.",
  },
  {
    number: "02",
    icon: Hand,
    title: "PAD WORK",
    label: "Apply what you learn",
    text: "Use structured pad drills to practise combinations, timing, accuracy and controlled execution.",
  },
  {
    number: "03",
    icon: Footprints,
    title: "MOVEMENT",
    label: "Learn to move",
    text: "Develop footwork, balance and coordination so your movement supports your boxing technique.",
  },
  {
    number: "04",
    icon: Activity,
    title: "CONDITIONING",
    label: "Build your engine",
    text: "Develop stamina and boxing-specific fitness through conditioning that complements your technical work.",
  },
];

export default function TrainersApproach() {
  return (
    <section
      aria-labelledby="trainers-approach-title"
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
                The Training Approach
              </span>
            </div>

            <h2
              id="trainers-approach-title"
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
              Build It
              <br />
              <span className="text-[#ff3b24]">Properly.</span>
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
              Boxing training works best when technical learning and physical
              conditioning support each other. The approach starts with the
              fundamentals and builds through practical repetition.
            </p>
          </div>
        </div>

        {/* =====================================================
            APPROACH
        ===================================================== */}

        <div
          className="
            mt-14
            grid
            grid-cols-1
            gap-4

            md:grid-cols-2

            lg:mt-20
            lg:grid-cols-4
          "
        >
          {approachItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="
                  group
                  relative
                  min-h-[360px]
                  overflow-hidden
                  border
                  border-white/[0.10]
                  bg-[#0d0d0d]
                  p-7
                  transition-all
                  duration-300
                  hover:border-white/[0.20]

                  sm:p-8

                  lg:min-h-[390px]
                  lg:p-9
                "
              >
                {/* Large background number */}

                <span
                  aria-hidden="true"
                  className="
                    absolute
                    -right-3
                    -top-5
                    font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                    text-[8rem]
                    leading-none
                    text-white/[0.025]
                    transition-colors
                    duration-500
                    group-hover:text-[#ff3b24]/[0.05]

                    lg:text-[10rem]
                  "
                >
                  {item.number}
                </span>

                {/* Header */}

                <div className="relative flex items-center justify-between">
                  <span
                    className="
                      text-[11px]
                      font-bold
                      tracking-[0.12em]
                      text-[#ff3b24]
                    "
                  >
                    {item.number}
                  </span>

                  <div
                    className="
                      flex
                      size-11
                      items-center
                      justify-center
                      border
                      border-white/[0.10]
                      text-white/35
                      transition-all
                      duration-300
                      group-hover:border-[#ff3b24]/50
                      group-hover:text-[#ff3b24]
                    "
                  >
                    <Icon size={19} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Label */}

                <p
                  className="
                    relative
                    mt-12
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-[#ff3b24]
                  "
                >
                  {item.label}
                </p>

                {/* Title */}

                <h3
                  className="
                    relative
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
                  {item.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    relative
                    mt-5
                    max-w-[300px]
                    text-[13px]
                    leading-6
                    text-white/45

                    sm:text-[14px]
                    sm:leading-7
                  "
                >
                  {item.text}
                </p>

                {/* Bottom accent */}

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
            PROCESS LINE
        ===================================================== */}

        <div
          className="
            mt-10
            hidden
            items-center
            justify-center
            gap-4
            lg:flex
          "
          aria-hidden="true"
        >
          <span
            className="
              h-px
              w-20
              bg-gradient-to-r
              from-transparent
              to-[#ff3b24]/50
            "
          />

          <span
            className="
              text-[9px]
              font-bold
              uppercase
              tracking-[0.2em]
              text-white/25
            "
          >
            Learn · Practise · Refine · Repeat
          </span>

          <span
            className="
              h-px
              w-20
              bg-gradient-to-l
              from-transparent
              to-[#ff3b24]/50
            "
          />
        </div>

        {/* =====================================================
            BOTTOM MESSAGE
        ===================================================== */}

        <div
          className="
            mt-10
            flex
            flex-col
            gap-5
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
            Every part of the session has a purpose — from the first movement to
            the final conditioning drill.
          </p>

          <a
            href="/boxing-classes"
            className="
              group
              inline-flex
              shrink-0
              items-center
              gap-3
              text-[10px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-[#f3efe7]
              transition-colors
              duration-300
              hover:text-[#ff3b24]
            "
          >
            Explore Classes
            <ArrowRight
              size={15}
              strokeWidth={1.8}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </a>
        </div>
      </div>
    </section>
  );
}
