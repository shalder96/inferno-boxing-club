// src/components/reviews/ReviewsList.jsx

import { Quote, Star } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

/*
 * Add ONLY verified customer reviews here.
 *
 * Example:
 *
 * {
 *   id: 1,
 *   name: "Customer Name",
 *   text: "Actual verified review text...",
 *   rating: 5,
 *   source: "Google",
 * }
 */

const reviews = [];

function ReviewStars({ rating = 5 }) {
  return (
    <div
      className="flex items-center gap-1 text-[#ffb800]"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={14}
          fill={index < rating ? "currentColor" : "none"}
          strokeWidth={1.5}
          className={index < rating ? "text-[#ffb800]" : "text-white/15"}
        />
      ))}
    </div>
  );
}

export default function ReviewsList() {
  return (
    <section
      id="reviews-list"
      aria-labelledby="reviews-list-title"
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
            flex
            flex-col
            gap-7

            sm:flex-row
            sm:items-end
            sm:justify-between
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
                "
              >
                Real Feedback
              </span>
            </div>

            <h2
              id="reviews-list-title"
              className="
                mt-6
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
              From The
              <br />
              <span className="text-[#ff3b24]">Members.</span>
            </h2>
          </div>

          <div
            className="
              flex
              items-center
              gap-4
              border
              border-white/[0.08]
              bg-[#0b0b0b]
              px-5
              py-4
            "
          >
            <ReviewStars rating={Number(siteConfig.rating.value)} />

            <div className="h-6 w-px bg-white/[0.10]" />

            <div>
              <strong
                className="
                  block
                  text-[12px]
                  font-bold
                  text-[#f3efe7]
                "
              >
                {siteConfig.rating.value}
              </strong>

              <span
                className="
                  block
                  mt-0.5
                  text-[8px]
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-white/30
                "
              >
                Google Rating
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
            VERIFIED REVIEWS
        ===================================================== */}

        {reviews.length > 0 ? (
          <div
            className="
              mt-12
              grid
              grid-cols-1
              gap-4

              md:grid-cols-2

              lg:mt-16
              lg:grid-cols-3
            "
          >
            {reviews.map((review) => (
              <article
                key={review.id}
                className="
                  group
                  relative
                  flex
                  min-h-[300px]
                  flex-col
                  border
                  border-white/[0.10]
                  bg-[#0b0b0b]
                  p-7
                  transition-colors
                  duration-300
                  hover:border-white/[0.18]

                  sm:p-8
                "
              >
                {/* Quote icon */}

                <Quote
                  size={28}
                  strokeWidth={1}
                  className="
                    text-[#ff3b24]/40
                  "
                />

                {/* Rating */}

                <div className="mt-6">
                  <ReviewStars rating={review.rating} />
                </div>

                {/* Review */}

                <blockquote
                  className="
                    mt-5
                    flex-1
                    text-[14px]
                    leading-7
                    text-white/65

                    sm:text-[15px]
                    sm:leading-8
                  "
                >
                  “{review.text}”
                </blockquote>

                {/* Author */}

                <div
                  className="
                    mt-7
                    flex
                    items-center
                    justify-between
                    border-t
                    border-white/[0.08]
                    pt-5
                  "
                >
                  <div>
                    <strong
                      className="
                        block
                        text-[10px]
                        font-bold
                        uppercase
                        tracking-[0.1em]
                        text-[#f3efe7]
                      "
                    >
                      {review.name}
                    </strong>

                    <span
                      className="
                        mt-1
                        block
                        text-[8px]
                        font-bold
                        uppercase
                        tracking-[0.14em]
                        text-white/25
                      "
                    >
                      {review.source || "Google"}
                    </span>
                  </div>

                  <span
                    className="
                      text-[8px]
                      font-bold
                      uppercase
                      tracking-[0.12em]
                      text-[#ff3b24]
                    "
                  >
                    Verified
                  </span>
                </div>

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
        ) : (
          /* ===================================================
             TEMPORARY EMPTY STATE
          =================================================== */

          <div
            className="
              mt-12
              border
              border-white/[0.10]
              bg-[#0b0b0b]
              p-7

              sm:p-10

              lg:mt-16
              lg:p-14
            "
          >
            <div
              className="
                flex
                flex-col
                gap-7

                md:flex-row
                md:items-center
                md:justify-between
              "
            >
              <div>
                <div
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >
                  <span
                    className="
                      flex
                      size-9
                      items-center
                      justify-center
                      border
                      border-[#ff3b24]/30
                      text-[#ff3b24]
                    "
                  >
                    <Quote size={16} strokeWidth={1.5} />
                  </span>

                  <span
                    className="
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-[#ff3b24]
                    "
                  >
                    Reviews
                  </span>
                </div>

                <h3
                  className="
                    mt-5
                    font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                    text-[2.5rem]
                    font-normal
                    uppercase
                    leading-[0.88]
                    tracking-[-0.02em]
                    text-[#f3efe7]

                    sm:text-[3.2rem]
                  "
                >
                  What Members
                  <br />
                  Have To Say
                </h3>

                <p
                  className="
                    mt-4
                    max-w-[620px]
                    text-[13px]
                    leading-6
                    text-white/40

                    sm:text-[14px]
                    sm:leading-7
                  "
                >
                  Verified member testimonials will appear here once the
                  official review data is added.
                </p>
              </div>

              <div
                className="
                  shrink-0
                  border
                  border-white/[0.08]
                  px-6
                  py-5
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
                  Current Rating
                </span>

                <div className="mt-2 flex items-end gap-2">
                  <strong
                    className="
                      font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                      text-4xl
                      font-normal
                      leading-none
                      text-[#f3efe7]
                    "
                  >
                    {siteConfig.rating.value}
                  </strong>

                  <span
                    className="
                      pb-0.5
                      text-[9px]
                      uppercase
                      tracking-[0.1em]
                      text-white/25
                    "
                  >
                    / 5
                  </span>
                </div>

                <div className="mt-3">
                  <ReviewStars rating={Number(siteConfig.rating.value)} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
