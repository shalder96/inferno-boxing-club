import { ArrowRight, Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Pavan Gopal Virinchi Motupalli",
    time: "Google Review · 2 months ago",
    text: "Coming back from a year of injury and inactivity, joining Inferno helped me rediscover my confidence and rebuild my boxing fundamentals. The coaches are supportive and push you to keep improving, both in skill and in mindset.",
  },
  {
    name: "Christopher Divine",
    time: "Google Review · 2 months ago",
    text: "A genuinely great experience training at Inferno — the coaching team gives personal attention to every individual, whether you're a complete beginner or already experienced. Classes run all seven days and every session is energetic and well-structured.",
  },
];

function Stars() {
  return (
    <div
      className="flex items-center gap-1 text-[#f5ad24]"
      aria-label="5 out of 5 stars"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={15}
          fill="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      aria-labelledby="reviews-preview-title"
      className="
        w-full
        overflow-hidden
        border-y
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
      <div className="mx-auto w-full max-w-[1180px]">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div
          className="
            flex
            flex-col
            gap-8

            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >
          <div className="max-w-[850px]">
            {/* EYEBROW */}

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
                Member Reviews
              </span>
            </div>

            {/* TITLE */}

            <h2
              id="reviews-preview-title"
              className="
                font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                text-[3.5rem]
                font-normal
                uppercase
                leading-[0.88]
                tracking-[-0.035em]
                text-[#f3efe7]

                min-[390px]:text-[3.9rem]

                sm:text-[5rem]

                md:text-[5.8rem]

                lg:text-[6.5rem]

                xl:text-[7rem]
              "
            >
              What Members
              <br />
              Say
            </h2>

            {/* DESCRIPTION */}

            <p
              className="
                mt-7
                max-w-[650px]
                text-[15px]
                leading-7
                text-white/65

                sm:text-base
                sm:leading-7

                lg:text-[17px]
                lg:leading-8
              "
            >
              Real feedback from people training at Inferno Boxing Club.
            </p>
          </div>

          {/* =================================================
              RATING SUMMARY
          ================================================= */}

          <div
            className="
              flex
              w-full
              items-center
              gap-5
              border
              border-white/[0.10]
              bg-[#0b0b0b]
              px-5
              py-5

              sm:w-fit
              sm:px-6
            "
          >
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="
                    font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                    text-4xl
                    font-normal
                    leading-none
                    text-[#f3efe7]
                  "
                >
                  4.8
                </span>

                <span className="text-[#f5ad24]">★</span>
              </div>

              <span
                className="
                  mt-2
                  block
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.18em]
                  text-white/40
                "
              >
                Google Rating
              </span>
            </div>

            <div className="h-12 w-px bg-white/[0.10]" />

            <div>
              <Stars />

              <span
                className="
                  mt-2
                  block
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.16em]
                  text-white/40
                "
              >
                97 Reviews
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
            REVIEW CARDS
        ===================================================== */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            gap-4

            sm:mt-14

            lg:grid-cols-2
            lg:gap-5

            lg:mt-16
          "
        >
          {reviews.map((review) => (
            <article
              key={review.name}
              className="
                group
                relative
                flex
                min-w-0
                flex-col
                border
                border-white/[0.10]
                bg-[#0b0b0b]
                p-6
                transition-colors
                duration-300
                hover:border-[#ff3b24]/50

                sm:p-8

                lg:min-h-[350px]
                lg:p-10
              "
            >
              {/* TOP */}

              <div className="flex items-start justify-between gap-5">
                <Stars />

                <Quote
                  size={32}
                  strokeWidth={1}
                  className="
                    shrink-0
                    text-[#ff3b24]/50
                    transition-colors
                    duration-300
                    group-hover:text-[#ff3b24]
                  "
                  aria-hidden="true"
                />
              </div>

              {/* REVIEW */}

              <blockquote
                className="
                  mt-8
                  flex-1
                  text-[16px]
                  leading-7
                  text-[#d4cec4]

                  sm:text-[17px]
                  sm:leading-8
                "
              >
                “{review.text}”
              </blockquote>

              {/* AUTHOR */}

              <footer
                className="
                  mt-8
                  border-t
                  border-white/[0.08]
                  pt-5
                "
              >
                <p
                  className="
                    text-[11px]
                    font-bold
                    uppercase
                    tracking-[0.08em]
                    text-[#f3efe7]
                  "
                >
                  {review.name}
                </p>

                <p
                  className="
                    mt-2
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.16em]
                    text-white/35
                  "
                >
                  {review.time}
                </p>
              </footer>

              {/* ACCENT */}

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

        {/* =====================================================
            CTA
        ===================================================== */}

        <div className="mt-10 flex justify-center">
          <a
            href="/reviews"
            className="
              inline-flex
              min-h-[52px]
              items-center
              justify-center
              gap-3
              border
              border-white/[0.15]
              px-7
              text-[10px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-[#f3efe7]
              transition-all
              duration-300
              hover:border-[#ff3b24]
              hover:bg-[#ff3b24]
              hover:text-black

              sm:min-h-[54px]
              sm:px-8
            "
          >
            <span>Read All Reviews</span>

            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
