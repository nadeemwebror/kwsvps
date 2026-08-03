import { PrismaClient, PostType, PostStatus, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import slugify from "slugify";

const prisma = new PrismaClient();

const IMG = "https://khaitanworld.com/wp-content/uploads";

const slug = (s: string) => slugify(s, { lower: true, strict: true });

// The three posts that previously lived hardcoded in src/lib/constants.ts.
const LEGACY_BLOGS = [
  {
    title: "How I Went From Lazy Student to a Success: The Ultimate Guide",
    excerpt:
      "Do you feel like you are stuck in 'mental gridlock'? Discover science-backed strategies to transform your study habits.",
    category: "Student Tips",
    image: `${IMG}/2026/01/How-I-went-from-lazy-student-to-a-success.png`,
    readingTimeMinutes: 8,
    publishedAt: new Date("2025-04-01"),
  },
  {
    title: "Can I Score 95+ Above in 10th Boards?",
    excerpt:
      "Your ultimate guide to success in CBSE board exams. Proven strategies from our top-performing students.",
    category: "Academics",
    image: `${IMG}/2026/01/CAN-I-SCORE-95-ABOVE-IN-10TH-BOARDS.png`,
    readingTimeMinutes: 6,
    publishedAt: new Date("2025-03-01"),
  },
  {
    title: "How Much Screen Time is Too Much for Kids?",
    excerpt:
      "What's the magic number? Understanding the challenge of managing your child's screen time in the digital age.",
    category: "Parenting",
    image: `${IMG}/2025/12/How-much-screen-time-is-too-much-for-kids.png`,
    readingTimeMinutes: 5,
    publishedAt: new Date("2025-02-01"),
  },
];

async function main() {
  // 1. First editor user
  const email = process.env.SEED_EDITOR_EMAIL || "editor@khaitanworld.com";
  const password = process.env.SEED_EDITOR_PASSWORD || "change-me-after-first-login";
  const passwordHash = await bcrypt.hash(password, 10);

  const editor = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      passwordHash,
      name: "KWS Editor",
      role: Role.ADMIN,
    },
  });
  console.log(`✓ Editor user: ${editor.email}`);

  // 2. Default categories
  const categoryNames = ["Student Tips", "Academics", "Parenting", "School News", "Events"];
  const categories: Record<string, string> = {};
  for (const name of categoryNames) {
    const cat = await prisma.category.upsert({
      where: { slug: slug(name) },
      update: { name },
      create: { name, slug: slug(name) },
    });
    categories[name] = cat.id;
  }
  console.log(`✓ Categories: ${categoryNames.join(", ")}`);

  // 2b. Wing categories — the fixed set the admin post form offers and the
  // News Corner / Upcoming Events rows on the wing pages filter on. Slugs must
  // match src/lib/wing-categories.ts.
  const wingCategories = [
    { name: "Foundation School", slug: "foundation-school" },
    { name: "Junior School", slug: "junior-school" },
    { name: "Senior School", slug: "senior-school" },
    { name: "All School", slug: "all-school" },
  ];
  for (const c of wingCategories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name },
      create: c,
    });
  }
  console.log(`✓ Wing categories: ${wingCategories.map((c) => c.name).join(", ")}`);

  // 3. Migrate the legacy hardcoded blog posts
  for (const b of LEGACY_BLOGS) {
    const postSlug = slug(b.title);
    await prisma.post.upsert({
      where: { slug: postSlug },
      update: {},
      create: {
        title: b.title,
        slug: postSlug,
        type: PostType.BLOG,
        status: PostStatus.PUBLISHED,
        excerpt: b.excerpt,
        content: `<p>${b.excerpt}</p>`,
        coverImage: b.image,
        readingTimeMinutes: b.readingTimeMinutes,
        metaDescription: b.excerpt,
        publishedAt: b.publishedAt,
        authorId: editor.id,
        categoryId: categories[b.category],
      },
    });
    console.log(`✓ Post: ${b.title}`);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
