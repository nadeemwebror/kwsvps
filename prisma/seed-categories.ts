/**
 * Create (or rename) just the wing categories the admin post form offers.
 *
 * `npm run db:seed` also creates an editor user and re-inserts the three
 * legacy blog posts, which would resurrect them if they have since been
 * deleted. This script touches nothing but the Category table, so it is safe
 * to run against production.
 *
 *   npm run db:seed:categories
 *
 * Idempotent — upserts on slug, so re-running changes nothing.
 */
import { PrismaClient } from "@prisma/client";
import { WING_CATEGORIES } from "../src/lib/wing-categories";

const prisma = new PrismaClient();

async function main() {
  for (const { slug, name } of WING_CATEGORIES) {
    const before = await prisma.category.findUnique({ where: { slug } });
    await prisma.category.upsert({
      where: { slug },
      update: { name },
      create: { slug, name },
    });
    console.log(`${before ? "· exists" : "✓ created"}  ${name} (${slug})`);
  }

  const all = await prisma.category.findMany({ orderBy: { name: "asc" } });
  console.log(
    `\nCategory table now holds: ${all.map((c) => c.slug).join(", ")}`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
