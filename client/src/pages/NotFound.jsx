import { ArrowLeft, ArrowRight, Home, MessageCircle } from "lucide-react";

import { Link } from "react-router-dom";

import { siteConfig } from "../config/siteConfig";

export default function NotFound() {
  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(
    "Hi Inferno Boxing Club, I have a question about your boxing classes.",
  )}`;

  return (
    <main
      className="
        relative
        isolate
        flex
        min-h-[calc(100vh-80px)]
        items-center
        overflow-hidden
        bg-[#080808]
        px-5
        py-20
        text-[#f3efe7]

        sm:px-8

        lg:px-12
      "
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10
          overflow-hidden
        "
      >
        {/* Red glow */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            size-[300px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#ff3b24]/[0.045]
            blur-[100px]

            sm:size-[450px]

            lg:size-[600px]
          "
        />

        {/* Decorative rings */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            size-[280px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border
            border-white/[0.035]

            sm:size-[420px]

            lg:size-[560px]
          "
        />

        <div
          className="
            absolute
            left-1/2
            top-1/2
            size-[180px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border
            border-[#ff3b24]/[0.08]

            sm:size-[270px]

            lg:size-[360px]
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div
        className="
          mx-auto
          w-full
          max-w-[900px]
          text-center
        "
      >
        {/* Status */}

        <div className="flex items-center justify-center gap-3">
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
            Round Over
          </span>

          <span className="h-px w-8 bg-[#ff3b24]" />
        </div>

        {/* 404 */}

        <div
          aria-hidden="true"
          className="
            mt-8
            font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
            text-[9rem]
            font-normal
            uppercase
            leading-[0.72]
            tracking-[-0.06em]
            text-[#f3efe7]

            min-[390px]:text-[10rem]

            sm:text-[13rem]

            md:text-[16rem]

            lg:text-[19rem]
          "
        >
          404
        </div>

        {/* Heading */}

        <h1
          className="
            mt-8
            font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
            text-[3rem]
            font-normal
            uppercase
            leading-[0.88]
            tracking-[-0.03em]
            text-[#f3efe7]

            min-[390px]:text-[3.4rem]

            sm:text-[4.5rem]

            md:text-[5.2rem]
          "
        >
          This Page
          <span className="text-[#ff3b24]"> Got Lost.</span>
        </h1>

        {/* Description */}

        <p
          className="
            mx-auto
            mt-5
            max-w-[540px]
            text-[13px]
            leading-6
            text-white/40

            sm:text-[14px]
            sm:leading-7
          "
        >
          Looks like the page you're looking for isn't in the ring. Head back to
          the club or get in touch with the team.
        </p>

        {/* =====================================================
            ACTIONS
        ===================================================== */}

        <div
          className="
            mt-8
            flex
            w-full
            flex-col
            gap-3

            sm:mx-auto
            sm:w-auto
            sm:flex-row
            sm:justify-center
          "
        >
          {/* Home */}

          <Link
            to="/"
            className="
              group
              inline-flex
              min-h-[52px]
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
              hover:shadow-[0_0_30px_rgba(255,59,36,0.15)]

              sm:w-auto
              sm:min-w-[190px]
            "
          >
            <Home size={16} strokeWidth={1.8} />

            <span>Back To Home</span>

            <ArrowRight
              size={15}
              strokeWidth={1.8}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </Link>

          {/* Contact */}

          <Link
            to="/contact"
            className="
              inline-flex
              min-h-[52px]
              w-full
              items-center
              justify-center
              gap-3
              border
              border-white/[0.14]
              px-7
              text-[10px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-[#f3efe7]
              transition-all
              duration-300
              hover:border-[#ff3b24]
              hover:text-[#ff3b24]

              sm:w-auto
              sm:min-w-[160px]
            "
          >
            <MessageCircle size={16} strokeWidth={1.8} />
            Contact Us
          </Link>
        </div>

        {/* =====================================================
            SECONDARY NAVIGATION
        ===================================================== */}

        <div
          className="
            mt-10
            flex
            flex-wrap
            items-center
            justify-center
            gap-x-5
            gap-y-3
          "
        >
          <Link
            to="/boxing-classes"
            className="
              inline-flex
              items-center
              gap-2
              text-[9px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-white/25
              transition-colors
              hover:text-[#ff3b24]
            "
          >
            Boxing Classes
          </Link>

          <span
            aria-hidden="true"
            className="size-1 rounded-full bg-white/10"
          />

          <Link
            to="/trainers"
            className="
              inline-flex
              items-center
              gap-2
              text-[9px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-white/25
              transition-colors
              hover:text-[#ff3b24]
            "
          >
            Trainers
          </Link>

          <span
            aria-hidden="true"
            className="size-1 rounded-full bg-white/10"
          />

          <Link
            to="/gallery"
            className="
              inline-flex
              items-center
              gap-2
              text-[9px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-white/25
              transition-colors
              hover:text-[#ff3b24]
            "
          >
            Gallery
          </Link>
        </div>

        {/* =====================================================
            BACK
        ===================================================== */}

        <button
          type="button"
          onClick={() => window.history.back()}
          className="
            mt-8
            inline-flex
            items-center
            gap-2
            text-[9px]
            font-bold
            uppercase
            tracking-[0.14em]
            text-white/20
            transition-colors
            hover:text-white/50
          "
        >
          <ArrowLeft size={13} strokeWidth={1.7} />
          Go Back
        </button>

        {/* WhatsApp fallback */}

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="
            mt-8
            block
            text-[8px]
            font-bold
            uppercase
            tracking-[0.13em]
            text-white/15
            transition-colors
            hover:text-[#ff3b24]
          "
        >
          Need help? Message Inferno on WhatsApp
        </a>
      </div>
    </main>
  );
}
