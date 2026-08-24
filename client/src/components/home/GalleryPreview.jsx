import { ArrowUpRight } from "lucide-react";

const galleryItems = [
  {
    image:
      "https://images.pexels.com/photos/7187962/pexels-photo-7187962.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Boxing coach training with a boxer",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    image:
      "https://images.pexels.com/photos/4401657/pexels-photo-4401657.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Boxer training with a heavy bag",
    className: "",
  },
  {
    image:
      "https://images.pexels.com/photos/7991631/pexels-photo-7991631.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Boxing training session",
    className: "",
  },
  {
    image:
      "https://images.pexels.com/photos/7991685/pexels-photo-7991685.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Boxing gym training",
    className: "",
  },
  {
    image:
      "https://images.pexels.com/photos/7187966/pexels-photo-7187966.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Boxer training in the gym",
    className: "",
  },
  {
    image:
      "https://images.pexels.com/photos/6456215/pexels-photo-6456215.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Boxing workout session",
    className: "",
  },
];

export default function GalleryPreview() {
  return (
    <section
      aria-labelledby="gallery-title"
      className="
        w-full
        overflow-hidden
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
          <div className="max-w-[900px]">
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
                Inside the Club
              </span>
            </div>

            {/* TITLE */}

            <h2
              id="gallery-title"
              className="
                font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                text-[3.4rem]
                font-normal
                uppercase
                leading-[0.86]
                tracking-[-0.035em]
                text-[#f3efe7]

                min-[390px]:text-[3.8rem]

                sm:text-[5rem]

                md:text-[5.8rem]

                lg:text-[6.5rem]

                xl:text-[7rem]
              "
            >
              Our Floor,
              <br />
              Our People
            </h2>

            {/* DESCRIPTION */}

            <p
              className="
                mt-7
                max-w-[700px]
                text-[15px]
                leading-7
                text-white/65

                sm:text-base
                sm:leading-7

                lg:text-[17px]
                lg:leading-8
              "
            >
              Step inside Inferno Boxing Club in Hoodi, Whitefield and see the
              training floor, boxing community and atmosphere.
            </p>
          </div>

          {/* DESKTOP CTA */}

          <a
            href="/gallery"
            className="
              hidden
              shrink-0
              items-center
              gap-3
              border-b
              border-[#ff3b24]
              pb-2
              text-[10px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-[#f3efe7]
              transition-colors
              duration-300
              hover:text-[#ff3b24]

              lg:inline-flex
            "
          >
            View Full Gallery
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        {/* =====================================================
            GALLERY GRID
        ===================================================== */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            gap-3

            sm:mt-14
            sm:grid-cols-2

            md:grid-cols-3
            md:auto-rows-[190px]
            md:gap-4

            lg:mt-16
          "
        >
          {galleryItems.map((item, index) => (
            <a
              key={index}
              href="/gallery"
              aria-label={`View gallery image ${index + 1}`}
              className={`
                group
                relative
                min-h-[260px]
                min-w-0
                overflow-hidden
                bg-[#151515]

                sm:min-h-[280px]

                md:min-h-0

                ${item.className}
              `}
            >
              {/* IMAGE */}

              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  ease-out
                  group-hover:scale-[1.05]
                "
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              {/* DARK OVERLAY */}

              <div
                className="
                  absolute
                  inset-0
                  bg-black/10
                  transition-colors
                  duration-500
                  group-hover:bg-black/35
                "
                aria-hidden="true"
              />

              {/* TOP RIGHT ARROW */}

              <div
                className="
                  absolute
                  right-4
                  top-4
                  flex
                  h-10
                  w-10
                  translate-y-2
                  items-center
                  justify-center
                  bg-[#ff3b24]
                  text-black
                  opacity-0
                  transition-all
                  duration-300
                  group-hover:translate-y-0
                  group-hover:opacity-100
                "
              >
                <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
              </div>

              {/* BOTTOM LABEL */}

              <div
                className="
                  absolute
                  inset-x-0
                  bottom-0
                  translate-y-full
                  bg-gradient-to-t
                  from-black/95
                  via-black/65
                  to-transparent
                  px-5
                  pb-5
                  pt-16
                  transition-transform
                  duration-300
                  group-hover:translate-y-0
                "
              >
                <span
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-white
                  "
                >
                  Inferno Boxing Club
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* =====================================================
            MOBILE CTA
        ===================================================== */}

        <div className="mt-8 lg:hidden">
          <a
            href="/gallery"
            className="
              inline-flex
              items-center
              gap-3
              border-b
              border-[#ff3b24]
              pb-2
              text-[10px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-[#f3efe7]
              transition-colors
              duration-300
              hover:text-[#ff3b24]
            "
          >
            View Full Gallery
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
