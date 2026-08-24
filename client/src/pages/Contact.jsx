import ContactCTA from "../components/contact/ContactCTA";
import ContactForm from "../components/contact/ContactForm";
import ContactHero from "../components/contact/ContactHero";
import ContactLocation from "../components/contact/ContactLocation";
import SEO from "../components/common/SEO";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Inferno Boxing Club"
        description="Contact Inferno Boxing Club in Hoodi, Whitefield, Bengaluru for boxing classes, trial sessions and training enquiries."
        path="/contact"
      />
      <main className="bg-[#080808] text-[#f3efe7]">
        <ContactHero />

        <ContactForm />

        <ContactLocation />

        <ContactCTA />
      </main>
    </>
  );
}
