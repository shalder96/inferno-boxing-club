const coaches = [
  {
    initials: "MM",
    name: "Mikel Meitei",
    role: "Head Coach",
  },
  {
    initials: "BS",
    name: "Bijoy Singh",
    role: "Assistant Coach",
  },
  {
    initials: "S",
    name: "Sanjit",
    role: "Coach",
  },
  {
    initials: "C",
    name: "Century",
    role: "Coach",
  },
];

export default function CoachsPreview() {
  return (
    <section
      className="
        border-y border-[#292929]
        bg-[#151314]
        px-5 py-24
        text-[#f3efe7]
        sm:px-8
        lg:px-12 lg:py-32
      "
      aria-labelledby="coaches-title"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div className="max-w-[900px]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-7 bg-[#ff3b24]" />

            <span
              className="
                text-[11px]
                font-bold
                uppercase
                tracking-[0.28em]
                text-[#ff3b24]
                sm:text-xs
              "
            >
              Your Coaches
            </span>
          </div>

          <h2
            id="coaches-title"
            className="
              max-w-[900px]
              font-[Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif]
              text-[clamp(3rem,7vw,6.8rem)]
              uppercase
              leading-[0.88]
              tracking-[-0.035em]
              text-[#f3efe7]
            "
          >
            Trained by the floor,
            <br />
            not a script.
          </h2>

          <p
            className="
              mt-8
              max-w-[780px]
              text-base
              leading-7
              text-[#c9c2b8]
              sm:text-lg
              sm:leading-8
            "
          >
            Meet the coaching team behind the sessions at Inferno Boxing Club.
            Training is built around real floor coaching, technique and
            progression.
          </p>
        </div>

        {/* =====================================================
            COACH GRID
        ===================================================== */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            border-l
            border-t
            border-[#292929]
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {coaches.map((coach, index) => (
            <article
              key={coach.name}
              className="
                group
                relative
                min-h-[360px]
                border-b
                border-r
                border-[#292929]
                p-7
                transition-colors
                duration-300
                hover:bg-[#1b191a]
                sm:min-h-[390px]
                sm:p-8
                lg:min-h-[430px]
                lg:p-9
              "
            >
              {/* TOP NUMBER */}

              <div className="flex items-start justify-between">
                <span
                  className="
                    font-[Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif]
                    text-2xl
                    leading-none
                    text-[#ff3b24]
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span
                  className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-[#625e58]
                  "
                >
                  Coach
                </span>
              </div>

              {/* AVATAR */}

              <div
                className="
                  mt-14
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  border
                  border-[#3a3737]
                  bg-[#0b0b0b]
                  transition-all
                  duration-300
                  group-hover:border-[#ff3b24]
                  group-hover:bg-[#ff3b24]
                  sm:h-28
                  sm:w-28
                "
                aria-hidden="true"
              >
                <span
                  className="
                    font-[Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif]
                    text-3xl
                    uppercase
                    tracking-wide
                    text-[#f3efe7]
                    transition-colors
                    duration-300
                    group-hover:text-[#080808]
                    sm:text-4xl
                  "
                >
                  {coach.initials}
                </span>
              </div>

              {/* COACH INFORMATION */}

              <div className="mt-8">
                <h3
                  className="
                    font-[Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif]
                    text-2xl
                    uppercase
                    leading-none
                    tracking-wide
                    text-[#f3efe7]
                    sm:text-3xl
                  "
                >
                  {coach.name}
                </h3>

                <p
                  className="
                    mt-3
                    text-[11px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-[#ffb020]
                  "
                >
                  {coach.role}
                </p>
              </div>

              {/* BOTTOM LINE */}

              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  h-[2px]
                  w-0
                  bg-[#ff3b24]
                  transition-all
                  duration-300
                  group-hover:w-full
                "
              />
            </article>
          ))}
        </div>

        {/* =====================================================
            VERIFICATION NOTE
        ===================================================== */}

        <div
          className="
            mt-8
            border-l-2
            border-[#ff3b24]
            bg-[#0d0d0d]
            px-5
            py-4
            sm:px-6
          "
        >
          <p
            className="
              text-xs
              leading-6
              text-[#8f8982]
              sm:text-sm
            "
          >
            Coach biographies, experience, photographs and credentials will be
            added after verification with the club.
          </p>
        </div>
      </div>
    </section>
  );
}
