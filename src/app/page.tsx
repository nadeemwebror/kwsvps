import Hero from "@/components/sections/Hero";
import AwardsBar from "@/components/sections/AwardsBar";
import Approach from "@/components/sections/Approach";
import Stats from "@/components/sections/Stats";
import Commitments from "@/components/sections/Commitments";
import CampusTour from "@/components/sections/CampusTour";
import Testimonials from "@/components/sections/Testimonials";
import BlogPreview from "@/components/sections/BlogPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <AwardsBar />
      <Approach />
      <Stats />
      <Commitments />
      <CampusTour />
      <Testimonials />
      <BlogPreview />
    </>
  );
}
