import type { Metadata } from "next";
import CommunityDetail from "@/components/sections/CommunityDetail";
import { getCommunitySection } from "@/lib/community";

const section = getCommunitySection("didis-and-bhaiyas")!;

export const metadata: Metadata = {
  title: `${section.title} — Our Community | Khaitan World School`,
  description: section.cardDescription,
};

export default function Page() {
  return <CommunityDetail section={section} />;
}
