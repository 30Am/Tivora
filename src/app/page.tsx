import { AnnouncementBar } from "@/components/AnnouncementBar";
import { TopNavBar } from "@/components/TopNavBar";
import { Hero } from "@/components/Hero";
import { CategoryGrid } from "@/components/CategoryGrid";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { QualityBanner } from "@/components/QualityBanner";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <TopNavBar />
      <main>
        <Hero />
        <CategoryGrid />
        <FeaturedProducts />
        <QualityBanner />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
