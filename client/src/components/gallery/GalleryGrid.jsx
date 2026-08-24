import { useState } from "react";
import { X, Maximize2, ArrowLeft, ArrowRight } from "lucide-react";

// Keep all images inside src/assets/images/gallery/
import boxingFloor from "../../assets/images/boxing-floor.webp";
import boxingRingTraining from "../../assets/images/boxing-ring-training.webp";
import groupTraining from "../../assets/images/group-training.webp";
import heroGroupRing from "../../assets/images/hero-group-ring.webp";
import mirrorGroup from "../../assets/images/mirror-group.webp";
import stretchingSession from "../../assets/images/stretching-session.webp";

const galleryImages = [
  {
    src: groupTraining,
    alt: "Group boxing training session at Inferno Boxing Club",
    category: "Community",
    size: "large",
  },
  {
    src: boxingRingTraining,
    alt: "Boxing training inside the ring",
    category: "Training",
    size: "normal",
  },
  {
    src: boxingFloor,
    alt: "Boxing training floor at Inferno Boxing Club",
    category: "Training",
    size: "normal",
  },
  {
    src: mirrorGroup,
    alt: "Boxing group training session",
    category: "Training",
    size: "tall",
  },
  {
    src: stretchingSession,
    alt: "Stretching session at Inferno Boxing Club",
    category: "Conditioning",
    size: "normal",
  },
  {
    src: heroGroupRing,
    alt: "Inferno Boxing Club training community",
    category: "Community",
    size: "large",
  },
];

export default function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState(null);

  const closeViewer = () => {
    setActiveIndex(null);
  };

  const showPrevious = (event) => {
    event?.stopPropagation();

    setActiveIndex((current) => {
      if (current === null) return null;

      return current === 0 ? galleryImages.length - 1 : current - 1;
    });
  };

  const showNext = (event) => {
    event?.stopPropagation();

    setActiveIndex((current) => {
      if (current === null) return null;

      return current === galleryImages.length - 1 ? 0 : current + 1;
    });
  };

  return (
    <>
      <section
        id="gallery-grid"
        aria-labelledby="gallery-grid-title"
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
              gap-6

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
                  Training Moments
                </span>
              </div>

              <h2
                id="gallery-grid-title"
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
                In The
                <br />
                <span className="text-[#ff3b24]">Ring.</span>
              </h2>
            </div>

            <p
              className="
                max-w-[420px]
                text-[12px]
                leading-6
                text-white/40

                sm:text-right
                sm:text-[13px]
                sm:leading-7
              "
            >
              Training, movement, conditioning and the atmosphere around the
              club — captured as it happens.
            </p>
          </div>

          {/* =====================================================
              GALLERY
          ===================================================== */}

          <div
            className="
              mt-12
              grid
              grid-cols-1
              gap-3

              sm:grid-cols-2

              lg:mt-16
              lg:grid-cols-4
            "
          >
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open ${image.alt}`}
                className={`
                  group
                  relative
                  overflow-hidden
                  border
                  border-white/[0.08]
                  bg-[#080808]
                  text-left
                  outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#ff3b24]

                  ${image.size === "large" ? "lg:col-span-2 lg:row-span-2" : ""}

                  ${image.size === "tall" ? "lg:row-span-2" : ""}
                `}
              >
                {/* Image */}

                <div
                  className={`
                    relative
                    overflow-hidden

                    ${
                      image.size === "large"
                        ? "aspect-[4/3] lg:h-full lg:min-h-[500px]"
                        : ""
                    }

                    ${image.size === "tall" ? "aspect-[4/5] lg:h-full" : ""}

                    ${image.size === "normal" ? "aspect-[4/3]" : ""}
                  `}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="
                      h-full
                      w-full
                      object-cover
                      grayscale
                      transition-transform
                      duration-700
                      group-hover:scale-[1.04]
                    "
                  />

                  {/* Overlay */}

                  <div
                    aria-hidden="true"
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/75
                      via-black/10
                      to-transparent
                      opacity-80
                      transition-opacity
                      duration-300
                      group-hover:opacity-100
                    "
                  />

                  {/* Hover icon */}

                  <div
                    className="
                      absolute
                      right-5
                      top-5
                      flex
                      size-10
                      items-center
                      justify-center
                      border
                      border-white/20
                      bg-black/30
                      text-white
                      opacity-0
                      backdrop-blur-sm
                      transition-all
                      duration-300
                      group-hover:opacity-100
                    "
                  >
                    <Maximize2 size={16} strokeWidth={1.6} />
                  </div>

                  {/* Caption */}

                  <div
                    className="
                      absolute
                      bottom-0
                      left-0
                      right-0
                      p-5
                    "
                  >
                    <span
                      className="
                        text-[8px]
                        font-bold
                        uppercase
                        tracking-[0.2em]
                        text-[#ff3b24]
                      "
                    >
                      {image.category}
                    </span>

                    <p
                      className="
                        mt-1
                        text-[11px]
                        uppercase
                        tracking-[0.08em]
                        text-white/70
                      "
                    >
                      Inferno Boxing Club
                    </p>
                  </div>
                </div>

                {/* Accent */}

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
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          LIGHTBOX
      ======================================================= */}

      {activeIndex !== null && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/95
            p-4
            backdrop-blur-md

            sm:p-8
          "
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          onClick={closeViewer}
        >
          {/* Close */}

          <button
            type="button"
            onClick={closeViewer}
            aria-label="Close image viewer"
            className="
              absolute
              right-4
              top-4
              z-20
              flex
              size-11
              items-center
              justify-center
              border
              border-white/[0.15]
              bg-black/50
              text-white/70
              transition-colors
              hover:border-[#ff3b24]
              hover:text-[#ff3b24]

              sm:right-7
              sm:top-7
            "
          >
            <X size={20} />
          </button>

          {/* Previous */}

          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous image"
            className="
              absolute
              left-3
              top-1/2
              z-20
              flex
              size-11
              -translate-y-1/2
              items-center
              justify-center
              border
              border-white/[0.15]
              bg-black/50
              text-white/70
              transition-colors
              hover:border-[#ff3b24]
              hover:text-[#ff3b24]

              sm:left-7
            "
          >
            <ArrowLeft size={19} />
          </button>

          {/* Image */}

          <div
            className="
              relative
              flex
              max-h-[90vh]
              max-w-[92vw]
              items-center
              justify-center
            "
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={galleryImages[activeIndex].src}
              alt={galleryImages[activeIndex].alt}
              className="
                max-h-[82vh]
                max-w-[88vw]
                object-contain

                sm:max-h-[86vh]
                sm:max-w-[82vw]
              "
            />

            {/* Counter */}

            <div
              className="
                absolute
                bottom-[-35px]
                left-1/2
                -translate-x-1/2
                whitespace-nowrap
                text-[9px]
                font-bold
                uppercase
                tracking-[0.16em]
                text-white/35
              "
            >
              {activeIndex + 1} / {galleryImages.length}
            </div>
          </div>

          {/* Next */}

          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="
              absolute
              right-3
              top-1/2
              z-20
              flex
              size-11
              -translate-y-1/2
              items-center
              justify-center
              border
              border-white/[0.15]
              bg-black/50
              text-white/70
              transition-colors
              hover:border-[#ff3b24]
              hover:text-[#ff3b24]

              sm:right-7
            "
          >
            <ArrowRight size={19} />
          </button>
        </div>
      )}
    </>
  );
}
