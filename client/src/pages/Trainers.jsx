import TrainersHero from "../components/trainers/TrainersHero";
import TrainersPhilosophy from "../components/trainers/TrainersPhilosophy";
import TrainerApproach from "../components/trainers/TrainersApproach";
import TrainersProfiles from "../components/trainers/TrainersProfiles";
import TrainersCTA from "../components/trainers/TrainersCTA";
import SEO from "../components/common/SEO";

export default function Trainers() {
  return (
    <>
      <SEO
        title="Boxing Trainers"
        description="Meet the trainers at Inferno Boxing Club in Whitefield, Bengaluru."
        path="/trainers"
      />
      <main className="bg-[#080808] text-[#f3efe7]">
        <TrainersHero />
        <TrainersPhilosophy />
        <TrainerApproach />
        <TrainersProfiles />
        <TrainersCTA />
      </main>
    </>
  );
}
