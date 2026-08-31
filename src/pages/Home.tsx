import Hero from "../components/sections/Hero";
import Intro from "../components/sections/Intro";
import Stats from "../components/sections/Stats";
import SignatureExperiences from "../components/sections/SignatureExperiences";
import WeddingsTeaser from "../components/sections/WeddingsTeaser";
import WeddingTypesGallery from "../components/sections/WeddingTypesGallery";
import MiceTeaser from "../components/sections/MiceTeaser";
import Recognition from "../components/sections/Recognition";
import BoutiqueProperty from "../components/sections/BoutiqueProperty";
import PortfolioTeaser from "../components/sections/PortfolioTeaser";
import VideoSection from "../components/sections/VideoSection";
import Testimonials from "../components/sections/Testimonials";
import JournalTeaser from "../components/sections/JournalTeaser";
import ContactCta from "../components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Stats />
      <SignatureExperiences />
      <WeddingsTeaser />
      <WeddingTypesGallery />
      <MiceTeaser />
      <Recognition />
      <BoutiqueProperty />
      <PortfolioTeaser />
      <VideoSection />
      <Testimonials />
      <JournalTeaser />
      <ContactCta />
    </>
  );
}
