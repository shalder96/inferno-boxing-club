import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import SiteLayout from "./components/layout/SiteLayout";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Classes = lazy(() => import("./pages/Classes"));
const Trainers = lazy(() => import("./pages/Trainers"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Reviews = lazy(() => import("./pages/Reviews"));
const Contact = lazy(() => import("./pages/Contact"));
const FAQ = lazy(() => import("./pages/FAQ"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageLoader() {
  return (
    <div
      className="
        flex
        min-h-[60vh]
        items-center
        justify-center
        bg-[#080808]
        text-[#f3efe7]
      "
    >
      <div className="text-center">
        <div
          className="
            mx-auto
            size-8
            animate-spin
            rounded-full
            border-2
            border-white/10
            border-t-[#ff3b24]
          "
        />

        <p
          className="
            mt-4
            text-[9px]
            font-bold
            uppercase
            tracking-[0.2em]
            text-white/30
          "
        >
          Loading
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/boxing-classes" element={<Classes />} />

          <Route path="/trainers" element={<Trainers />} />

          <Route path="/gallery" element={<Gallery />} />

          <Route path="/reviews" element={<Reviews />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/faq" element={<FAQ />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
