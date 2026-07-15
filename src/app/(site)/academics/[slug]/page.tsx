import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgramDetail from "@/components/sections/ProgramDetail";
import WingDetail from "@/components/sections/WingDetail";
import { PROGRAMS, getProgramBySlug } from "@/lib/programs";

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: "Program not found" };
  return {
    title: `${program.title} — Academics | Khaitan World School`,
    description: program.cardDescription,
  };
  
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  if (program.group === "wings") {
    return <WingDetail program={program} />;
  }
  return <ProgramDetail program={program} />;
}
