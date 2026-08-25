import { siteConfig } from "../config/siteConfig";

export function buildEnquiryWhatsAppUrl(form) {
  const lines = [
    "Hi Inferno Boxing Club,",
    "",
    "I have submitted an enquiry through your website.",
    "",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email ? `Email: ${form.email}` : null,
    form.experience ? `Experience: ${form.experience}` : null,
    form.interest ? `Interested in: ${form.interest}` : null,
    "",
    form.message ? `Message:\n${form.message}` : null,
  ];

  const message = lines.filter(Boolean).join("\n");

  return `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(message)}`;
}
