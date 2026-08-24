import { siteConfig } from "../../config/siteConfig";

const trustItems = [
  {
    value: `${siteConfig.rating.value}★`,
    label: `${siteConfig.rating.count} Google Reviews`,
  },
  {
    value: "Beginner-Friendly",
    label: "No experience needed",
  },
  {
    value: "All Levels",
    label: "Beginner to advanced",
  },
  {
    value: "Inclusive",
    label: "LGBTQ+ friendly",
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Why train at Inferno Boxing Club"
      className="
        w-full
        border-y
        border-white/[0.08]
        bg-[#171518]
        text-[#f3efe6]
      "
    >
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-7xl
          grid-cols-2

          md:grid-cols-4
        "
      >
        {trustItems.map((item, index) => (
          <div
            key={item.label}
            className={`
              flex
              min-h-[112px]
              flex-col
              items-center
              justify-center
              px-3
              py-6
              text-center

              sm:min-h-[120px]
              sm:px-5

              md:min-h-[130px]
              md:px-6

              ${
                index % 2 === 0
                  ? "border-r border-white/[0.08] md:border-r"
                  : ""
              }

              ${index < 2 ? "border-b border-white/[0.08] md:border-b-0" : ""}

              ${index === 1 ? "md:border-r-0" : ""}

              ${index === 2 ? "md:border-r border-white/[0.08]" : ""}
            `}
          >
            <strong
              className="
                max-w-full
                font-[Impact,'Arial_Narrow',sans-serif]
                text-[1.05rem]
                font-normal
                leading-[1]
                text-[#ff3b1f]

                sm:text-[1.2rem]

                md:text-[1.35rem]

                lg:text-[1.5rem]
              "
            >
              {item.value}
            </strong>

            <span
              className="
                mt-2
                max-w-[150px]
                text-[8px]
                font-medium
                uppercase
                leading-[1.3]
                tracking-[0.1em]
                text-white/45

                sm:text-[9px]

                md:text-[10px]
              "
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
