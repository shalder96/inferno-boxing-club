import { ArrowRight, Users, HeartHandshake, ShieldCheck } from "lucide-react";

const communityPoints = [
  {
    icon: Users,
    title: "ALL KINDS OF LEARNERS",
    text: "Men and women from different ages, backgrounds and professions can train, learn and improve on the same floor.",
  },
  {
    icon: HeartHandshake,
    title: "SUPPORTIVE TRAINING",
    text: "Whether you're starting from zero or continuing your boxing journey, the focus stays on learning and progressing.",
  },
  {
    icon: ShieldCheck,
    title: "DISCIPLINE FIRST",
    text: "Boxing develops focus, consistency and confidence alongside physical fitness and technical ability.",
  },
];

export default function AboutCommunity() {
  return (
    <section
      aria-labelledby="about-community-title"
      className="
        relative
        overflow-hidden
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
      {/* =====================================================
          BACKGROUND ACCENT
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-40
          top-1/2
          size-[420px]
          -translate-y-1/2
          rounded-full
          bg-[#ff3b24]/[0.035]
          blur-[100px]

          lg:size-[600px]
        "
      />

      <div className="relative mx-auto max-w-[1180px]">
        {/* =====================================================
            MAIN GRID
        ===================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-14

            lg:grid-cols-[0.85fr_1.15fr]
            lg:items-center
            lg:gap-24
          "
        >
          {/* ===================================================
              LEFT CONTENT
          =================================================== */}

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
                The Community
              </span>
            </div>

            <h2
              id="about-community-title"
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

                sm:text-[5.6rem]

                md:text-[6.5rem]

                lg:text-[7.5rem]
              "
            >
              One Floor.
              <br />
              <span className="text-[#ff3b24]">Many Goals.</span>
            </h2>

            <p
              className="
                mt-7
                max-w-[600px]
                text-[14px]
                leading-7
                text-white/60

                sm:text-[15px]
                sm:leading-8

                lg:text-[16px]
                lg:leading-8
              "
            >
              Inferno brings different kinds of learners together through
              boxing. Some come to get fitter, some want to learn the sport, and
              others want to continue developing their skills.
            </p>

            <p
              className="
                mt-5
                max-w-[600px]
                text-[14px]
                leading-7
                text-white/45

                sm:text-[15px]
                sm:leading-8
              "
            >
              The common ground is simple: show up, train with purpose and keep
              improving.
            </p>

            {/* CTA */}

            <a
              href="/boxing-classes"
              className="
                group
                mt-8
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
              <span>Explore Boxing Classes</span>

              <ArrowRight
                size={16}
                strokeWidth={1.8}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </a>
          </div>

          {/* ===================================================
              RIGHT — COMMUNITY POINTS
          =================================================== */}

          <div
            className="
              border
              border-white/[0.10]
              bg-[#101010]
            "
          >
            {communityPoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <article
                  key={point.title}
                  className={`
                    group
                    relative
                    p-7
                    transition-colors
                    duration-300
                    hover:bg-white/[0.025]

                    sm:p-8

                    lg:p-10

                    ${
                      index !== communityPoints.length - 1
                        ? "border-b border-white/[0.08]"
                        : ""
                    }
                  `}
                >
                  <div className="flex gap-5">
                    {/* ICON */}

                    <div
                      className="
                        flex
                        size-11
                        shrink-0
                        items-center
                        justify-center
                        border
                        border-white/[0.10]
                        text-white/45
                        transition-all
                        duration-300
                        group-hover:border-[#ff3b24]/50
                        group-hover:text-[#ff3b24]

                        sm:size-12
                      "
                    >
                      <Icon size={19} strokeWidth={1.5} />
                    </div>

                    {/* CONTENT */}

                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span
                          className="
                            text-[9px]
                            font-bold
                            tracking-[0.1em]
                            text-[#ff3b24]
                          "
                        >
                          0{index + 1}
                        </span>

                        <span className="h-px w-5 bg-white/15" />
                      </div>

                      <h3
                        className="
                          mt-3
                          font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                          text-[1.7rem]
                          font-normal
                          uppercase
                          leading-[0.9]
                          tracking-[-0.015em]
                          text-[#f3efe7]

                          sm:text-[1.9rem]

                          lg:text-[2.1rem]
                        "
                      >
                        {point.title}
                      </h3>

                      <p
                        className="
                          mt-4
                          max-w-[520px]
                          text-[13px]
                          leading-6
                          text-white/50

                          sm:text-[14px]
                          sm:leading-7
                        "
                      >
                        {point.text}
                      </p>
                    </div>
                  </div>

                  {/* HOVER ACCENT */}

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
      </div>
    </section>
  );
}
