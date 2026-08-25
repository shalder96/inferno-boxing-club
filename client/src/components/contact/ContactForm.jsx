import { useState } from "react";
import { submitEnquiry } from "../../services/enquiryService";
import { buildEnquiryWhatsAppUrl } from "../../utils/whatsapp";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  experience: "",
  interest: "",
  message: "",
  company: "",
};

const experienceOptions = [
  "Complete Beginner",
  "Some Boxing Experience",
  "Intermediate",
  "Advanced",
];

const interestOptions = [
  "Boxing Classes",
  "Trial Class",
  "Personal Training",
  "General Enquiry",
];

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitted(false);
    setStatus("");

    // Honeypot protection.
    if (form.company) {
      return;
    }

    const cleanPhone = String(form.phone || "")
      .replace(/\D/g, "")
      .slice(-10);

    // Frontend validation.
    if (!form.name.trim()) {
      setStatus("Please enter your name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setStatus("Please enter a valid 10-digit Indian phone number.");
      return;
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    const enquiry = {
      ...form,
      phone: cleanPhone,
    };

    const whatsappEnquiry = {
      ...form,
      phone: cleanPhone,
    };

    try {
      setSubmitting(true);

      // 1. Save enquiry through the backend API.
      await submitEnquiry(enquiry);

      // 2. Generate WhatsApp URL only after
      //    successful database persistence.
      const whatsappUrl = buildEnquiryWhatsAppUrl(whatsappEnquiry);

      setWhatsappUrl(whatsappUrl);

      setSubmitted(true);

      setStatus("Your enquiry has been received successfully.");

      // Reset the form after successful submission.
      setForm(initialForm);
    } catch (error) {
      console.error("Enquiry submission failed:", error);

      setStatus(
        error?.message ||
          "Unable to submit your enquiry right now. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setSubmitted(false);
    setWhatsappUrl("");
    setStatus("");
  };

  return (
    <section
      aria-labelledby="contact-form-title"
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
                Start A Conversation
              </span>
            </div>

            <h2
              id="contact-form-title"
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
              Tell Us
              <br />
              <span className="text-[#ff3b24]">Your Goal.</span>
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
            Tell us a little about yourself and what you're looking for. We'll
            use the information to start the conversation about your training.
          </p>
        </div>

        {/* =====================================================
            FORM AREA
        ===================================================== */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            gap-5

            lg:mt-20
            lg:grid-cols-[1.35fr_0.65fr]
            lg:gap-8
          "
        >
          {/* ===================================================
              FORM
          =================================================== */}

          <div
            className="
              border
              border-white/[0.10]
              bg-[#0b0b0b]
              p-6

              sm:p-8

              lg:p-10
            "
          >
            {submitted ? (
              <div
                className="
                  flex
                  min-h-[520px]
                  flex-col
                  items-center
                  justify-center
                  text-center
                "
              >
                <div
                  className="
                    flex
                    size-14
                    items-center
                    justify-center
                    border
                    border-[#ff3b24]/30
                    text-[#ff3b24]
                  "
                >
                  <CheckCircle2 size={25} strokeWidth={1.5} />
                </div>

                <h3
                  className="
                    mt-7
                    font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                    text-[2.8rem]
                    font-normal
                    uppercase
                    leading-[0.88]
                    tracking-[-0.02em]
                    text-[#f3efe7]

                    sm:text-[3.5rem]
                  "
                >
                  Message Ready.
                </h3>

                <p
                  className="
                    mt-4
                    max-w-[460px]
                    text-[13px]
                    leading-6
                    text-white/40

                    sm:text-[14px]
                    sm:leading-7
                  "
                >
                  Your enquiry has been prepared for WhatsApp. Send the message
                  there to continue the conversation with Inferno.
                </p>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className=" mt-7 inline-flex min-h-[54px] items-center justify-center gap-3 bg-[#ff3b24] px-7 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-[#ff4932] hover:shadow-[0_0_30px_rgba(255,59,36,0.14)]"
                  >
                    <MessageCircle size={17} strokeWidth={1.8} />

                    <span>Continue On WhatsApp</span>

                    <ArrowRight size={16} strokeWidth={1.8} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={resetForm}
                  className="
                    mt-8
                    inline-flex
                    min-h-[48px]
                    items-center
                    justify-center
                    gap-3
                    border
                    border-white/[0.12]
                    px-6
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.14em]
                    text-[#f3efe7]
                    transition-colors
                    hover:border-[#ff3b24]
                    hover:text-[#ff3b24]
                  "
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Name */}

                <div>
                  <label
                    htmlFor="name"
                    className="
                      block
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.17em]
                      text-white/35
                    "
                  >
                    Your Name
                    <span className="ml-1 text-[#ff3b24]">*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Enter your name"
                    className="
                      mt-3
                      h-12
                      w-full
                      border
                      border-white/[0.10]
                      bg-[#101010]
                      px-4
                      text-[13px]
                      text-[#f3efe7]
                      outline-none
                      placeholder:text-white/20
                      transition-colors
                      focus:border-[#ff3b24]/60
                    "
                  />
                </div>

                {/* Phone + Email */}

                <div
                  className="
                    grid
                    grid-cols-1
                    gap-7

                    sm:grid-cols-2
                  "
                >
                  <div>
                    <label
                      htmlFor="phone"
                      className="
                        block
                        text-[9px]
                        font-bold
                        uppercase
                        tracking-[0.17em]
                        text-white/35
                      "
                    >
                      Phone
                      <span className="ml-1 text-[#ff3b24]">*</span>
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      autoComplete="tel"
                      placeholder="Your phone number"
                      className="
                        mt-3
                        h-12
                        w-full
                        border
                        border-white/[0.10]
                        bg-[#101010]
                        px-4
                        text-[13px]
                        text-[#f3efe7]
                        outline-none
                        placeholder:text-white/20
                        transition-colors
                        focus:border-[#ff3b24]/60
                      "
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="
                        block
                        text-[9px]
                        font-bold
                        uppercase
                        tracking-[0.17em]
                        text-white/35
                      "
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      placeholder="Your email"
                      className="
                        mt-3
                        h-12
                        w-full
                        border
                        border-white/[0.10]
                        bg-[#101010]
                        px-4
                        text-[13px]
                        text-[#f3efe7]
                        outline-none
                        placeholder:text-white/20
                        transition-colors
                        focus:border-[#ff3b24]/60
                      "
                    />
                  </div>
                </div>

                {/* Experience + Interest */}

                <div
                  className="
                    grid
                    grid-cols-1
                    gap-7

                    sm:grid-cols-2
                  "
                >
                  <div>
                    <label
                      htmlFor="experience"
                      className="
                        block
                        text-[9px]
                        font-bold
                        uppercase
                        tracking-[0.17em]
                        text-white/35
                      "
                    >
                      Boxing Experience
                    </label>

                    <select
                      id="experience"
                      name="experience"
                      value={form.experience}
                      onChange={handleChange}
                      className="
                        mt-3
                        h-12
                        w-full
                        border
                        border-white/[0.10]
                        bg-[#101010]
                        px-4
                        text-[13px]
                        text-[#f3efe7]
                        outline-none
                        transition-colors
                        focus:border-[#ff3b24]/60
                      "
                    >
                      <option value="" className="bg-[#101010]">
                        Select experience
                      </option>

                      {experienceOptions.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#101010]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="interest"
                      className="
                        block
                        text-[9px]
                        font-bold
                        uppercase
                        tracking-[0.17em]
                        text-white/35
                      "
                    >
                      I'm Interested In
                    </label>

                    <select
                      id="interest"
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      className="
                        mt-3
                        h-12
                        w-full
                        border
                        border-white/[0.10]
                        bg-[#101010]
                        px-4
                        text-[13px]
                        text-[#f3efe7]
                        outline-none
                        transition-colors
                        focus:border-[#ff3b24]/60
                      "
                    >
                      <option value="" className="bg-[#101010]">
                        Select an option
                      </option>

                      {interestOptions.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#101010]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}

                <div>
                  <label
                    htmlFor="message"
                    className="
                      block
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.17em]
                      text-white/35
                    "
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us what you'd like to know..."
                    className="
                      mt-3
                      min-h-[130px]
                      w-full
                      resize-y
                      border
                      border-white/[0.10]
                      bg-[#101010]
                      px-4
                      py-3
                      text-[13px]
                      leading-6
                      text-[#f3efe7]
                      outline-none
                      placeholder:text-white/20
                      transition-colors
                      focus:border-[#ff3b24]/60
                    "
                  />
                </div>

                {/* Submit */}
                {status && (
                  <p
                    className=" text-[10px] leading-5 text-[#ff3b24]"
                    role="alert"
                  >
                    {status}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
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
                    hover:shadow-[0_0_30px_rgba(255,59,36,0.14)]

                    sm:w-auto
                    sm:min-w-[230px]
                  "
                >
                  <MessageCircle size={17} strokeWidth={1.8} />

                  <span>
                    {submitting ? "Sending..." : "Continue On WhatsApp"}
                  </span>

                  <ArrowRight
                    size={16}
                    strokeWidth={1.8}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />
                </button>

                <p
                  className="
                    text-[8px]
                    leading-5
                    text-white/20
                  "
                >
                  Your details are used only to respond to your enquiry.
                </p>
              </form>
            )}
          </div>

          {/* ===================================================
              SIDE INFORMATION
          =================================================== */}

          <aside
            className="
              flex
              flex-col
              border
              border-white/[0.10]
              bg-[#0b0b0b]
            "
          >
            <div className="border-b border-white/[0.08] p-6 sm:p-7">
              <span
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.2em]
                  text-[#ff3b24]
                "
              >
                Before You Visit
              </span>

              <h3
                className="
                  mt-4
                  font-[Impact,Haettenschweiler,'Arial_Narrow_Bold',sans-serif]
                  text-[2.5rem]
                  font-normal
                  uppercase
                  leading-[0.88]
                  tracking-[-0.02em]
                  text-[#f3efe7]

                  sm:text-[3rem]
                "
              >
                Let's Get
                <br />
                You Started.
              </h3>
            </div>

            <div className="flex-1 divide-y divide-white/[0.08]">
              <div className="p-6 sm:p-7">
                <span
                  className="
                    text-[8px]
                    font-bold
                    uppercase
                    tracking-[0.17em]
                    text-white/25
                  "
                >
                  01
                </span>

                <p
                  className="
                    mt-3
                    text-[12px]
                    leading-6
                    text-white/45
                  "
                >
                  Tell us your current experience level. Beginners are welcome
                  and don't need previous boxing experience.
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <span
                  className="
                    text-[8px]
                    font-bold
                    uppercase
                    tracking-[0.17em]
                    text-white/25
                  "
                >
                  02
                </span>

                <p
                  className="
                    mt-3
                    text-[12px]
                    leading-6
                    text-white/45
                  "
                >
                  Let us know what you're interested in so the team can point
                  you toward the appropriate training option.
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <span
                  className="
                    text-[8px]
                    font-bold
                    uppercase
                    tracking-[0.17em]
                    text-white/25
                  "
                >
                  03
                </span>

                <p
                  className="
                    mt-3
                    text-[12px]
                    leading-6
                    text-white/45
                  "
                >
                  If you'd rather speak directly, use the WhatsApp or phone
                  options above instead.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
