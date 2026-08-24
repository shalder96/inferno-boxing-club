export default function WhyInferno() {
  const features = [
    {
      number: "01",
      title: "Real Fundamentals",
      description:
        "Stance, guard, footwork and punch mechanics taught properly from day one — not just a cardio class wearing boxing gloves.",
    },
    {
      number: "02",
      title: "Coach-Guided Sessions",
      description:
        "Train with coaching on the floor, with technique-focused pad work, bag work and drills.",
    },
    {
      number: "03",
      title: "Fitness Through Boxing",
      description:
        "Build stamina, strength, coordination and conditioning through boxing-specific training.",
    },
  ];

  return (
    <section
      className="
        w-full
        bg-[#0a0a0a]
        px-5
        py-20
        text-[#f5f1e8]

        sm:px-8
        sm:py-24

        lg:px-10
        lg:py-32

        xl:py-36
      "
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section heading */}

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

            <span>Why Inferno</span>
          </div>
          <h2
            className="
              max-w-[950px]
              font-[Impact,'Arial_Narrow',sans-serif]
              text-[3.2rem]
              font-normal
              uppercase
              leading-[0.88]
              tracking-[-0.025em]
              text-[#f5f1e8]

              sm:text-[4rem]

              md:text-[4.6rem]

              lg:text-[5.1rem]

              xl:text-[5.5rem]
            "
          >
            A Real Boxing Gym, Built
            <br />
            for Beginners Too
          </h2>

          <p
            className="
              mt-8
              max-w-3xl
              text-[15px]
              leading-7
              text-[#d6d0c6]

              sm:text-[17px]
              sm:leading-8
            "
          >
            Inferno Boxing Club is a boxing school where people train to get fit
            and learn the art of boxing — with a focus on physical and mental
            discipline, not just a workout.
          </p>
        </div>

        {/* Feature cards */}

        <div
          className="
            mt-14
            grid
            grid-cols-1
            border
            border-white/[0.1]

            md:grid-cols-3
          "
        >
          {features.map((feature, index) => (
            <article
              key={feature.number}
              className="
                group
                relative
                min-h-[310px]
                border-b
                border-white/[0.1]
                px-7
                py-8
                transition-colors
                duration-300
                hover:bg-white/[0.025]

                last:border-b-0

                sm:px-9
                sm:py-10

                md:min-h-[320px]
                md:border-b-0
                md:border-r
                md:px-10
                md:py-12
                md:last:border-r-0
              "
            >
              {/* Number */}

              <span
                className="
                  block
                  font-mono
                  text-[12px]
                  font-bold
                  tracking-wider
                  text-[#ff3b1f]

                  sm:text-[13px]
                "
              >
                {feature.number}
              </span>

              {/* Title */}

              <h3
                className="
                  mt-8
                  max-w-[260px]
                  font-[Impact,'Arial_Narrow',sans-serif]
                  text-[1.65rem]
                  font-normal
                  uppercase
                  leading-none
                  tracking-wide
                  text-[#f5f1e8]

                  sm:text-[1.9rem]

                  lg:text-[2rem]
                "
              >
                {feature.title}
              </h3>

              {/* Description */}

              <p
                className="
                  mt-5
                  max-w-sm
                  text-[14px]
                  leading-7
                  text-[#c8c1b7]

                  sm:text-[15px]
                  sm:leading-7
                "
              >
                {feature.description}
              </p>

              {/* Bottom accent */}

              <span
                className="
                  absolute
                  bottom-0
                  left-7
                  h-[2px]
                  w-0
                  bg-[#ff3b1f]
                  transition-all
                  duration-300
                  group-hover:w-10

                  sm:left-9

                  md:left-10
                "
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
