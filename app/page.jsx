import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import Products from "./components/Products";
import WhyAgroSphere from "./components/WhyAgroSphere";
import HowItWorks from "./components/HowItWorks";
import LatestTrends from "./components/LatestTrends";
import Testimonials from "./components/Testimonials";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <StatsBar />
      <Products />
      <WhyAgroSphere />
      <HowItWorks />
      <LatestTrends />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  );
}
