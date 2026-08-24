import FAQCTA from "../components/faq/FAQCTA";
import FAQHero from "../components/faq/FAQHero";
import FAQList from "../components/faq/FAQList";
import SEO from "../components/common/SEO";

export default function FAQ() {
  return (
    <>
      <SEO
        title="Boxing Training FAQ"
        description="Find answers about boxing experience levels, training sessions, trial classes, location and contacting Inferno Boxing Club."
        path="/faq"
      />
      <main className="bg-[#080808] text-[#f3efe7]">
        <FAQHero />
        <FAQList />
        <FAQCTA />
      </main>
    </>
  );
}
