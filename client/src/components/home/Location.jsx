import {
  ArrowRight,
  Clock3,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";

const address =
  "3rd Floor, 10/1 B, ITPL Main Rd, above The Detailing Mafia, next to Sundaram Motors, Hoodi, KEB Colony, Industrial Area, Whitefield, Bengaluru, Karnataka 560048";

const phone = "+91 90350 93423";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Inferno+Boxing+Club+Hoodi+Whitefield+Bengaluru";

const whatsappUrl =
  "https://wa.me/919035093423?text=Hi%20Inferno%20Boxing%20Club%2C%20I%27d%20like%20to%20know%20more%20about%20boxing%20classes.";

const areas = [
  "Hoodi",
  "Whitefield",
  "ITPL",
  "Mahadevapura",
  "Kundalahalli",
  "Brookefield",
  "KR Puram",
  "Marathahalli",
];

export default function Location() {
  return (
    <section
      aria-labelledby="location-preview-title"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#0b0b0b]
        px-5
        py-20
        text-[#f3efe7]

        sm:px-8
        sm:py-24

        lg:px-12
        lg:py-32
      "
    >
      <div className="mx-auto w-full max-w-[1180px]">
        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div className="max-w-[850px]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-7 bg-[#ff3b24]" />

            <span
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.28em]
                text-[#ff3b24]

                sm:text-[11px]
              "
            >
              Find Us
            </span>
          </div>

          <h2
            id="location-preview-title"
            className="
              font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
              text-[3.4rem]
              font-normal
              uppercase
              leading-[0.88]
              tracking-[-0.035em]
              text-[#f3efe7]

              min-[390px]:text-[3.8rem]

              sm:text-[5rem]

              md:text-[5.8rem]

              lg:text-[6.5rem]

              xl:text-[7rem]
            "
          >
            Train in the
            <br />
            Heart of
            <br />
            Whitefield
          </h2>
        </div>

        {/* =====================================================
            MAIN LOCATION GRID
        ===================================================== */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            border
            border-white/[0.10]

            lg:mt-16
            lg:grid-cols-[0.9fr_1.1fr]
          "
        >
          {/* ===================================================
              LEFT — LOCATION DETAILS
          =================================================== */}

          <div
            className="
              border-b
              border-white/[0.10]
              p-6

              sm:p-8

              lg:border-b-0
              lg:border-r
              lg:p-10
              xl:p-12
            "
          >
            {/* ADDRESS */}

            <div className="flex items-start gap-4">
              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  border
                  border-[#ff3b24]/40
                  text-[#ff3b24]
                "
              >
                <MapPin size={18} strokeWidth={1.7} />
              </div>

              <div>
                <p
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-white/35
                  "
                >
                  Address
                </p>

                <p
                  className="
                    mt-2
                    max-w-[470px]
                    text-[14px]
                    leading-6
                    text-white/65

                    sm:text-[15px]
                    sm:leading-7
                  "
                >
                  {address}
                </p>
              </div>
            </div>

            {/* DIVIDER */}

            <div className="my-8 h-px bg-white/[0.08]" />

            {/* PHONE */}

            <a
              href="tel:+919035093423"
              className="
                group
                flex
                items-center
                gap-4
              "
            >
              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  border
                  border-white/[0.12]
                  text-white/70
                  transition-colors
                  duration-300
                  group-hover:border-[#ff3b24]/50
                  group-hover:text-[#ff3b24]
                "
              >
                <Phone size={17} strokeWidth={1.7} />
              </div>

              <div>
                <p
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-white/35
                  "
                >
                  Phone
                </p>

                <p
                  className="
                    mt-1
                    text-[15px]
                    font-bold
                    tracking-[0.03em]
                    text-[#f3efe7]
                  "
                >
                  {phone}
                </p>
              </div>
            </a>

            {/* DIVIDER */}

            <div className="my-8 h-px bg-white/[0.08]" />

            {/* HOURS */}

            <div className="flex items-start gap-4">
              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  border
                  border-white/[0.12]
                  text-white/60
                "
              >
                <Clock3 size={17} strokeWidth={1.7} />
              </div>

              <div>
                <p
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-white/35
                  "
                >
                  Training Hours
                </p>

                <p
                  className="
                    mt-2
                    text-[14px]
                    leading-6
                    text-white/65

                    sm:text-[15px]
                    sm:leading-7
                  "
                >
                  Mon–Fri 6–11 AM &amp; 5–9 PM
                  <br />
                  Sat 7–11 AM &amp; 5–8 PM
                  <br />
                  Sun 8–11 AM
                </p>
              </div>
            </div>

            {/* AREAS */}

            <div className="mt-10">
              <p
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.2em]
                  text-white/35
                "
              >
                Serving Boxing Learners Across
              </p>

              <div
                className="
                  mt-4
                  flex
                  flex-wrap
                  gap-2
                "
              >
                {areas.map((area) => (
                  <span
                    key={area}
                    className="
                      border
                      border-white/[0.10]
                      px-3
                      py-2
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.12em]
                      text-white/50
                      transition-colors
                      duration-300
                      hover:border-[#ff3b24]/50
                      hover:text-[#f3efe7]
                    "
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* ACTIONS */}

            <div
              className="
                mt-10
                flex
                flex-col
                gap-3

                sm:flex-row
              "
            >
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  min-h-[52px]
                  flex-1
                  items-center
                  justify-center
                  gap-3
                  bg-[#ff3b24]
                  px-5
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.14em]
                  text-white
                  transition-all
                  duration-300
                  hover:bg-[#e9321d]
                "
              >
                <Navigation size={16} strokeWidth={1.8} />

                <span>Get Directions</span>

                <ArrowRight size={15} strokeWidth={1.8} />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  min-h-[52px]
                  flex-1
                  items-center
                  justify-center
                  gap-3
                  border
                  border-white/[0.14]
                  px-5
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.14em]
                  text-[#f3efe7]
                  transition-all
                  duration-300
                  hover:border-[#ff3b24]
                  hover:text-[#ff3b24]
                "
              >
                <MessageCircle size={17} strokeWidth={1.8} />

                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* ===================================================
              RIGHT — MAP / LOCATION VISUAL
          =================================================== */}

          <div
            className="
              relative
              min-h-[420px]
              overflow-hidden
              bg-[#101010]

              sm:min-h-[500px]

              lg:min-h-full
            "
          >
            {/* GRID */}

            <div
              aria-hidden="true"
              className="
                absolute
                inset-0
                opacity-[0.08]
                [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)]
                [background-size:50px_50px]
              "
            />

            {/* RADIAL GLOW */}

            <div
              aria-hidden="true"
              className="
                absolute
                left-1/2
                top-1/2
                h-[320px]
                w-[320px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-[#ff3b24]/10
                blur-[80px]
              "
            />

            {/* CENTER LOCATION */}

            <div
              className="
                absolute
                left-1/2
                top-1/2
                flex
                -translate-x-1/2
                -translate-y-1/2
                flex-col
                items-center
              "
            >
              <div
                className="
                  relative
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#ff3b24]/40
                  bg-[#0b0b0b]
                  text-[#ff3b24]
                "
              >
                <span
                  className="
                    absolute
                    inset-2
                    animate-ping
                    rounded-full
                    border
                    border-[#ff3b24]/30
                  "
                />

                <MapPin size={24} strokeWidth={1.5} className="relative z-10" />
              </div>

              <div
                className="
                  mt-5
                  border
                  border-white/[0.12]
                  bg-[#0b0b0b]/90
                  px-5
                  py-4
                  text-center
                  backdrop-blur-sm
                "
              >
                <p
                  className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.18em]
                    text-[#f3efe7]
                  "
                >
                  Inferno Boxing Club
                </p>

                <p
                  className="
                    mt-1
                    text-[9px]
                    uppercase
                    tracking-[0.14em]
                    text-white/35
                  "
                >
                  Hoodi · Whitefield · Bengaluru
                </p>
              </div>
            </div>

            {/* MAP LABEL */}

            <div
              className="
                absolute
                bottom-5
                left-5
                border
                border-white/[0.10]
                bg-[#0b0b0b]/90
                px-4
                py-3
                backdrop-blur-sm
              "
            >
              <p
                className="
                  text-[8px]
                  font-bold
                  uppercase
                  tracking-[0.18em]
                  text-white/35
                "
              >
                ITPL Main Road
              </p>

              <p
                className="
                  mt-1
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.1em]
                  text-[#ff3b24]
                "
              >
                Whitefield, Bengaluru
              </p>
            </div>

            {/* OPEN MAP */}

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                absolute
                right-5
                top-5
                inline-flex
                items-center
                gap-2
                border
                border-white/[0.12]
                bg-[#0b0b0b]/90
                px-4
                py-3
                text-[9px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-white/70
                backdrop-blur-sm
                transition-all
                duration-300
                hover:border-[#ff3b24]
                hover:text-[#ff3b24]
              "
            >
              Open Map
              <ArrowRight size={13} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
