import { ArrowRight, Check, Clock3, Shirt, Target, Zap } from "lucide-react";

const expectations = [
  {
    number: "01",
    icon: Clock3,
    title: "ARRIVE READY",
    text: "Come prepared to train and give yourself enough time to settle in before your session.",
  },
  {
    number: "02",
    icon: Target,
    title: "LEARN THE BASICS",
    text: "New to boxing? Start with the fundamentals and build your technique step by step.",
  },
  {
    number: "03",
    icon: Zap,
    title: "TRAIN WITH PURPOSE",
    text: "Expect boxing drills, movement, technique work and conditioning as part of your training.",
  },
  {
    number: "04",
    icon: Shirt,
    title: "KEEP IT PRACTICAL",
    text: "Wear comfortable training clothes and bring what you normally need for a physical training session.",
  },
];

const firstSessionPoints = [
  "You do not need previous boxing experience to start.",
  "Tell the coach about your experience and training goals.",
  "Focus on learning the technique rather than trying to do everything at once.",
  "Ask questions whenever you're unsure about a movement or drill.",
];

export default function ClassesExpect() {
  return (
    <section
      aria-labelledby="classes-expect-title"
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
                Before You Train
              </span>
            </div>

            <h2
              id="classes-expect-title"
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

                lg:text-[7.5rem]
              "
            >
              Know What
              <br />
              <span className="text-[#ff3b24]">To Expect.</span>
            </h2>
          </div>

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
            Starting something new is easier when you know what the experience
            looks like. Your training will build progressively around your
            current level, technique and goals.
          </p>
        </div>

        {/* =====================================================
            EXPECTATION GRID
        ===================================================== */}

        <div
          className="
            mt-14
            grid
            grid-cols-1
            gap-px
            overflow-hidden
            border
            border-white/[0.10]
            bg-white/[0.08]

            sm:grid-cols-2

            lg:mt-20
            lg:grid-cols-4
          "
        >
          {expectations.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="
                  group
                  relative
                  min-h-[280px]
                  bg-[#0b0b0b]
                  p-7
                  transition-colors
                  duration-300
                  hover:bg-[#101010]

                  sm:p-8

                  lg:min-h-[330px]
                  lg:p-9
                "
              >
                {/* Number */}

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

                  <Icon
                    size={20}
                    strokeWidth={1.5}
                    className="
                      text-white/30
                      transition-colors
                      duration-300
                      group-hover:text-[#ff3b24]
                    "
                  />
                </div>

                {/* Title */}

                <h3
                  className="
                    mt-12
                    font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                    text-[1.9rem]
                    font-normal
                    uppercase
                    leading-[0.9]
                    tracking-[-0.02em]
                    text-[#f3efe7]

                    sm:text-[2.1rem]

                    lg:text-[2.25rem]
                  "
                >
                  {item.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    mt-5
                    text-[13px]
                    leading-6
                    text-white/45

                    sm:text-[14px]
                    sm:leading-7
                  "
                >
                  {item.text}
                </p>

                {/* Bottom line */}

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
            FIRST SESSION
        ===================================================== */}

        <div
          className="
            mt-6
            grid
            grid-cols-1
            overflow-hidden
            border
            border-white/[0.10]
            bg-[#0b0b0b]

            lg:grid-cols-[0.8fr_1.2fr]
          "
        >
          {/* LEFT */}

          <div
            className="
              border-b
              border-white/[0.08]
              p-7

              sm:p-9

              lg:border-b-0
              lg:border-r
              lg:p-10
            "
          >
            <span
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.22em]
                text-[#ff3b24]
              "
            >
              Your First Session
            </span>

            <h3
              className="
                mt-5
                max-w-[430px]
                font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                text-[2.5rem]
                font-normal
                uppercase
                leading-[0.88]
                tracking-[-0.02em]
                text-[#f3efe7]

                sm:text-[3rem]

                lg:text-[3.5rem]
              "
            >
              Start Simple.
              <br />
              <span className="text-[#ff3b24]">Build From There.</span>
            </h3>

            <p
              className="
                mt-5
                max-w-[500px]
                text-[13px]
                leading-6
                text-white/45

                sm:text-[14px]
                sm:leading-7
              "
            >
              If this is your first time boxing, the priority is learning the
              movement and getting comfortable with the basics — not trying to
              look like an experienced boxer on day one.
            </p>
          </div>

          {/* RIGHT */}

          <div className="p-7 sm:p-9 lg:p-10">
            <p
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.22em]
                text-white/30
              "
            >
              A few things to remember
            </p>

            <ul className="mt-6 space-y-4">
              {firstSessionPoints.map((point) => (
                <li
                  key={point}
                  className="
                    flex
                    items-start
                    gap-3
                    text-[13px]
                    leading-6
                    text-white/60

                    sm:text-[14px]
                    sm:leading-7
                  "
                >
                  <span
                    className="
                      mt-1
                      flex
                      size-5
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-[#ff3b24]/35
                    "
                  >
                    <Check size={10} className="text-[#ff3b24]" />
                  </span>

                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <a
              href="/contact"
              className="
                group
                mt-8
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
              Have Questions?
              <ArrowRight
                size={15}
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
      </div>
    </section>
  );
}
