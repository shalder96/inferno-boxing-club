const programs = [
  {
    label: "Start Here",
    title: "Beginner Boxing",
    description:
      "For complete beginners — no previous boxing experience required.",
    points: [
      "Stance, guard & footwork basics",
      "Introductory pad and bag work",
      "Boxing-focused conditioning",
    ],
  },
  {
    label: "Fitness Focus",
    title: "Fitness Boxing",
    description:
      "Boxing-based conditioning for stamina, movement and strength.",
    points: [
      "Combination drills",
      "Bag work for conditioning",
      "Technique-led fitness",
    ],
    featured: true,
  },
  {
    label: "Level Up",
    title: "Advanced Boxing",
    description: "For learners progressing beyond the fundamentals.",
    points: [
      "Combination punching & defense",
      "Controlled pad work",
      "Movement & ring craft drills",
    ],
  },
];

export default function TrainingPrograms() {
  return (
    <section
      className="
        w-full
        bg-[#181617]
        px-5
        py-20
        text-[#f5f1e8]

        sm:px-8
        sm:py-24

        lg:px-10
        lg:py-32
      "
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}

        <div className="max-w-4xl">
          <div
            className="
              mb-7
              flex
              items-center
              gap-3
              text-[10px]
              font-bold
              uppercase
              tracking-[0.25em]
              text-[#ff3b1f]

              sm:text-[11px]
            "
          >
            <span className="h-px w-7 bg-[#ff3b1f]" />

            <span>Training Programs</span>
          </div>

          <h2
            className="
              max-w-4xl
              font-[Impact,'Arial_Narrow',sans-serif]
              text-[3.5rem]
              font-normal
              uppercase
              leading-[0.88]
              tracking-[-0.02em]
              text-[#f5f1e8]

              sm:text-[4.5rem]

              md:text-[5rem]

              lg:text-[5.5rem]
            "
          >
            Find Your Level
          </h2>

          <p
            className="
              mt-7
              max-w-3xl
              text-[15px]
              leading-7
              text-[#d0c9bf]

              sm:text-[17px]
              sm:leading-8
            "
          >
            Explore boxing training by experience and goal. Exact program
            availability should be confirmed directly with the club.
          </p>
        </div>

        {/* Program Cards */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            gap-5

            md:grid-cols-3
            md:gap-6
          "
        >
          {programs.map((program) => (
            <article
              key={program.title}
              className={`
                group
                relative
                flex
                min-h-[390px]
                flex-col
                border
                p-7
                transition-all
                duration-300

                sm:p-8

                lg:min-h-[410px]
                lg:p-9

                ${
                  program.featured
                    ? "border-[#ff3b1f]/70 bg-[#1c1a1b]"
                    : "border-white/[0.1] bg-transparent hover:border-white/[0.22]"
                }
              `}
            >
              {/* Top Label */}

              <span
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.18em]
                  text-[#f5a623]

                  sm:text-[11px]
                "
              >
                {program.label}
              </span>

              {/* Title */}

              <h3
                className="
                  mt-5
                  max-w-[280px]
                  font-[Impact,'Arial_Narrow',sans-serif]
                  text-[1.8rem]
                  font-normal
                  uppercase
                  leading-[0.95]
                  tracking-wide
                  text-[#f5f1e8]

                  sm:text-[2rem]

                  lg:text-[2.15rem]
                "
              >
                {program.title}
              </h3>

              {/* Description */}

              <p
                className="
                  mt-5
                  max-w-sm
                  text-[14px]
                  leading-7
                  text-[#d0c9bf]

                  sm:text-[15px]
                "
              >
                {program.description}
              </p>

              {/* Features */}

              <ul
                className="
                  mt-7
                  space-y-3
                  text-[13px]
                  leading-6
                  text-[#c8c1b7]

                  sm:text-[14px]
                "
              >
                {program.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="
                        mt-[9px]
                        h-1
                        w-1
                        shrink-0
                        rounded-full
                        bg-[#ff3b1f]
                      "
                    />

                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom Accent */}

              <span
                className={`
                  absolute
                  bottom-0
                  left-0
                  h-[2px]
                  bg-[#ff3b1f]
                  transition-all
                  duration-300
                  ${program.featured ? "w-full" : "w-0 group-hover:w-full"}
                `}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
