import Hero from "@/components/sections/Hero";
import Legacy from "@/components/sections/Legacy";
import Stats from "@/components/sections/Stats";
import LearningPrograms from "@/components/sections/LearningPrograms";
import Happenings from "@/components/sections/Happenings";
import CampusTour from "@/components/sections/CampusTour";
import SafetySecurity from "@/components/sections/SafetySecurity";
import Testimonials from "@/components/sections/Testimonials";
import FAQs from "@/components/sections/FAQs";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

export default function Home() {
  return (
    <>
      <Hero />
      {/* <Legacy /> */}
      <Stats />
      <LearningPrograms />
      <Happenings />
      <CampusTour />
      <SafetySecurity />
      <Testimonials />
      <FAQs />
      <AdmissionCTA />
    </>
  );
}
