import { ArrowDown } from "lucide-react";

const sessionRounds = [
  {
    number: "01",
    title: "Warm-Up",
    description:
      "Mobility, light cardio and joint preparation to get the body ready to train.",
  },
  {
    number: "02",
    title: "Conditioning",
    description:
      "Skipping, footwork drills or bodyweight work to develop boxing-specific fitness.",
  },
  {
    number: "03",
    title: "Fundamentals",
    description:
      "Technique-focused work covering stance, guard, footwork and core punch mechanics.",
  },
  {
    number: "04",
    title: "Pad & Bag Work",
    description:
      "Coach-led combinations, pad rounds and bag work designed to build timing and technique.",
  },
  {
    number: "05",
    title: "Cool Down",
    description:
      "Controlled recovery, breathing and mobility work to finish the session properly.",
  },
];

export default function SessionSection() {
  return (
    <section
      className="bg-[#080808] px-5 py-24 text-[#f3efe7] sm:px-8 lg:px-12 lg:py-32"
      aria-labelledby="session-title"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* ---------------------------------------------------------
            SECTION HEADER
        --------------------------------------------------------- */}

        <div className="max-w-[900px]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-7 bg-[#ff3b24]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff3b24] sm:text-xs">
              Inside a Session
            </span>
          </div>

          <h2
            id="session-title"
            className="max-w-[850px] font-[Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif] text-[clamp(3rem,7vw,6.8rem)] uppercase leading-[0.88] tracking-[-0.035em] text-[#f3efe7]"
          >
            What a Class Can Look Like
          </h2>

          <p className="mt-8 max-w-[780px] text-base leading-7 text-[#c9c2b8] sm:text-lg sm:leading-8">
            An example structure only — the exact format can vary by coach and
            program. Confirm the current class structure with the club.
          </p>
        </div>

        {/* ---------------------------------------------------------
            SESSION TIMELINE
        --------------------------------------------------------- */}

        <div className="mt-16 border-t border-[#292929]">
          {sessionRounds.map((round) => (
            <div
              key={round.number}
              className="group grid border-b border-[#292929] py-8 transition-colors duration-300 sm:py-9 lg:grid-cols-[130px_250px_1fr] lg:items-center lg:gap-8 lg:py-10"
            >
              {/* ROUND NUMBER */}

              <div className="mb-5 flex items-center gap-2 lg:mb-0 lg:block">
                <span className="font-[Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif] text-2xl uppercase leading-none text-[#858078] sm:text-3xl">
                  Round
                </span>

                <span className="font-[Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif] text-2xl leading-none text-[#ff3b24] sm:text-3xl">
                  {round.number}
                </span>
              </div>

              {/* TITLE */}

              <h3 className="text-xl font-black uppercase tracking-tight text-[#f3efe7] sm:text-2xl">
                {round.title}
              </h3>

              {/* DESCRIPTION */}

              <p className="mt-3 max-w-[700px] text-sm leading-6 text-[#bdb6ad] sm:text-base sm:leading-7 lg:mt-0">
                {round.description}
              </p>
            </div>
          ))}
        </div>

        {/* ---------------------------------------------------------
            SMALL VISUAL INDICATOR
        --------------------------------------------------------- */}

        <div className="mt-10 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3 text-[#625e58]">
            <span className="h-8 w-px bg-[#292929]" />

            <ArrowDown
              size={16}
              strokeWidth={1.5}
              className="text-[#ff3b24]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
