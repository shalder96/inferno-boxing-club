import { Outlet } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";
import MobileActionBar from "./MobileCtaBar";

export default function SiteLayout() {
  return (
    <div className="min-h-screen bg-[#080808] text-[#f3efe7]">
      <Header />

      <main id="main">
        <Outlet />
      </main>

      <Footer />

      <MobileActionBar />
    </div>
  );
}
