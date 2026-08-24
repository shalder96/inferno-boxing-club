export default function AboutPhilosophy() {
  const principles = [
    {
      number: "01",
      title: "TECHNIQUE",
      text: "Learn the fundamentals properly — stance, guard, footwork, punches, movement and combinations.",
    },
    {
      number: "02",
      title: "DISCIPLINE",
      text: "Boxing demands consistency. Training develops physical discipline, focus and the mindset to keep improving.",
    },
    {
      number: "03",
      title: "CONFIDENCE",
      text: "Progress comes from practice. Build confidence through better movement, stronger conditioning and real skill.",
    },
  ];

  return (
    <section
      aria-labelledby="about-philosophy-title"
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
            SECTION INTRO
        ===================================================== */}

        <div className="max-w-[1050px]">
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
              The Inferno Philosophy
            </span>
          </div>

          <h2
            id="about-philosophy-title"
            className="
              mt-7
              max-w-[1050px]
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
            Boxing Is
            <br />
            <span className="text-[#ff3b24]">More Than Fitness.</span>
          </h2>

          <p
            className="
              mt-8
              max-w-[760px]
              text-[14px]
              leading-7
              text-white/65

              sm:text-[15px]
              sm:leading-8

              lg:text-[16px]
              lg:leading-8
            "
          >
            Inferno Boxing Club is built around learning the art of boxing while
            developing physical and mental discipline. The goal is not simply to
            finish a workout — it is to become better at the craft with every
            session.
          </p>
        </div>

        {/* =====================================================
            PRINCIPLES
        ===================================================== */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            border
            border-white/[0.10]

            md:grid-cols-3

            lg:mt-20
          "
        >
          {principles.map((principle, index) => (
            <article
              key={principle.number}
              className={`
                group
                relative
                min-h-[300px]
                p-7
                transition-colors
                duration-300
                hover:bg-white/[0.025]

                sm:min-h-[320px]
                sm:p-9

                lg:min-h-[350px]
                lg:p-10

                ${
                  index !== principles.length - 1
                    ? "border-b border-white/[0.10] md:border-b-0 md:border-r"
                    : ""
                }
              `}
            >
              {/* Number */}

              <span
                className="
                  text-[12px]
                  font-bold
                  tracking-[0.12em]
                  text-[#ff3b24]
                "
              >
                {principle.number}
              </span>

              {/* Accent */}

              <div
                className="
                  mt-8
                  h-px
                  w-8
                  bg-white/20
                  transition-all
                  duration-300
                  group-hover:w-14
                  group-hover:bg-[#ff3b24]
                "
              />

              {/* Title */}

              <h3
                className="
                  mt-8
                  max-w-[280px]
                  font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                  text-[2rem]
                  font-normal
                  uppercase
                  leading-[0.9]
                  tracking-[-0.02em]
                  text-[#f3efe7]

                  sm:text-[2.2rem]

                  lg:text-[2.5rem]
                "
              >
                {principle.title}
              </h3>

              {/* Description */}

              <p
                className="
                  mt-6
                  max-w-[330px]
                  text-[13px]
                  leading-6
                  text-white/55

                  sm:text-[14px]
                  sm:leading-7
                "
              >
                {principle.text}
              </p>

              {/* Bottom accent */}

              <div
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
      </div>
    </section>
  );
}
