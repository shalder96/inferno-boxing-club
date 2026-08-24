// src/

import { ArrowRight, Award, UserRound } from "lucide-react";

import { Link } from "react-router-dom";

// const trainers = [
//   {
//     name: "...",
//     role: "...",
//     image: "...",
//     experience: "...",
//     credentials: "...",
//     specialties: [],
//     bio: "...",
//   },
// ];

const trainerProfiles = [
  {
    id: "trainer-01",
    status: "PROFILE COMING SOON",
    title: "COACHING TEAM",
    description:
      "Trainer profiles, coaching backgrounds and qualifications will be added here once the club confirms the official information.",
  },
];

export default function TrainersProfiles() {
  return (
    <section
      aria-labelledby="trainers-profiles-title"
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
                Meet The Team
              </span>
            </div>

            <h2
              id="trainers-profiles-title"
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
              The People
              <br />
              <span className="text-[#ff3b24]">Behind It.</span>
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
              Great training depends on good coaching. This space will introduce
              the people behind Inferno's training once their official profiles
              and credentials are confirmed.
            </p>
          </div>
        </div>

        {/* =====================================================
            PROFILE PLACEHOLDER
        ===================================================== */}

        <div className="mt-14 lg:mt-20">
          {trainerProfiles.map((trainer) => (
            <article
              key={trainer.id}
              className="
                relative
                overflow-hidden
                border
                border-white/[0.10]
                bg-[#0b0b0b]
              "
            >
              <div
                className="
                  grid
                  grid-cols-1

                  lg:grid-cols-[0.8fr_1.2fr]
                "
              >
                {/* =================================================
                    VISUAL PLACEHOLDER
                ================================================= */}

                <div
                  className="
                    relative
                    min-h-[340px]
                    overflow-hidden
                    border-b
                    border-white/[0.08]
                    bg-[#080808]

                    sm:min-h-[420px]

                    lg:min-h-[500px]
                    lg:border-b-0
                    lg:border-r
                  "
                >
                  {/* Decorative boxing ring lines */}

                  <div
                    aria-hidden="true"
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      h-[190px]
                      w-[280px]
                      -translate-x-1/2
                      -translate-y-1/2
                      rotate-[-8deg]
                      border
                      border-[#ff3b24]/20

                      sm:h-[230px]
                      sm:w-[340px]

                      lg:h-[280px]
                      lg:w-[420px]
                    "
                  />

                  <div
                    aria-hidden="true"
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      h-[145px]
                      w-[235px]
                      -translate-x-1/2
                      -translate-y-1/2
                      rotate-[-8deg]
                      border
                      border-white/[0.05]

                      sm:h-[180px]
                      sm:w-[290px]

                      lg:h-[220px]
                      lg:w-[360px]
                    "
                  />

                  {/* Icon */}

                  <div
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      flex
                      size-20
                      -translate-x-1/2
                      -translate-y-1/2
                      items-center
                      justify-center
                      border
                      border-white/[0.10]
                      bg-[#0b0b0b]
                      text-white/20

                      sm:size-24
                    "
                  >
                    <UserRound size={34} strokeWidth={1} />
                  </div>

                  {/* Corner label */}

                  <div
                    className="
                      absolute
                      bottom-6
                      left-6

                      sm:bottom-8
                      sm:left-8
                    "
                  >
                    <span
                      className="
                        text-[9px]
                        font-bold
                        uppercase
                        tracking-[0.18em]
                        text-[#ff3b24]
                      "
                    >
                      Inferno Boxing Club
                    </span>

                    <p
                      className="
                        mt-1
                        text-[10px]
                        uppercase
                        tracking-[0.1em]
                        text-white/30
                      "
                    >
                      Hoodi · Whitefield
                    </p>
                  </div>
                </div>

                {/* =================================================
                    INFORMATION
                ================================================= */}

                <div
                  className="
                    flex
                    flex-col
                    justify-center
                    p-7

                    sm:p-9

                    lg:p-12
                  "
                >
                  <div className="flex items-center gap-3">
                    <Award
                      size={17}
                      className="text-[#ff3b24]"
                      strokeWidth={1.6}
                    />

                    <span
                      className="
                        text-[9px]
                        font-bold
                        uppercase
                        tracking-[0.2em]
                        text-[#ff3b24]
                      "
                    >
                      {trainer.status}
                    </span>
                  </div>

                  <h3
                    className="
                      mt-7
                      font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                      text-[3rem]
                      font-normal
                      uppercase
                      leading-[0.86]
                      tracking-[-0.03em]
                      text-[#f3efe7]

                      sm:text-[3.6rem]

                      lg:text-[4.5rem]
                    "
                  >
                    {trainer.title}
                  </h3>

                  <p
                    className="
                      mt-6
                      max-w-[560px]
                      text-[13px]
                      leading-6
                      text-white/45

                      sm:text-[14px]
                      sm:leading-7
                    "
                  >
                    {trainer.description}
                  </p>

                  {/* Data requirements */}

                  <div
                    className="
                      mt-8
                      grid
                      grid-cols-2
                      gap-3

                      sm:grid-cols-3
                    "
                  >
                    <div
                      className="
                        border
                        border-white/[0.08]
                        p-4
                      "
                    >
                      <span
                        className="
                          block
                          text-[8px]
                          font-bold
                          uppercase
                          tracking-[0.16em]
                          text-white/25
                        "
                      >
                        Experience
                      </span>

                      <span
                        className="
                          mt-2
                          block
                          text-[10px]
                          uppercase
                          text-white/45
                        "
                      >
                        To be confirmed
                      </span>
                    </div>

                    <div
                      className="
                        border
                        border-white/[0.08]
                        p-4
                      "
                    >
                      <span
                        className="
                          block
                          text-[8px]
                          font-bold
                          uppercase
                          tracking-[0.16em]
                          text-white/25
                        "
                      >
                        Credentials
                      </span>

                      <span
                        className="
                          mt-2
                          block
                          text-[10px]
                          uppercase
                          text-white/45
                        "
                      >
                        To be confirmed
                      </span>
                    </div>

                    <div
                      className="
                        col-span-2
                        border
                        border-white/[0.08]
                        p-4

                        sm:col-span-1
                      "
                    >
                      <span
                        className="
                          block
                          text-[8px]
                          font-bold
                          uppercase
                          tracking-[0.16em]
                          text-white/25
                        "
                      >
                        Role
                      </span>

                      <span
                        className="
                          mt-2
                          block
                          text-[10px]
                          uppercase
                          text-white/45
                        "
                      >
                        To be confirmed
                      </span>
                    </div>
                  </div>

                  {/* Contact */}

                  <Link
                    to="/contact"
                    className="
                      group
                      mt-8
                      inline-flex
                      w-fit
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
                    Ask About Coaching
                    <ArrowRight
                      size={15}
                      strokeWidth={1.8}
                      className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    />
                  </Link>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="
                  absolute
                  bottom-0
                  left-0
                  h-[2px]
                  w-full
                  bg-[#ff3b24]/40
                "
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
