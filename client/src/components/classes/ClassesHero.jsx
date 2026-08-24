import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "../../assets/images/hero-group-ring.webp";
import { siteConfig } from "../../config/siteConfig";

export default function ClassesHero() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(
    "Hi Inferno Boxing Club, I'm interested in your boxing classes in Whitefield. I'd like to know more about the training and trial class.",
  )}`;

  return (
    <section
      aria-labelledby="classes-hero-title"
      className="
        relative
        isolate
        min-h-[620px]
        overflow-hidden
        bg-[#080808]
        text-[#f3efe7]

        sm:min-h-[680px]

        lg:min-h-[720px]
      "
    >
      {/* =====================================================
          BACKGROUND IMAGE
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-20
        "
      >
        <img
          src={heroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="
            h-full
            w-full
            object-cover
            object-center
            grayscale

            lg:object-[center_45%]
          "
        />
      </div>

      {/* =====================================================
          OVERLAYS
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-10
          bg-black/65
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-10
          bg-gradient-to-r
          from-black
          via-black/75
          to-black/25
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute
          inset-x-0
          bottom-0
          -z-10
          h-1/2
          bg-gradient-to-t
          from-[#080808]
          to-transparent
        "
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div
        className="
          mx-auto
          flex
          min-h-[620px]
          w-full
          max-w-[1180px]
          items-end
          px-5
          pb-16
          pt-32

          sm:min-h-[680px]
          sm:px-8
          sm:pb-20

          lg:min-h-[720px]
          lg:px-12
          lg:pb-24
        "
      >
        <div className="w-full max-w-[900px]">
          {/* Eyebrow */}

          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#ff3b24]" />

            <span
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-[#ff3b24]

                sm:text-[11px]
              "
            >
              Boxing Classes
            </span>
          </div>

          {/* Location */}

          <div
            className="
              mt-6
              flex
              items-center
              gap-2
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-white/65

              sm:text-[10px]
            "
          >
            <MapPin size={13} className="text-[#ff3b24]" strokeWidth={1.8} />
            Hoodi · Whitefield · Bengaluru
          </div>

          {/* Heading */}

          <h1
            id="classes-hero-title"
            className="
              mt-5
              font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
              text-[4.3rem]
              font-normal
              uppercase
              leading-[0.82]
              tracking-[-0.04em]
              text-[#f3efe7]

              min-[390px]:text-[4.8rem]

              sm:text-[6.4rem]

              md:text-[7.4rem]

              lg:text-[9rem]

              xl:text-[10rem]
            "
          >
            Find Your
            <br />
            <span className="text-[#ff3b24]">Fight.</span>
          </h1>

          {/* Description */}

          <p
            className="
              mt-7
              max-w-[680px]
              text-[14px]
              leading-7
              text-white/65

              sm:text-[15px]
              sm:leading-7

              lg:text-[16px]
              lg:leading-8
            "
          >
            Boxing training for beginners, fitness-focused learners and people
            looking to develop their boxing skills through structured,
            coach-guided sessions.
          </p>

          {/* Actions */}

          <div
            className="
              mt-8
              flex
              w-full
              flex-col
              gap-3

              sm:w-auto
              sm:flex-row
            "
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                min-h-[54px]
                w-full
                items-center
                justify-center
                gap-3
                bg-[#ff3b24]
                px-7
                text-[10px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-white
                transition-all
                duration-300
                hover:bg-[#ff4932]

                sm:w-auto
                sm:min-w-[220px]
              "
            >
              <MessageCircle size={17} strokeWidth={1.8} />

              <span>Book a Trial</span>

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

            <Link
              to="/contact"
              className="
                inline-flex
                min-h-[54px]
                w-full
                items-center
                justify-center
                gap-3
                border
                border-white/[0.15]
                bg-black/20
                px-7
                text-[10px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-[#f3efe7]
                backdrop-blur-sm
                transition-all
                duration-300
                hover:border-[#ff3b24]
                hover:bg-white/[0.04]

                sm:w-auto
                sm:min-w-[190px]
              "
            >
              Ask About Classes
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM INFORMATION
      ===================================================== */}

      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          hidden
          border-t
          border-white/[0.10]
          bg-black/25
          backdrop-blur-sm

          lg:block
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-[1180px]
            items-center
            justify-between
            px-12
            py-5
          "
        >
          <div className="flex items-center gap-10">
            <div>
              <span
                className="
                  block
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.18em]
                  text-[#ff3b24]
                "
              >
                LEVELS
              </span>

              <span
                className="
                  mt-1
                  block
                  text-[12px]
                  text-white/60
                "
              >
                Beginner to advanced
              </span>
            </div>

            <div className="h-8 w-px bg-white/[0.10]" />

            <div>
              <span
                className="
                  block
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.18em]
                  text-[#ff3b24]
                "
              >
                TRAINING
              </span>

              <span
                className="
                  mt-1
                  block
                  text-[12px]
                  text-white/60
                "
              >
                Technique & conditioning
              </span>
            </div>

            <div className="h-8 w-px bg-white/[0.10]" />

            <div>
              <span
                className="
                  block
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.18em]
                  text-[#ff3b24]
                "
              >
                LOCATION
              </span>

              <span
                className="
                  mt-1
                  block
                  text-[12px]
                  text-white/60
                "
              >
                Hoodi · Whitefield
              </span>
            </div>
          </div>

          <Link
            to="/contact"
            className="
              group
              flex
              items-center
              gap-2
              text-[9px]
              font-bold
              uppercase
              tracking-[0.15em]
              text-white/60
              transition-colors
              hover:text-[#f3efe7]
            "
          >
            Get Started
            <ArrowRight
              size={15}
              className="
                transition-transform
                group-hover:translate-x-1
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
