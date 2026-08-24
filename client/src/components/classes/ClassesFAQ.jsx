import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "Do I need previous boxing experience?",
    answer:
      "No. Beginner-friendly training is available, so you can start learning the fundamentals even if you have never boxed before.",
  },
  {
    question: "Can I train mainly for fitness?",
    answer:
      "Yes. Boxing training can be used to improve fitness, stamina, coordination and conditioning while learning the fundamentals of the sport.",
  },
  {
    question: "Are the classes suitable for different experience levels?",
    answer:
      "Yes. Training can be approached according to your current experience, from beginners through to learners who already have boxing fundamentals.",
  },
  {
    question: "What do boxing sessions involve?",
    answer:
      "Training can include fundamentals, movement, technique drills, pad work, bag work and boxing-specific conditioning. The exact session will depend on your level and training goals.",
  },
  {
    question: "How do I know which training is right for me?",
    answer:
      "If you're unsure, contact Inferno and explain your experience and goals. The club can help you understand which training approach is appropriate for you.",
  },
];

export default function ClassesFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section
      aria-labelledby="classes-faq-title"
      className="
        border-t
        border-white/[0.08]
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
      <div className="mx-auto max-w-[1180px]">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-8

            lg:grid-cols-[0.8fr_1.2fr]
            lg:items-end
            lg:gap-20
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

                  sm:text-[11px]
                "
              >
                Classes FAQ
              </span>
            </div>

            <h2
              id="classes-faq-title"
              className="
                mt-7
                font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                text-[3.7rem]
                font-normal
                uppercase
                leading-[0.84]
                tracking-[-0.04em]
                text-[#f3efe7]

                min-[390px]:text-[4.2rem]

                sm:text-[5.5rem]

                md:text-[6.5rem]

                lg:text-[7.5rem]
              "
            >
              Got
              <br />
              <span className="text-[#ff3b24]">Questions?</span>
            </h2>
          </div>

          <p
            className="
              max-w-[680px]
              text-[14px]
              leading-7
              text-white/55

              sm:text-[15px]
              sm:leading-8

              lg:text-[16px]
              lg:leading-8
            "
          >
            Here are a few of the questions people commonly have before starting
            boxing training.
          </p>
        </div>

        {/* =====================================================
            FAQ ACCORDION
        ===================================================== */}

        <div
          className="
            mt-14
            border-y
            border-white/[0.10]

            lg:mt-20
          "
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="
                  border-b
                  border-white/[0.08]
                  last:border-b-0
                "
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`classes-faq-answer-${index}`}
                  className="
                    group
                    flex
                    w-full
                    items-center
                    justify-between
                    gap-5
                    py-6
                    text-left

                    sm:py-7

                    lg:py-8
                  "
                >
                  <span className="flex items-start gap-4 sm:gap-6">
                    <span
                      className="
                        pt-1
                        text-[10px]
                        font-bold
                        tracking-[0.12em]
                        text-[#ff3b24]
                      "
                    >
                      0{index + 1}
                    </span>

                    <span
                      className="
                        max-w-[700px]
                        font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                        text-[1.35rem]
                        font-normal
                        uppercase
                        leading-[1]
                        tracking-[-0.01em]
                        text-[#f3efe7]
                        transition-colors
                        duration-300
                        group-hover:text-[#ff3b24]

                        sm:text-[1.6rem]

                        lg:text-[1.85rem]
                      "
                    >
                      {faq.question}
                    </span>
                  </span>

                  <span
                    className={`
                      flex
                      size-9
                      shrink-0
                      items-center
                      justify-center
                      border
                      transition-all
                      duration-300

                      ${
                        isOpen
                          ? "border-[#ff3b24] bg-[#ff3b24] text-white"
                          : "border-white/[0.12] text-white/40 group-hover:border-[#ff3b24]/50 group-hover:text-[#ff3b24]"
                      }
                    `}
                  >
                    <ChevronDown
                      size={17}
                      strokeWidth={1.7}
                      className={`
                        transition-transform
                        duration-300
                        ${isOpen ? "rotate-180" : ""}
                      `}
                    />
                  </span>
                </button>

                {/* Answer */}

                <div
                  id={`classes-faq-answer-${index}`}
                  className={`
                    grid
                    transition-[grid-template-rows,opacity]
                    duration-300
                    ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }
                  `}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 pl-10 pr-2 sm:pb-8 sm:pl-16 lg:pb-9">
                      <p
                        className="
                          max-w-[700px]
                          text-[13px]
                          leading-6
                          text-white/50

                          sm:text-[14px]
                          sm:leading-7
                        "
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* =====================================================
            FULL FAQ LINK
        ===================================================== */}

        <div
          className="
            mt-8
            flex
            flex-col
            gap-5

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.08em]
              text-white/30

              sm:text-[11px]
            "
          >
            Looking for more information?
          </p>

          <Link
            to="/faq"
            className="
              group
              inline-flex
              items-center
              gap-3
              text-[10px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-[#f3efe7]
              transition-colors
              duration-300
              hover:text-[#ff3b24]
            "
          >
            View All FAQs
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
        </div>
      </div>
    </section>
  );
}
