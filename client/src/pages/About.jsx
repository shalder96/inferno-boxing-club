import AboutHero from "../components/about/AboutHero";
import AboutPhilosophy from "../components/about/AboutPhilosophy";
import AboutFocus from "../components/about/AboutFocus";
import AboutLevels from "../components/about/AboutLevels";
import AboutCommunity from "../components/about/AboutCommunity";
import AboutExperience from "../components/about/AboutExperience";
import AboutCTA from "../components/about/AboutCTA";
import SEO from "../components/common/SEO";

export default function About() {
  return (
    <>
      <SEO
        title="About Inferno Boxing Club"
        description="Learn about Inferno Boxing Club in Hoodi, Whitefield, Bengaluru and its approach to boxing training."
        path="/about"
      />
      <div className="bg-[#080808] text-[#f3efe7]">
        <AboutHero />
        <AboutPhilosophy />
        <AboutFocus />
        <AboutLevels />
        <AboutCommunity />
        <AboutExperience />
        <AboutCTA />
      </div>
    </>
  );
}
