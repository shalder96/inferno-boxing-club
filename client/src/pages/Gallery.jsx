import GalleryCTA from "../components/gallery/GalleryCTA";
import GalleryGrid from "../components/gallery/GalleryGrid";
import GalleryHero from "../components/gallery/GalleryHero";
import GalleryMoments from "../components/gallery/GalleryMoments";
import SEO from "../components/common/SEO";

export default function Gallery() {
  return (
    <>
      <SEO
        title="Boxing Training Gallery"
        description="See training sessions and the boxing environment at Inferno Boxing Club."
        path="/gallery"
      />
      <main className="bg-[#080808] text-[#f3efe7]">
        <GalleryHero />
        <GalleryGrid />
        <GalleryMoments />
        <GalleryCTA />
      </main>
    </>
  );
}
