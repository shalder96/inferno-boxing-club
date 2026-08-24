import { Activity, Dumbbell, Target } from "lucide-react";

const focusAreas = [
  {
    number: "01",
    icon: Target,
    label: "THE FOUNDATION",
    title: "REAL FUNDAMENTALS",
    text: "Stance, guard, footwork and punch mechanics are taught properly from the beginning — building a solid foundation before moving forward.",
    points: ["Stance & guard", "Footwork & movement", "Punch mechanics"],
  },
  {
    number: "02",
    icon: Activity,
    label: "THE TRAINING",
    title: "COACH-GUIDED SESSIONS",
    text: "Train with coaching on the floor through technique-focused drills, pad work, bag work and structured boxing practice.",
    points: ["Technique drills", "Pad & bag work", "Coach-led practice"],
  },
  {
    number: "03",
    icon: Dumbbell,
    label: "THE CONDITIONING",
    title: "FITNESS THROUGH BOXING",
    text: "Build stamina, strength, coordination and boxing-specific conditioning while developing skills that carry from one session to the next.",
    points: [
      "Boxing conditioning",
      "Strength & stamina",
      "Coordination & movement",
    ],
  },
];

export default function AboutFocus() {
  return (
    <section
      aria-labelledby="about-focus-title"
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
            HEADER
        ===================================================== */}

        <div
          className="
            max-w-[900px]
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
              What We Focus On
            </span>
          </div>

          <h2
            id="about-focus-title"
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

              sm:text-[5.8rem]

              md:text-[6.8rem]

              lg:text-[8rem]
            "
          >
            Train With
            <br />
            <span className="text-[#ff3b24]">Purpose.</span>
          </h2>

          <p
            className="
              mt-7
              max-w-[720px]
              text-[14px]
              leading-7
              text-white/60

              sm:text-[15px]
              sm:leading-8

              lg:text-[16px]
              lg:leading-8
            "
          >
            Boxing training should develop more than fitness. Our approach
            combines technical fundamentals, coach-guided practice and
            boxing-specific conditioning.
          </p>
        </div>

        {/* =====================================================
            FOCUS CARDS
        ===================================================== */}

        <div
          className="
            mt-14
            grid
            grid-cols-1
            gap-4

            md:grid-cols-3

            lg:mt-20
          "
        >
          {focusAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article
                key={area.number}
                className="
                  group
                  relative
                  overflow-hidden
                  border
                  border-white/[0.10]
                  bg-[#0b0b0b]
                  p-7
                  transition-all
                  duration-300

                  hover:border-[#ff3b24]/60

                  sm:p-8

                  lg:min-h-[490px]
                  lg:p-10
                "
              >
                {/* Hover glow */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -right-20
                    -top-20
                    size-40
                    rounded-full
                    bg-[#ff3b24]/[0.06]
                    blur-3xl
                    transition-all
                    duration-500
                    group-hover:bg-[#ff3b24]/[0.12]
                  "
                />

                {/* Number */}

                <div className="relative flex items-center justify-between">
                  <span
                    className="
                      text-[12px]
                      font-bold
                      tracking-[0.12em]
                      text-[#ff3b24]
                    "
                  >
                    {area.number}
                  </span>

                  <div
                    className="
                      flex
                      size-10
                      items-center
                      justify-center
                      border
                      border-white/[0.10]
                      text-white/50
                      transition-all
                      duration-300
                      group-hover:border-[#ff3b24]/50
                      group-hover:text-[#ff3b24]
                    "
                  >
                    <Icon size={18} strokeWidth={1.5} />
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
                    tracking-[0.22em]
                    text-[#ff3b24]

                    sm:text-[10px]
                  "
                >
                  {area.label}
                </p>

                {/* Title */}

                <h3
                  className="
                    relative
                    mt-5
                    max-w-[330px]
                    font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                    text-[2.15rem]
                    font-normal
                    uppercase
                    leading-[0.9]
                    tracking-[-0.02em]
                    text-[#f3efe7]

                    sm:text-[2.35rem]

                    lg:text-[2.55rem]
                  "
                >
                  {area.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    relative
                    mt-6
                    max-w-[350px]
                    text-[13px]
                    leading-6
                    text-white/55

                    sm:text-[14px]
                    sm:leading-7
                  "
                >
                  {area.text}
                </p>

                {/* Points */}

                <ul
                  className="
                    relative
                    mt-8
                    space-y-3
                    border-t
                    border-white/[0.08]
                    pt-6
                  "
                >
                  {area.points.map((point) => (
                    <li
                      key={point}
                      className="
                        flex
                        items-center
                        gap-3
                        text-[11px]
                        font-medium
                        text-white/65
                      "
                    >
                      <span
                        className="
                          size-1.5
                          shrink-0
                          rounded-full
                          bg-[#ff3b24]
                        "
                      />

                      {point}
                    </li>
                  ))}
                </ul>

                {/* Bottom hover line */}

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
      </div>
    </section>
  );
}
