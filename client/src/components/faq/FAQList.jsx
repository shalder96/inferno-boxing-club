// src/components/faq/FAQList.jsx

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";

import { siteConfig } from "../../config/siteConfig";

const faqItems = [
  {
    id: 1,
    question: "Do I need previous boxing experience?",
    answer:
      "No. Inferno Boxing Club welcomes beginners as well as people with previous boxing experience. Your training can be adjusted according to your current level and goals.",
  },
  {
    id: 2,
    question: "What levels of boxing training are available?",
    answer:
      "Training is available for beginners, intermediate learners and more advanced participants. If you're unsure which level is right for you, contact the club and the team can guide you.",
  },
  {
    id: 3,
    question: "What should I expect from my first session?",
    answer:
      "Your first session is an opportunity to understand the training environment, meet the coaching team and get familiar with the fundamentals of boxing. If you're new, you can start with the basic movements and techniques.",
  },
  {
    id: 4,
    question: "What should I bring to boxing training?",
    answer:
      "Wear comfortable sports clothing and bring water. If you already have your own boxing equipment, you can bring it with you. For equipment requirements specific to your session, confirm with the club before attending.",
  },
  {
    id: 5,
    question: "Are there morning and evening sessions?",
    answer:
      "Morning and evening training sessions are available. Session timings can change, so contact Inferno Boxing Club to confirm the current schedule before planning your visit.",
  },
  {
    id: 6,
    question: "Can I book a trial class?",
    answer:
      "Yes. You can contact the club through WhatsApp or phone to enquire about booking a trial class and find a suitable session.",
  },
  {
    id: 7,
    question: "Where is Inferno Boxing Club located?",
    answer:
      "The club is located on ITPL Main Road in Hoodi, Whitefield, Bengaluru. Use the Get Directions option on the website to open the location in your maps application.",
  },
  {
    id: 8,
    question: "How can I contact the club?",
    answer:
      "You can call the club directly or use WhatsApp to ask about classes, timings, trial sessions and other training-related questions.",
  },
];

export default function FAQList() {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const whatsappHref = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(
    "Hi Inferno Boxing Club, I have a question about your boxing training.",
  )}`;

  return (
    <section
      id="faq-list"
      aria-labelledby="faq-list-title"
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
            grid
            grid-cols-1
            gap-8

            lg:grid-cols-[0.75fr_1.25fr]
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
                "
              >
                Answers
              </span>
            </div>

            <h2
              id="faq-list-title"
              className="
                mt-7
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
              Know Before
              <br />
              <span className="text-[#ff3b24]">You Train.</span>
            </h2>
          </div>

          <p
            className="
              max-w-[650px]
              text-[14px]
              leading-7
              text-white/50

              sm:text-[15px]
              sm:leading-8

              lg:text-[16px]
              lg:leading-8
            "
          >
            We've answered some of the most useful questions for anyone
            considering their first session or looking for a new place to train.
          </p>
        </div>

        {/* =====================================================
            ACCORDION
        ===================================================== */}

        <div className="mt-12 lg:mt-20">
          <div className="border-y border-white/[0.10]">
            {faqItems.map((item, index) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className="
                    border-b
                    border-white/[0.08]
                    last:border-b-0
                  "
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    className="
                      group
                      flex
                      w-full
                      items-center
                      gap-4
                      py-6
                      text-left
                      outline-none
                      transition-colors
                      duration-300
                      hover:text-[#ff3b24]
                      focus-visible:ring-2
                      focus-visible:ring-inset
                      focus-visible:ring-[#ff3b24]

                      sm:py-7

                      lg:py-8
                    "
                  >
                    {/* Number */}

                    <span
                      className={`
                        shrink-0
                        text-[9px]
                        font-bold
                        tracking-[0.14em]
                        transition-colors
                        duration-300

                        ${isOpen ? "text-[#ff3b24]" : "text-white/20"}
                      `}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Question */}

                    <span
                      className={`
                        flex-1
                        pr-3
                        text-[14px]
                        font-semibold
                        leading-6
                        transition-colors
                        duration-300

                        sm:text-[15px]

                        lg:text-[16px]

                        ${isOpen ? "text-[#f3efe7]" : "text-white/75"}
                      `}
                    >
                      {item.question}
                    </span>

                    {/* Icon */}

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
                            ? "border-[#ff3b24]/40 bg-[#ff3b24] text-white"
                            : "border-white/[0.10] text-white/35 group-hover:border-[#ff3b24]/40 group-hover:text-[#ff3b24]"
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
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    className={`
                      grid
                      transition-[grid-template-rows]
                      duration-300
                      ease-out

                      ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
                    `}
                  >
                    <div className="overflow-hidden">
                      <div
                        className="
                          pb-7
                          pl-[45px]
                          pr-12

                          sm:pl-[52px]
                          sm:pr-16

                          lg:max-w-[780px]
                          lg:pl-[58px]
                        "
                      >
                        <p
                          className="
                            text-[13px]
                            leading-6
                            text-white/45

                            sm:text-[14px]
                            sm:leading-7
                          "
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            STILL HAVE QUESTIONS
        ===================================================== */}

        <div
          className="
            mt-10
            flex
            flex-col
            gap-5
            border
            border-white/[0.08]
            bg-[#0b0b0b]
            p-6

            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:p-7

            lg:mt-12
          "
        >
          <div className="flex items-start gap-4">
            <div
              className="
                flex
                size-10
                shrink-0
                items-center
                justify-center
                border
                border-[#ff3b24]/30
                text-[#ff3b24]
              "
            >
              <MessageCircle size={17} strokeWidth={1.5} />
            </div>

            <div>
              <strong
                className="
                  block
                  text-[11px]
                  font-bold
                  uppercase
                  tracking-[0.1em]
                  text-[#f3efe7]
                "
              >
                Still have a question?
              </strong>

              <p
                className="
                  mt-1
                  text-[11px]
                  leading-5
                  text-white/35
                "
              >
                Talk directly with the Inferno team.
              </p>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              min-h-[46px]
              items-center
              justify-center
              gap-3
              bg-[#ff3b24]
              px-5
              text-[9px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-white
              transition-all
              duration-300
              hover:bg-[#ff4932]
              hover:shadow-[0_0_25px_rgba(255,59,36,0.12)]

              sm:min-w-[170px]
            "
          >
            <MessageCircle size={15} strokeWidth={1.8} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
