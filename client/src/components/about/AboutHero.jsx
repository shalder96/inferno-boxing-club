import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "../../assets/images/hero-group-ring.webp";
import { siteConfig } from "../../config/siteConfig";

export default function AboutHero() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <section
      aria-labelledby="about-hero-title"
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

      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <img
          src={heroImage}
          alt=""
          className="
            h-full
            w-full
            object-cover
            object-center

            lg:object-[center_42%]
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
          bg-black/70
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
          to-black/30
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
        <div className="w-full max-w-[850px]">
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
              About Inferno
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
            <span
              className="
                size-2
                rounded-full
                bg-[#ff3b24]
                shadow-[0_0_0_5px_rgba(255,59,36,0.12)]
              "
            />
            Hoodi · Whitefield · Bengaluru
          </div>

          {/* Heading */}

          <h1
            id="about-hero-title"
            className="
              mt-5
              font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
              text-[4.5rem]
              font-normal
              uppercase
              leading-[0.82]
              tracking-[-0.04em]
              text-[#f3efe7]

              min-[390px]:text-[5rem]

              sm:mt-6
              sm:text-[6.5rem]

              md:text-[7.5rem]

              lg:text-[9rem]

              xl:text-[10rem]
            "
          >
            More Than
            <br />
            <span className="text-[#ff3b24]">A Workout.</span>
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
            Inferno Boxing Club is a boxing school where people train to get fit
            and learn the art of boxing — with a focus on physical and mental
            discipline, not just a workout.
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
                hover:shadow-[0_0_30px_rgba(255,59,36,0.16)]

                sm:min-w-[220px]
              "
            >
              <MessageCircle size={17} strokeWidth={1.8} />

              <span>Book a Trial</span>

              <ArrowRight
                size={16}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </a>

            <Link
              to="/boxing-classes"
              className="
                inline-flex
                min-h-[54px]
                items-center
                justify-center
                gap-3
                border
                border-white/15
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

                sm:min-w-[190px]
              "
            >
              Explore Classes
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
