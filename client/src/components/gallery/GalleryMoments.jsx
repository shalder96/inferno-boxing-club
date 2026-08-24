import { ArrowRight, Dumbbell, Users, Zap } from "lucide-react";

import boxingFloor from "../../assets/images/boxing-floor.webp";
import stretchingSession from "../../assets/images/stretching-session.webp";
import groupTraining from "../../assets/images/group-training.webp";

const moments = [
  {
    number: "01",
    label: "TRAINING",
    title: "Built On The Floor",
    description:
      "Every session starts with movement, technique and repetition. The goal is to build skills you can carry into every round.",
    image: boxingFloor,
    icon: Dumbbell,
  },
  {
    number: "02",
    label: "COMMUNITY",
    title: "Train Together",
    description:
      "Boxing is an individual discipline, but the training environment matters. Learn, work and improve alongside the community.",
    image: groupTraining,
    icon: Users,
  },
  {
    number: "03",
    label: "CONDITIONING",
    title: "Earn Your Fitness",
    description:
      "Boxing-specific conditioning develops stamina, coordination and strength while keeping the work connected to the sport.",
    image: stretchingSession,
    icon: Zap,
  },
];

export default function GalleryMoments() {
  return (
    <section
      aria-labelledby="gallery-moments-title"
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

                  sm:text-[11px]
                "
              >
                More Than A Workout
              </span>
            </div>

            <h2
              id="gallery-moments-title"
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

                sm:text-[5.5rem]

                md:text-[6.5rem]

                lg:text-[7.5rem]
              "
            >
              Inside The
              <br />
              <span className="text-[#ff3b24]">Work.</span>
            </h2>
          </div>

          <p
            className="
              max-w-[650px]
              text-[14px]
              leading-7
              text-white/50

              sm:text-[15px]
              sm:leading-8

              lg:text-[16px]
              lg:leading-8
            "
          >
            Boxing training is a combination of technical learning, physical
            preparation and the people you train alongside. These are the
            moments that make up the experience.
          </p>
        </div>

        {/* =====================================================
            MOMENT CARDS
        ===================================================== */}

        <div
          className="
            mt-14
            grid
            grid-cols-1
            gap-4

            md:grid-cols-2

            lg:mt-20
            lg:grid-cols-3
          "
        >
          {moments.map((moment) => {
            const Icon = moment.icon;

            return (
              <article
                key={moment.number}
                className="
                  group
                  relative
                  overflow-hidden
                  border
                  border-white/[0.10]
                  bg-[#101010]
                "
              >
                {/* Image */}

                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={moment.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="
                      h-full
                      w-full
                      object-cover
                      grayscale
                      transition-transform
                      duration-700
                      group-hover:scale-[1.04]
                    "
                  />

                  <div
                    aria-hidden="true"
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/80
                      via-black/15
                      to-transparent
                    "
                  />

                  {/* Number */}

                  <span
                    className="
                      absolute
                      left-5
                      top-5
                      text-[10px]
                      font-bold
                      tracking-[0.15em]
                      text-[#ff3b24]

                      sm:left-6
                      sm:top-6
                    "
                  >
                    {moment.number}
                  </span>

                  {/* Icon */}

                  <div
                    className="
                      absolute
                      bottom-5
                      right-5
                      flex
                      size-10
                      items-center
                      justify-center
                      border
                      border-white/20
                      bg-black/30
                      text-white/70
                      backdrop-blur-sm

                      sm:bottom-6
                      sm:right-6
                    "
                  >
                    <Icon size={17} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}

                <div className="p-6 sm:p-7">
                  <span
                    className="
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.2em]
                      text-[#ff3b24]
                    "
                  >
                    {moment.label}
                  </span>

                  <h3
                    className="
                      mt-3
                      font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                      text-[2.4rem]
                      font-normal
                      uppercase
                      leading-[0.88]
                      tracking-[-0.02em]
                      text-[#f3efe7]

                      sm:text-[2.7rem]
                    "
                  >
                    {moment.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      text-[13px]
                      leading-6
                      text-white/40

                      sm:text-[14px]
                      sm:leading-7
                    "
                  >
                    {moment.description}
                  </p>

                  <div
                    className="
                      mt-6
                      flex
                      items-center
                      gap-3
                      border-t
                      border-white/[0.08]
                      pt-5
                    "
                  >
                    <span
                      className="
                        text-[8px]
                        font-bold
                        uppercase
                        tracking-[0.16em]
                        text-white/25
                      "
                    >
                      Inferno Boxing Club
                    </span>

                    <span className="h-px flex-1 bg-white/[0.08]" />

                    <ArrowRight
                      size={14}
                      className="
                        text-[#ff3b24]
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                      strokeWidth={1.7}
                    />
                  </div>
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
      </div>
    </section>
  );
}
