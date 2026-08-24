import ClassesHero from "../components/classes/ClassesHero";
import ClassesPrograms from "../components/classes/ClassesPrograms";
import ClassesGuide from "../components/classes/ClassesGuide";
import ClassesFocus from "../components/classes/ClassesFocus";
import ClassesSchedule from "../components/classes/ClassesSchedule";
import ClassesExpect from "../components/classes/ClassesExpect";
import ClassesFAQ from "../components/classes/ClassesFAQ";
import ClassesCTA from "../components/classes/ClassesCTA";
import SEO from "../components/common/Seo";

export default function Classes() {
  return (
    <>
      <SEO
        title="Boxing Classes & Training Programs"
        description="Explore boxing training programs at Inferno Boxing Club in Whitefield, Bengaluru."
        path="/boxing-classes"
      />
      <main className="bg-[#080808] text-[#f3efe7]">
        <ClassesHero />
        <ClassesPrograms />
        <ClassesGuide />
        <ClassesFocus />
        <ClassesSchedule />
        <ClassesExpect />
        <ClassesFAQ />
        <ClassesCTA />
      </main>
    </>
  );
}
