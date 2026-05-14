import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import LearningPrograms from "@/components/sections/LearningPrograms";
import StudentsSpotlight from "@/components/sections/StudentsSpotlight";
import Happenings from "@/components/sections/Happenings";
import AwardsBar from "@/components/sections/AwardsBar";
import CampusTour from "@/components/sections/CampusTour";
import SafetySecurity from "@/components/sections/SafetySecurity";
import Testimonials from "@/components/sections/Testimonials";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import FAQs from "@/components/sections/FAQs";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <LearningPrograms />
      <AdmissionCTA />
      <StudentsSpotlight />
      <Happenings />
      <CampusTour />
      <AwardsBar />
      <SafetySecurity />
      <Testimonials />
      <FAQs />
    </>
  );
}
