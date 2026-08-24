import { ArrowRight, Dumbbell, Footprints, Hand, Target } from "lucide-react";

import trainingImage from "../../assets/images/hero-group-ring.webp";

const experienceItems = [
  {
    icon: Target,
    number: "01",
    title: "TECHNIQUE",
    text: "Work on the fundamentals of boxing through structured drills and coach-guided practice.",
  },
  {
    icon: Hand,
    number: "02",
    title: "PADS & BAG",
    text: "Develop combinations, timing and accuracy through pad work and heavy-bag training.",
  },
  {
    icon: Footprints,
    number: "03",
    title: "MOVEMENT",
    text: "Build better footwork, coordination and movement while learning how to use your body efficiently.",
  },
  {
    icon: Dumbbell,
    number: "04",
    title: "CONDITIONING",
    text: "Improve stamina, strength and boxing-specific fitness as part of your regular training.",
  },
];

export default function AboutExperience() {
  return (
    <section
      aria-labelledby="about-experience-title"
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
              The Training Experience
            </span>
          </div>

          <h2
            id="about-experience-title"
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

              md:text-[6.6rem]

              lg:text-[7.8rem]
            "
          >
            Step By
            <br />
            <span className="text-[#ff3b24]">Step.</span>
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
            Boxing is learned through repetition, coaching and consistent
            practice. Training combines technical work with movement,
            conditioning and boxing-specific drills.
          </p>
        </div>

        {/* =====================================================
            EXPERIENCE GRID
        ===================================================== */}

        <div
          className="
            mt-14
            grid
            grid-cols-1
            gap-5

            lg:mt-20
            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-6
          "
        >
          {/* ===================================================
              IMAGE
          =================================================== */}

          <div
            className="
              relative
              min-h-[430px]
              overflow-hidden
              border
              border-white/[0.10]

              sm:min-h-[520px]

              lg:min-h-[650px]
            "
          >
            <img
              src={trainingImage}
              alt="Boxing training at Inferno Boxing Club"
              loading="lazy"
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                object-center
                grayscale
                transition-transform
                duration-700
                hover:scale-[1.03]
              "
            />

            {/* Image overlay */}

            <div
              aria-hidden="true"
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black
                via-black/25
                to-transparent
              "
            />

            <div
              aria-hidden="true"
              className="
                absolute
                inset-0
                bg-[#ff3b24]/[0.04]
                mix-blend-screen
              "
            />

            {/* Image label */}

            <div
              className="
                absolute
                bottom-0
                left-0
                right-0
                flex
                items-end
                justify-between
                gap-5
                p-6

                sm:p-8

                lg:p-10
              "
            >
              <div>
                <span
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-[#ff3b24]
                  "
                >
                  Inferno Boxing Club
                </span>

                <p
                  className="
                    mt-2
                    text-[12px]
                    uppercase
                    tracking-[0.08em]
                    text-white/70
                  "
                >
                  Hoodi · Whitefield
                </p>
              </div>

              <span
                className="
                  hidden
                  text-[4rem]
                  font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                  leading-none
                  text-white/[0.15]

                  sm:block

                  lg:text-[5rem]
                "
              >
                BOX
              </span>
            </div>
          </div>

          {/* ===================================================
              TRAINING ITEMS
          =================================================== */}

          <div
            className="
              grid
              grid-cols-1
              border
              border-white/[0.10]
              bg-[#0b0b0b]

              sm:grid-cols-2
            "
          >
            {experienceItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className={`
                    group
                    relative
                    min-h-[250px]
                    p-7
                    transition-colors
                    duration-300
                    hover:bg-white/[0.025]

                    sm:p-8

                    lg:min-h-[320px]
                    lg:p-9

                    ${index < 2 ? "border-b border-white/[0.08]" : ""}

                    ${
                      index % 2 === 0
                        ? "sm:border-r sm:border-white/[0.08]"
                        : ""
                    }
                  `}
                >
                  {/* Number + icon */}

                  <div className="flex items-center justify-between">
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
                        size-10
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
                      <Icon size={17} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Title */}

                  <h3
                    className="
                      mt-12
                      font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                      text-[2rem]
                      font-normal
                      uppercase
                      leading-[0.9]
                      tracking-[-0.02em]
                      text-[#f3efe7]

                      sm:text-[2.2rem]

                      lg:text-[2.45rem]
                    "
                  >
                    {item.title}
                  </h3>

                  {/* Text */}

                  <p
                    className="
                      mt-5
                      max-w-[300px]
                      text-[13px]
                      leading-6
                      text-white/50

                      sm:text-[14px]
                      sm:leading-7
                    "
                  >
                    {item.text}
                  </p>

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
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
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

            lg:mt-12
          "
        >
          <p
            className="
              max-w-[650px]
              text-[11px]
              leading-6
              uppercase
              tracking-[0.08em]
              text-white/35

              sm:text-[12px]
            "
          >
            Learn the fundamentals. Build your conditioning. Keep showing up.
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
              tracking-[0.15em]
              text-[#f3efe7]
              transition-colors
              duration-300
              hover:text-[#ff3b24]
            "
          >
            View Training Programs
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
      </div>
    </section>
  );
}
