import Hero from "@/components/sections/Hero";
import Legacy from "@/components/sections/Legacy";
import LearningPrograms from "@/components/sections/LearningPrograms";
import OurCommitment from "@/components/sections/OurCommitment";
import WalkThroughCampus from "@/components/sections/WalkThroughCampus";
import WhyFamiliesChooseKws from "@/components/sections/WhyFamiliesChooseKws";
import FamiliesWhoChoseKhaitan from "@/components/sections/FamiliesWhoChoseKhaitan";
import PeopleBehindSchool from "@/components/sections/PeopleBehindSchool";
import Recognitions from "@/components/sections/Recognitions";
import AdmissionEnquiry from "@/components/sections/AdmissionEnquiry";
import AdmissionPopup from "@/components/ui/AdmissionPopup";

export default function Home() {
  return (
    <>
      {/* Open House popup — hidden for now. The component and its styles are
          untouched; drop the comment markers to bring it back.
          Home page only — the creative greets arrivals, it does not follow
          them around the site. */}
      {/* <AdmissionPopup /> */}
      <Hero />
      {/* <Legacy /> */}
      <LearningPrograms />
      <OurCommitment />
      <WhyFamiliesChooseKws />
      <WalkThroughCampus />
      <AdmissionEnquiry />
      <FamiliesWhoChoseKhaitan />
      <PeopleBehindSchool />
      <Recognitions />
    </>
  );
}
