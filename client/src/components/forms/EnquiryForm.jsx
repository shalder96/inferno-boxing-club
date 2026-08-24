import { useState } from "react";
import { submitEnquiry } from "../../services/enquiryService";

const initial = {
  name: "",
  phone: "",
  email: "",
  experience: "Beginner",
  preferredTime: "",
  message: "",
  company: "",
};

export default function EnquiryForm() {
  const [form, setForm] = useState(initial);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const update = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    // Honeypot protection
    if (form.company) return;

    const cleanPhone = form.phone.replace(/\D/g, "").slice(-10);

    // Basic validation
    if (!form.name.trim() || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setStatus({
        type: "error",
        message:
          "Please enter your name and a valid 10-digit Indian phone number.",
      });

      return;
    }

    try {
      setLoading(true);

      await submitEnquiry({
        ...form,
        phone: cleanPhone,
      });

      setStatus({
        type: "success",
        message:
          "Thanks — we've received your enquiry. The club can contact you shortly.",
      });

      setForm(initial);
    } catch (error) {
      setStatus({
        type: "error",
        message: error?.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="
        w-full
        space-y-7
      "
    >
      {/* =====================================================
          FORM GRID
      ===================================================== */}

      <div
        className="
          grid
          grid-cols-1
          gap-5

          md:grid-cols-2
          md:gap-6
        "
      >
        {/* ===================================================
            NAME
        =================================================== */}

        <div className="space-y-2">
          <label
            htmlFor="name"
            className="
              block
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-white/45
            "
          >
            Name <span className="text-[#ff3b24]">*</span>
          </label>

          <input
            id="name"
            name="name"
            value={form.name}
            onChange={update}
            autoComplete="name"
            required
            className="
              min-h-[50px]
              w-full
              border
              border-white/[0.12]
              bg-[#0b0b0b]
              px-4
              text-[13px]
              text-[#f3efe7]
              outline-none
              placeholder:text-white/20
              transition-all
              duration-300

              hover:border-white/[0.20]

              focus:border-[#ff3b24]/60
              focus:bg-[#101010]
              focus:ring-1
              focus:ring-[#ff3b24]/20
            "
            placeholder="Your name"
          />
        </div>

        {/* ===================================================
            PHONE
        =================================================== */}

        <div className="space-y-2">
          <label
            htmlFor="phone"
            className="
              block
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-white/45
            "
          >
            Phone <span className="text-[#ff3b24]">*</span>
          </label>

          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={update}
            inputMode="tel"
            autoComplete="tel"
            required
            className="
              min-h-[50px]
              w-full
              border
              border-white/[0.12]
              bg-[#0b0b0b]
              px-4
              text-[13px]
              text-[#f3efe7]
              outline-none
              placeholder:text-white/20
              transition-all
              duration-300

              hover:border-white/[0.20]

              focus:border-[#ff3b24]/60
              focus:bg-[#101010]
              focus:ring-1
              focus:ring-[#ff3b24]/20
            "
            placeholder="10-digit mobile number"
          />
        </div>

        {/* ===================================================
            EMAIL
        =================================================== */}

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="
              block
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-white/45
            "
          >
            Email
          </label>

          <input
            id="email"
            name="email"
            value={form.email}
            onChange={update}
            type="email"
            autoComplete="email"
            className="
              min-h-[50px]
              w-full
              border
              border-white/[0.12]
              bg-[#0b0b0b]
              px-4
              text-[13px]
              text-[#f3efe7]
              outline-none
              placeholder:text-white/20
              transition-all
              duration-300

              hover:border-white/[0.20]

              focus:border-[#ff3b24]/60
              focus:bg-[#101010]
              focus:ring-1
              focus:ring-[#ff3b24]/20
            "
            placeholder="you@example.com"
          />
        </div>

        {/* ===================================================
            EXPERIENCE
        =================================================== */}

        <div className="space-y-2">
          <label
            htmlFor="experience"
            className="
              block
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-white/45
            "
          >
            Experience
          </label>

          <select
            id="experience"
            name="experience"
            value={form.experience}
            onChange={update}
            className="
              min-h-[50px]
              w-full
              appearance-none
              border
              border-white/[0.12]
              bg-[#0b0b0b]
              px-4
              text-[13px]
              text-[#f3efe7]
              outline-none
              transition-all
              duration-300

              hover:border-white/[0.20]

              focus:border-[#ff3b24]/60
              focus:bg-[#101010]
              focus:ring-1
              focus:ring-[#ff3b24]/20
            "
          >
            <option value="Beginner">Beginner</option>

            <option value="Intermediate">Intermediate</option>

            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {/* ===================================================
            PREFERRED TIME
        =================================================== */}

        <div className="space-y-2 md:col-span-2">
          <label
            htmlFor="preferredTime"
            className="
              block
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-white/45
            "
          >
            Preferred training time
          </label>

          <input
            id="preferredTime"
            name="preferredTime"
            value={form.preferredTime}
            onChange={update}
            placeholder="e.g. Weekday evenings"
            className="
              min-h-[50px]
              w-full
              border
              border-white/[0.12]
              bg-[#0b0b0b]
              px-4
              text-[13px]
              text-[#f3efe7]
              outline-none
              placeholder:text-white/20
              transition-all
              duration-300

              hover:border-white/[0.20]

              focus:border-[#ff3b24]/60
              focus:bg-[#101010]
              focus:ring-1
              focus:ring-[#ff3b24]/20
            "
          />
        </div>

        {/* ===================================================
            MESSAGE
        =================================================== */}

        <div className="space-y-2 md:col-span-2">
          <label
            htmlFor="message"
            className="
              block
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-white/45
            "
          >
            Message
          </label>

          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={update}
            rows={5}
            placeholder="Tell us what you want to train for..."
            className="
              min-h-[140px]
              w-full
              resize-y
              border
              border-white/[0.12]
              bg-[#0b0b0b]
              px-4
              py-3
              text-[13px]
              leading-6
              text-[#f3efe7]
              outline-none
              placeholder:text-white/20
              transition-all
              duration-300

              hover:border-white/[0.20]

              focus:border-[#ff3b24]/60
              focus:bg-[#101010]
              focus:ring-1
              focus:ring-[#ff3b24]/20
            "
          />
        </div>

        {/* ===================================================
            HONEYPOT
        =================================================== */}

        <div
          aria-hidden="true"
          className="
            absolute
            left-[-9999px]
            top-auto
            h-px
            w-px
            overflow-hidden
          "
        >
          <label htmlFor="company">Company</label>

          <input
            id="company"
            name="company"
            value={form.company}
            onChange={update}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      {/* =====================================================
          SUBMIT
      ===================================================== */}

      <button
        type="submit"
        disabled={loading}
        className="
          group
          inline-flex
          min-h-[54px]
          w-full
          items-center
          justify-center
          bg-[#ff3b24]
          px-7
          text-[10px]
          font-bold
          uppercase
          tracking-[0.14em]
          text-white
          outline-none
          transition-all
          duration-300

          hover:bg-[#ff4932]
          hover:shadow-[0_0_30px_rgba(255,59,36,0.12)]

          focus:ring-2
          focus:ring-[#ff3b24]/40
          focus:ring-offset-2
          focus:ring-offset-[#080808]

          disabled:cursor-not-allowed
          disabled:opacity-50
          disabled:hover:bg-[#ff3b24]
          disabled:hover:shadow-none

          sm:w-auto
          sm:min-w-[220px]
        "
      >
        {loading ? "Sending..." : "Book My Trial Class"}
      </button>

      {/* =====================================================
          STATUS
      ===================================================== */}

      {status.message && (
        <p
          role="status"
          aria-live="polite"
          className={`
            border
            px-4
            py-3
            text-[11px]
            leading-5

            ${
              status.type === "success"
                ? "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-300"
                : "border-[#ff3b24]/20 bg-[#ff3b24]/[0.06] text-[#ff8b7d]"
            }
          `}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
