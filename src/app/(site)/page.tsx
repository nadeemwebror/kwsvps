import Hero from "@/components/sections/Hero";
import Legacy from "@/components/sections/Legacy";
import LearningPrograms from "@/components/sections/LearningPrograms";
import OurApproach from "@/components/sections/OurApproach";
import OurCommitment from "@/components/sections/OurCommitment";
import WalkThroughCampus from "@/components/sections/WalkThroughCampus";
import WhyFamiliesChooseKws from "@/components/sections/WhyFamiliesChooseKws";
import FamiliesWhoChoseKhaitan from "@/components/sections/FamiliesWhoChoseKhaitan";
import PeopleBehindSchool from "@/components/sections/PeopleBehindSchool";
import Recognitions from "@/components/sections/Recognitions";
import AdmissionEnquiry from "@/components/sections/AdmissionEnquiry";

export default function Home() {
  return (
    <>
      <Hero />
      {/* <Legacy /> */}
      <LearningPrograms />
      <OurApproach />
      <OurCommitment />
      <WalkThroughCampus />
      <WhyFamiliesChooseKws />
      <FamiliesWhoChoseKhaitan />
      <PeopleBehindSchool />
      <Recognitions />
      <AdmissionEnquiry />
    </>
  );
}
