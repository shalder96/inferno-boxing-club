import { ArrowUpRight, Check } from "lucide-react";

const levels = [
  {
    number: "01",
    label: "START HERE",
    title: "BEGINNER",
    description:
      "A structured starting point for people who are completely new to boxing and want to learn the fundamentals properly.",
    features: [
      "No previous boxing experience required",
      "Stance, guard & footwork basics",
      "Introductory pad and bag work",
    ],
  },
  {
    number: "02",
    label: "BUILD FITNESS",
    title: "FITNESS",
    description:
      "Boxing-based training focused on movement, stamina, strength and conditioning while keeping technique at the centre.",
    features: [
      "Boxing-focused conditioning",
      "Combination drills",
      "Bag work and movement training",
    ],
    featured: true,
  },
  {
    number: "03",
    label: "LEVEL UP",
    title: "ADVANCED",
    description:
      "For learners who have progressed beyond the fundamentals and want to continue developing their boxing skills.",
    features: [
      "Combination punching & defence",
      "Controlled pad work",
      "Movement & ring craft drills",
    ],
  },
];

export default function AboutLevels() {
  return (
    <section
      aria-labelledby="about-levels-title"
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
            SECTION HEADER
        ===================================================== */}

        <div className="max-w-[850px]">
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
              Training For Every Level
            </span>
          </div>

          <h2
            id="about-levels-title"
            className="
              mt-7
              font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
              text-[3.8rem]
              font-normal
              uppercase
              leading-[0.86]
              tracking-[-0.04em]
              text-[#f3efe7]

              min-[390px]:text-[4.3rem]

              sm:text-[5.7rem]

              md:text-[6.7rem]

              lg:text-[8rem]
            "
          >
            Find Your
            <br />
            <span className="text-[#ff3b24]">Level.</span>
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
            Whether you're stepping into a boxing gym for the first time or
            continuing your development, training can be approached according to
            your current experience and goals.
          </p>
        </div>

        {/* =====================================================
            LEVEL CARDS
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
          {levels.map((level) => (
            <article
              key={level.number}
              className={`
                group
                relative
                flex
                min-h-[470px]
                flex-col
                overflow-hidden
                border
                p-7
                transition-all
                duration-300

                sm:p-8

                lg:p-10

                ${
                  level.featured
                    ? "border-[#ff3b24] bg-[#0c0c0c]"
                    : "border-white/[0.10] bg-[#101010] hover:border-white/[0.25]"
                }
              `}
            >
              {/* =================================================
                  TOP ROW
              ================================================= */}

              <div className="flex items-center justify-between">
                <span
                  className="
                    text-[12px]
                    font-bold
                    tracking-[0.12em]
                    text-[#ff3b24]
                  "
                >
                  {level.number}
                </span>

                {level.featured && (
                  <span
                    className="
                      border
                      border-[#ff3b24]/40
                      px-3
                      py-1.5
                      text-[8px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-[#ff3b24]
                    "
                  >
                    Popular Focus
                  </span>
                )}
              </div>

              {/* =================================================
                  LABEL
              ================================================= */}

              <p
                className="
                  mt-12
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.22em]
                  text-[#ff3b24]

                  sm:text-[10px]
                "
              >
                {level.label}
              </p>

              {/* =================================================
                  TITLE
              ================================================= */}

              <h3
                className="
                  mt-5
                  font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                  text-[2.6rem]
                  font-normal
                  uppercase
                  leading-[0.9]
                  tracking-[-0.02em]
                  text-[#f3efe7]

                  sm:text-[3rem]

                  lg:text-[3.2rem]
                "
              >
                {level.title}
              </h3>

              {/* =================================================
                  DESCRIPTION
              ================================================= */}

              <p
                className="
                  mt-6
                  max-w-[340px]
                  text-[13px]
                  leading-6
                  text-white/55

                  sm:text-[14px]
                  sm:leading-7
                "
              >
                {level.description}
              </p>

              {/* =================================================
                  FEATURES
              ================================================= */}

              <ul
                className="
                  mt-8
                  space-y-4
                  border-t
                  border-white/[0.08]
                  pt-6
                "
              >
                {level.features.map((feature) => (
                  <li
                    key={feature}
                    className="
                      flex
                      items-start
                      gap-3
                      text-[11px]
                      leading-5
                      text-white/65

                      sm:text-[12px]
                    "
                  >
                    <span
                      className="
                        mt-0.5
                        flex
                        size-4
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-[#ff3b24]/40
                      "
                    >
                      <Check size={9} className="text-[#ff3b24]" />
                    </span>

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* =================================================
                  CTA
              ================================================= */}

              <div className="mt-auto pt-10">
                <a
                  href="/boxing-classes"
                  className="
                    inline-flex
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
                  <span>Explore Training</span>

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.8}
                    className="
                      transition-transform
                      duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                    "
                  />
                </a>
              </div>

              {/* =================================================
                  BOTTOM ACCENT
              ================================================= */}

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
      </div>
    </section>
  );
}
