import { Clock, MapPin } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

export default function ClassesSchedule() {
  return (
    <section
      aria-labelledby="classes-schedule-title"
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
                Training Schedule
              </span>
            </div>

            <h2
              id="classes-schedule-title"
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
              Find A
              <br />
              <span className="text-[#ff3b24]">Time.</span>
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
              Inferno Boxing Club has morning and evening availability
              throughout the week. Contact the club to confirm the session that
              matches your training plan.
            </p>

            {/* Location */}

            <div
              className="
                mt-6
                flex
                items-start
                gap-3
                text-[11px]
                text-white/45
              "
            >
              <MapPin
                size={16}
                className="mt-0.5 shrink-0 text-[#ff3b24]"
                strokeWidth={1.6}
              />

              <span>
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.line2}
                <br />
                {siteConfig.address.line3}
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
            SCHEDULE
        ===================================================== */}

        <div
          className="
            mt-14
            border-y
            border-white/[0.10]

            lg:mt-20
          "
        >
          {siteConfig.hours.map((dayInfo, index) => {
            const isWeekend =
              dayInfo.day === "Saturday" || dayInfo.day === "Sunday";

            return (
              <div
                key={dayInfo.day}
                className="
                  group
                  relative
                  grid
                  grid-cols-[1fr_auto]
                  items-center
                  gap-5
                  border-b
                  border-white/[0.08]
                  py-5
                  last:border-b-0

                  sm:grid-cols-[150px_1fr]
                  sm:gap-8

                  lg:grid-cols-[180px_1fr]
                  lg:py-6
                "
              >
                {/* Day */}

                <div className="flex items-center gap-3">
                  <span
                    className={`
                      size-1.5
                      shrink-0
                      rounded-full
                      ${isWeekend ? "bg-white/25" : "bg-[#ff3b24]"}
                    `}
                  />

                  <span
                    className="
                      text-[11px]
                      font-bold
                      uppercase
                      tracking-[0.12em]
                      text-[#f3efe7]

                      sm:text-[12px]
                    "
                  >
                    {dayInfo.day}
                  </span>
                </div>

                {/* Slots */}

                <div
                  className="
                    flex
                    flex-col
                    items-end
                    gap-1.5

                    sm:flex-row
                    sm:items-center
                    sm:gap-3
                  "
                >
                  {dayInfo.slots.map((slot) => (
                    <span
                      key={slot}
                      className="
                        inline-flex
                        items-center
                        gap-2
                        border
                        border-white/[0.08]
                        bg-white/[0.02]
                        px-3
                        py-2
                        text-[9px]
                        font-medium
                        tracking-[0.03em]
                        text-white/55

                        sm:px-4
                        sm:text-[10px]

                        lg:text-[11px]
                      "
                    >
                      <Clock
                        size={12}
                        className="text-[#ff3b24]"
                        strokeWidth={1.6}
                      />

                      {slot}
                    </span>
                  ))}
                </div>

                {/* Hover line */}

                <span
                  aria-hidden="true"
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-[1px]
                    w-0
                    bg-[#ff3b24]
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />
              </div>
            );
          })}
        </div>

        {/* =====================================================
            NOTE
        ===================================================== */}

        <div
          className="
            mt-8
            flex
            flex-col
            gap-5

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p
            className="
              max-w-[700px]
              text-[10px]
              leading-6
              uppercase
              tracking-[0.07em]
              text-white/30

              sm:text-[11px]
            "
          >
            Session availability may vary. Confirm your preferred class time
            directly with the club before visiting.
          </p>

          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="
              inline-flex
              shrink-0
              items-center
              gap-2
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
            Call {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
