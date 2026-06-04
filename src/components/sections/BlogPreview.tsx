import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { PostCard } from "@/components/blog/PostCard";
import { getPublishedPosts, toCardPost } from "@/lib/posts";

export default async function BlogPreview() {
  const posts = await getPublishedPosts({ limit: 3 });

  if (posts.length === 0) return null;

  const cards = posts.map(toCardPost);

  return (
    <section className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Insights & Stories"
          title="Life @"
          highlight="Khaitan"
          description="Explore stories, insights, and tips from our vibrant school community."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 border-2 border-maroon text-maroon font-semibold px-8 py-3 rounded-full hover:bg-maroon-dark hover:text-white transition-all"
          >
            View All Articles <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
