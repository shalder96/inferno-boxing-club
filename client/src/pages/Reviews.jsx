import ReviewsCTA from "../components/reviews/ReviewsCTA";
import ReviewsHero from "../components/reviews/ReviewsHero";
import ReviewsHighlights from "../components/reviews/ReviewsHighlights";
import ReviewsList from "../components/reviews/ReviewsList";
import SEO from "../components/common/Seo"

export default function Reviews() {
  return (
    <>
      <SEO
        title="Reviews"
        description="Read reviews and feedback about Inferno Boxing Club in Whitefield, Bengaluru."
        path="/reviews"
      />
      <main className="bg-[#080808] text-[#f3efe7]">
        <ReviewsHero />
        <ReviewsList />
        <ReviewsHighlights />
        <ReviewsCTA />
      </main>
    </>
  );
}
