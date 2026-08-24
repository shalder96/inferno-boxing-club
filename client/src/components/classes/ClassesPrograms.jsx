// src/components/classes/ClassesPrograms.jsx

import { ArrowRight, Dumbbell, Flame, Target } from "lucide-react";

const programs = [
  {
    number: "01",
    icon: Target,
    eyebrow: "START FROM ZERO",
    title: "BEGINNER BOXING",
    description:
      "A structured introduction to boxing for people with little or no previous experience. Learn the fundamentals before progressing into more demanding training.",
    features: [
      "Boxing stance & guard",
      "Basic punches & combinations",
      "Footwork & movement",
      "Introductory pad & bag work",
    ],
    cta: "Ask About Beginner Training",
  },
  {
    number: "02",
    icon: Flame,
    eyebrow: "TRAIN & GET FIT",
    title: "BOXING FITNESS",
    description:
      "Boxing-based training that combines technique, movement and conditioning to help improve fitness, stamina, coordination and overall athletic ability.",
    features: [
      "Boxing conditioning",
      "Pad & bag drills",
      "Combination training",
      "Strength & stamina work",
    ],
    cta: "Ask About Fitness Training",
    featured: true,
  },
  {
    number: "03",
    icon: Dumbbell,
    eyebrow: "KEEP DEVELOPING",
    title: "ADVANCED TRAINING",
    description:
      "For learners who already understand the fundamentals and want to continue developing their boxing technique, movement and conditioning.",
    features: [
      "Advanced combinations",
      "Defensive movement",
      "Technical pad work",
      "Boxing-specific conditioning",
    ],
    cta: "Ask About Advanced Training",
  },
];

export default function ClassesPrograms() {
  const buildWhatsAppLink = (program) => {
    const message = `Hi Inferno Boxing Club, I'm interested in ${program.toLowerCase()} at the Whitefield club. I'd like to know more about the training.`;

    return `https://wa.me/919035093423?text=${encodeURIComponent(message)}`;
  };

  return (
    <section
      aria-labelledby="classes-programs-title"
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

        <div className="max-w-[900px]">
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
              Training Programs
            </span>
          </div>

          <h2
            id="classes-programs-title"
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
            Choose Your
            <br />
            <span className="text-[#ff3b24]">Training.</span>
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
            Start where you are and train according to your current level and
            goals. If you're unsure which option is right for you, contact the
            club and discuss your training needs before booking.
          </p>
        </div>

        {/* =====================================================
            PROGRAM CARDS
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
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <article
                key={program.number}
                className={`
                  group
                  relative
                  flex
                  min-h-[520px]
                  flex-col
                  overflow-hidden
                  border
                  p-7
                  transition-all
                  duration-300

                  sm:p-8

                  lg:min-h-[570px]
                  lg:p-10

                  ${
                    program.featured
                      ? "border-[#ff3b24] bg-[#0b0b0b]"
                      : "border-white/[0.10] bg-[#0b0b0b] hover:border-white/[0.25]"
                  }
                `}
              >
                {/* =================================================
                    CARD HEADER
                ================================================= */}

                <div className="relative flex items-center justify-between">
                  <span
                    className="
                      text-[11px]
                      font-bold
                      tracking-[0.12em]
                      text-[#ff3b24]
                    "
                  >
                    {program.number}
                  </span>

                  {program.featured && (
                    <span
                      className="
                        border
                        border-[#ff3b24]/40
                        bg-[#ff3b24]/[0.05]
                        px-3
                        py-1.5
                        text-[8px]
                        font-bold
                        uppercase
                        tracking-[0.16em]
                        text-[#ff3b24]
                      "
                    >
                      Fitness Focus
                    </span>
                  )}
                </div>

                {/* Icon */}

                <div
                  className="
                    relative
                    mt-10
                    flex
                    size-12
                    items-center
                    justify-center
                    border
                    border-white/[0.10]
                    text-white/45
                    transition-all
                    duration-300
                    group-hover:border-[#ff3b24]/50
                    group-hover:text-[#ff3b24]
                  "
                >
                  <Icon size={20} strokeWidth={1.5} />
                </div>

                {/* Eyebrow */}

                <p
                  className="
                    relative
                    mt-8
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.22em]
                    text-[#ff3b24]

                    sm:text-[10px]
                  "
                >
                  {program.eyebrow}
                </p>

                {/* Title */}

                <h3
                  className="
                    relative
                    mt-4
                    max-w-[330px]
                    font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                    text-[2.25rem]
                    font-normal
                    uppercase
                    leading-[0.88]
                    tracking-[-0.02em]
                    text-[#f3efe7]

                    sm:text-[2.5rem]

                    lg:text-[2.7rem]
                  "
                >
                  {program.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    relative
                    mt-5
                    max-w-[350px]
                    text-[13px]
                    leading-6
                    text-white/50

                    sm:text-[14px]
                    sm:leading-7
                  "
                >
                  {program.description}
                </p>

                {/* Features */}

                <ul
                  className="
                    relative
                    mt-7
                    space-y-3
                    border-t
                    border-white/[0.08]
                    pt-6
                  "
                >
                  {program.features.map((feature) => (
                    <li
                      key={feature}
                      className="
                        flex
                        items-center
                        gap-3
                        text-[11px]
                        text-white/60

                        sm:text-[12px]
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

                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}

                <div className="relative mt-auto pt-9">
                  <a
                    href={buildWhatsAppLink(program.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group/cta
                      inline-flex
                      min-h-[48px]
                      w-full
                      items-center
                      justify-center
                      gap-3
                      border
                      border-white/[0.12]
                      px-5
                      text-center
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.12em]
                      text-[#f3efe7]
                      transition-all
                      duration-300

                      hover:border-[#ff3b24]
                      hover:bg-[#ff3b24]
                      hover:text-white
                    "
                  >
                    <span>{program.cta}</span>

                    <ArrowRight
                      size={15}
                      strokeWidth={1.8}
                      className="
                        transition-transform
                        duration-300
                        group-hover/cta:translate-x-1
                      "
                    />
                  </a>
                </div>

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
            NOTE
        ===================================================== */}

        <div
          className="
            mt-8
            border-l-2
            border-[#ff3b24]
            pl-4

            sm:mt-10
          "
        >
          <p
            className="
              max-w-[850px]
              text-[10px]
              leading-6
              uppercase
              tracking-[0.08em]
              text-white/35

              sm:text-[11px]
            "
          >
            Training availability, session timings, membership options and
            current pricing should be confirmed directly with Inferno Boxing
            Club.
          </p>
        </div>
      </div>
    </section>
  );
}
