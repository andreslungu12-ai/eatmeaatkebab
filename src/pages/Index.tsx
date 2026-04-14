import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SpecialtiesSection from "@/components/SpecialtiesSection";
import WhyUsSection from "@/components/WhyUsSection";
import MenuSection from "@/components/MenuSection";
import ReviewsSection from "@/components/ReviewsSection";
import GallerySection from "@/components/GallerySection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <SpecialtiesSection />
      <WhyUsSection />
      <MenuSection />
      <ReviewsSection />
      <GallerySection />
      <AboutSection />
      <ContactSection />
      <MapSection />
      <Footer />
    </div>
  );
};

export default Index;
