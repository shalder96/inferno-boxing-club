import { Activity, Footprints, Hand, Target } from "lucide-react";

const focusAreas = [
  {
    number: "01",
    icon: Target,
    title: "FUNDAMENTALS",
    text: "Build a strong boxing foundation through stance, guard, punches, combinations and proper technique.",
  },
  {
    number: "02",
    icon: Footprints,
    title: "MOVEMENT",
    text: "Develop footwork, balance, coordination and controlled movement so your technique works with your body.",
  },
  {
    number: "03",
    icon: Hand,
    title: "PADS & BAG WORK",
    text: "Practice combinations and accuracy through structured pad work and heavy-bag drills.",
  },
  {
    number: "04",
    icon: Activity,
    title: "CONDITIONING",
    text: "Build stamina, strength and boxing-specific fitness through conditioning integrated into training.",
  },
];

export default function ClassesFocus() {
  return (
    <section
      aria-labelledby="classes-focus-title"
      className="
        border-t
        border-white/[0.08]
        bg-[#151313]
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
                "
              >
                Inside The Training
              </span>
            </div>

            <h2
              id="classes-focus-title"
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
              Work On
              <br />
              <span className="text-[#ff3b24]">The Details.</span>
            </h2>
          </div>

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
            Good boxing is built from details. Training combines technical
            fundamentals, movement, practical drills and conditioning so each
            part of your training supports the next.
          </p>
        </div>

        {/* =====================================================
            FOCUS LIST
        ===================================================== */}

        <div
          className="
            mt-14
            border-y
            border-white/[0.10]

            lg:mt-20
          "
        >
          {focusAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <article
                key={area.number}
                className="
                  group
                  relative
                  border-b
                  border-white/[0.08]
                  py-8
                  last:border-b-0

                  sm:py-9

                  lg:py-11
                "
              >
                <div
                  className="
                    grid
                    grid-cols-1
                    gap-6

                    md:grid-cols-[70px_70px_1fr]

                    lg:grid-cols-[90px_80px_1fr]
                    lg:items-center
                  "
                >
                  {/* Number */}

                  <span
                    className="
                      text-[11px]
                      font-bold
                      tracking-[0.12em]
                      text-[#ff3b24]
                    "
                  >
                    {area.number}
                  </span>

                  {/* Icon */}

                  <div
                    className="
                      flex
                      size-11
                      items-center
                      justify-center
                      border
                      border-white/[0.10]
                      text-white/40
                      transition-all
                      duration-300
                      group-hover:border-[#ff3b24]/50
                      group-hover:text-[#ff3b24]
                    "
                  >
                    <Icon size={19} strokeWidth={1.5} />
                  </div>

                  {/* Content */}

                  <div
                    className="
                      grid
                      grid-cols-1
                      gap-4

                      lg:grid-cols-[0.75fr_1.25fr]
                      lg:items-center
                      lg:gap-10
                    "
                  >
                    <h3
                      className="
                        font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                        text-[2rem]
                        font-normal
                        uppercase
                        leading-[0.9]
                        tracking-[-0.02em]
                        text-[#f3efe7]

                        sm:text-[2.3rem]

                        lg:text-[2.7rem]
                      "
                    >
                      {area.title}
                    </h3>

                    <p
                      className="
                        max-w-[600px]
                        text-[13px]
                        leading-6
                        text-white/50

                        sm:text-[14px]
                        sm:leading-7
                      "
                    >
                      {area.text}
                    </p>
                  </div>
                </div>

                {/* Hover line */}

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

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p
            className="
              max-w-[650px]
              text-[10px]
              uppercase
              leading-6
              tracking-[0.08em]
              text-white/30

              sm:text-[11px]
            "
          >
            Technique first. Consistent practice. Better boxing.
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
            Inferno Boxing Club
          </span>
        </div>
      </div>
    </section>
  );
}
