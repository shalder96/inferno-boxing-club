import { useState } from "react";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "Is boxing suitable for complete beginners?",
    answer:
      "Yes. Training is structured for all levels, and coaches guide beginners through fundamentals before progressing to more advanced work.",
  },
  {
    question: "Do I need previous boxing experience to join?",
    answer:
      "No previous experience is required. Classes welcome men and women of all ages and professions.",
  },
  {
    question: "What should I wear and bring to class?",
    answer:
      "As a general guide, wear comfortable athletic clothing and bring a water bottle and towel. Exact kit requirements should be confirmed directly with the club.",
    note: "Kit requirements should be confirmed with the club.",
  },
  {
    question: "Do I need to bring my own boxing gloves?",
    answer:
      "The club's exact equipment and glove policy should be confirmed directly before attending.",
    note: "Equipment / glove policy should be confirmed with the club.",
  },
  {
    question: "How long is a typical session?",
    answer:
      "Session duration should be confirmed directly with the club, as the supplied information does not specify an exact duration.",
    note: "Session duration requires confirmation.",
  },
  {
    question: "What age groups can join?",
    answer:
      "Adult training for all ages and professions is confirmed. The exact age policy and availability of youth programs should be confirmed with the club.",
    note: "Age policy / youth program requires confirmation.",
  },
  {
    question: "Do you offer a trial class?",
    answer:
      "Yes. Contact the club by phone or WhatsApp to ask about booking a trial session before committing to a program.",
  },
  {
    question: "What are the membership options and pricing?",
    answer:
      "Current membership plans and pricing should be confirmed directly with the club.",
    note: "Membership plans and pricing require confirmation.",
  },
  {
    question: "Where is Inferno Boxing Club located?",
    answer:
      "Inferno Boxing Club is located at 3rd Floor, 10/1 B, ITPL Main Road, above The Detailing Mafia, next to Sundaram Motors, Hoodi, Whitefield, Bengaluru 560048.",
  },
  {
    question: "How do I book a class?",
    answer:
      "Call or WhatsApp the club directly, or submit an enquiry through the Contact page.",
  },
  {
    question: "Is boxing training suitable for working professionals?",
    answer:
      "Yes. Early morning and evening weekday slots are built around a typical Whitefield / ITPL work schedule.",
  },
];

function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <div
      className={`
        group
        border-b
        border-white/[0.10]
        first:border-t
        ${isOpen ? "bg-[#0b0b0b]" : ""}
      `}
    >
      <button
        type="button"
        onClick={() => onToggle(index)}
        aria-expanded={isOpen}
        className="
          flex
          w-full
          items-center
          justify-between
          gap-5
          px-0
          py-6
          text-left

          sm:py-7

          lg:py-8
        "
      >
        <span
          className="
            flex
            min-w-0
            items-start
            gap-4
          "
        >
          <span
            className="
              mt-1
              shrink-0
              text-[10px]
              font-bold
              tracking-[0.08em]
              text-[#ff3b24]
            "
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span
            className={`
              text-[15px]
              font-bold
              leading-6
              tracking-[-0.01em]
              transition-colors
              duration-300

              sm:text-[17px]

              lg:text-[18px]

              ${
                isOpen
                  ? "text-[#f3efe7]"
                  : "text-white/75 group-hover:text-[#f3efe7]"
              }
            `}
          >
            {faq.question}
          </span>
        </span>

        <span
          className={`
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            border
            transition-all
            duration-300

            ${
              isOpen
                ? "border-[#ff3b24] bg-[#ff3b24] text-white"
                : "border-white/[0.12] text-white/50 group-hover:border-[#ff3b24]/60 group-hover:text-[#ff3b24]"
            }
          `}
        >
          <ChevronDown
            size={17}
            strokeWidth={1.8}
            className={`
              transition-transform
              duration-300
              ${isOpen ? "rotate-180" : ""}
            `}
            aria-hidden="true"
          />
        </span>
      </button>

      <div
        className={`
          grid
          transition-[grid-template-rows]
          duration-300
          ease-out

          ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
        `}
      >
        <div className="overflow-hidden">
          <div className="pb-7 pl-[38px] pr-10 sm:pb-8 sm:pl-[42px] lg:pb-9">
            <p
              className="
                max-w-[760px]
                text-[14px]
                leading-7
                text-white/55

                sm:text-[15px]
                sm:leading-7
              "
            >
              {faq.answer}
            </p>

            {faq.note && (
              <div
                className="
                  mt-4
                  inline-flex
                  border-l-2
                  border-[#ff3b24]
                  pl-3
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-[#ff3b24]
                "
              >
                {faq.note}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQPreview() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section
      aria-labelledby="faq-preview-title"
      className="
        w-full
        overflow-hidden
        border-y
        border-white/[0.08]
        bg-[#171516]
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
            grid
            grid-cols-1
            gap-10

            lg:grid-cols-[0.75fr_1.25fr]
            lg:gap-20
          "
        >
          <div>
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
                Questions
              </span>
            </div>

            <h2
              id="faq-preview-title"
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

                md:text-[5.7rem]

                lg:text-[6.2rem]

                xl:text-[6.7rem]
              "
            >
              Frequently
              <br />
              Asked
              <br />
              Questions
            </h2>

            <p
              className="
                mt-7
                max-w-[430px]
                text-[14px]
                leading-7
                text-white/50

                sm:text-[15px]
              "
            >
              Everything you need to know before stepping onto the training
              floor.
            </p>

            {/* CTA */}

            <a
              href="/contact"
              className="
                mt-8
                inline-flex
                min-h-[52px]
                items-center
                gap-3
                border
                border-white/[0.14]
                px-6
                text-[10px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-[#f3efe7]
                transition-all
                duration-300
                hover:border-[#ff3b24]
                hover:bg-[#ff3b24]
                hover:text-white
              "
            >
              <MessageCircle size={16} strokeWidth={1.8} />

              <span>Ask Us Directly</span>

              <ArrowRight size={15} strokeWidth={1.8} />
            </a>
          </div>

          {/* ===================================================
              FAQ LIST
          =================================================== */}

          <div className="min-w-0">
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.question}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={toggleFAQ}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
