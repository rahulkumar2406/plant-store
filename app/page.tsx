import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import TrendingPlants from "./components/TrendingPlants";
import TopSelling from "./components/TopSelling";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroBanner />
      <TrendingPlants />
      <TopSelling />
      <Reviews />
      <Footer />
    </main>
  );
}