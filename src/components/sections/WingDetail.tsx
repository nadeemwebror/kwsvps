"use client";

import { motion } from "framer-motion";
import { CheckCircle, Video } from "lucide-react";
import { type Program } from "@/lib/programs";
import HoverMediaCard from "@/components/ui/HoverMediaCard";
import ImageSlideshow from "@/components/ui/ImageSlideshow";
import NewsCorner, { type NewsItem } from "@/components/sections/NewsCorner";
import UpcomingEvents from "@/components/sections/UpcomingEvents";
import Testimonials from "@/components/sections/Testimonials";
import { PARENT_GROUP_BY_SLUG, WING_STUDENT_VOICES } from "@/lib/constants";
import type { CardPost } from "@/lib/posts";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/**
 * Carries the tail of a heading in maroon.
 *
 * A trailing parenthetical is taken whole — "Upper Foundation Programme
 * (Grades 1 to 2)" reads as a name plus its class range, and accenting only the
 * last space-delimited token left a stray "2)" in red. Otherwise it is the last
 * word, as before.
 */
function accentLastWord(text: string) {
  const parenthetical = text.match(/^(.*?)(\([^()]*\))\s*$/);
  if (parenthetical) {
    const [, before, bracket] = parenthetical;
    return (
      <>
        {before}
        <span className="text-maroon">{bracket}</span>
      </>
    );
  }

  const words = text.split(" ");
  return (
    <>
      {words.slice(0, -1).join(" ")}{" "}
      <span className="text-maroon">{words.at(-1)}</span>
    </>
  );
}

const CREAM = "bg-[#faf7f2]";
const BEIGE = "bg-light-gray";

/**
 * News uses the photo card (NewsItem); events have no cover photo and use the
 * /events listing card (CardPost) instead.
 */
export interface WingFeed<T = NewsItem> {
  items: T[];
  viewAllHref: string;
  /** True when the listing page holds more than the four cards shown here. */
  hasMore: boolean;
}

export default function WingDetail({
  program,
  news,
  events,
}: {
  program: Program;
  /** CMS-managed rows; the section is skipped entirely when empty. */
  news?: WingFeed;
  events?: WingFeed<CardPost>;
}) {
  const shortName = program.title.replace(/\s*School$/i, "");

  const parentGroup = PARENT_GROUP_BY_SLUG[program.slug];
  const wingStudents = WING_STUDENT_VOICES[parentGroup];

  // Bands alternate cream/beige like the home page. Content blocks are
  // data-driven, so tones are assigned backwards from the end — the closing
  // News/Events/Testimonials strips start beige, so the last band is cream.
  const bands = [
    ...(program.wingBlocks
      ? program.wingBlocks.map((_, i) => `block-${i}`)
      : ["intro"]),
    program.curriculum && "curriculum",
    program.slideshow && "slideshow",
  ].filter(Boolean) as string[];

  const bandTone = (name: string) =>
    (bands.length - 1 - bands.indexOf(name)) % 2 === 0 ? CREAM : BEIGE;

  return (
    <>
      {/* ── Hero with Title Overlay — swap in program.heroVideo when ready ── */}
      <section className="relative w-full aspect-square flex items-end md:aspect-auto md:h-hero">
        {program.heroVideo ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={program.heroVideo}
            poster={program.heroImage}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <div className="absolute inset-0 bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50">
            <Video size={40} className="opacity-70" />
            <span className="text-sm font-medium">Video Placeholder</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            {program.title}
          </motion.h1>
          {program.classRange && (
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
              className="inline-block mt-4 rounded-full bg-maroon/15 border border-white/40 backdrop-blur-[1px] px-5 py-1.5 text-white text-sm font-semibold"
            >
              {program.classRange}
            </motion.span>
          )}
        </div>
      </section>

      {/* ── Wing content blocks — replaces the intro section when set ── */}
      {program.wingBlocks ? (
        program.wingBlocks.map((block, blockIndex) => (
          <section
            key={block.heading ?? blockIndex}
            className={`${bandTone(`block-${blockIndex}`)} ${
              blockIndex === 0 ? "pt-14 md:pt-16" : "pt-12 md:pt-14"
            } ${
              blockIndex === program.wingBlocks!.length - 1
                ? "pb-14 md:pb-16"
                : "pb-12 md:pb-14"
            }`}
          >
            <div className="max-w-7xl mx-auto px-6">
              {block.heading && (
                <motion.div {...fadeUp} className="text-center mb-8">
                  <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
                    {accentLastWord(block.heading)}
                  </h2>
                  <div className="w-16 h-1 bg-maroon rounded-full mx-auto" />
                  {block.subheading && (
                    <p className="text-warm-gray max-w-2xl mx-auto mt-4">
                      {block.subheading}
                    </p>
                  )}
                </motion.div>
              )}
              {block.paragraphs && (
                <motion.div {...fadeUp} className="max-w-4xl mx-auto space-y-5">
                  {block.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="text-warm-gray leading-relaxed text-base md:text-lg text-center"
                    >
                      {paragraph}
                    </p>
                  ))}
                </motion.div>
              )}
              {block.lists && (
                <div className="mt-8 max-w-4xl mx-auto space-y-10 md:space-y-12">
                  {block.lists.map((list, listIndex) => (
                    <motion.div key={list.title ?? listIndex} {...fadeUp}>
                      {list.title && (
                        <h3 className="font-serif text-charcoal text-2xl md:text-[1.9rem] font-bold tracking-tight mb-5">
                          {list.title}
                        </h3>
                      )}
                      <ul className="rounded-2xl border border-charcoal/12 px-6 py-4 md:px-8 md:py-6 grid sm:grid-cols-2 gap-x-8 gap-y-5">
                        {list.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-warm-gray"
                          >
                            <CheckCircle
                              size={20}
                              className="text-maroon mt-0.5 shrink-0"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              )}
              {block.features && (
                <div className="mt-10 space-y-10 md:space-y-14">
                  {block.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature.title}
                      {...fadeUp}
                      className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${
                        featureIndex % 2 === 1 ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <div className="w-full md:w-2/5 shrink-0">
                        {feature.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={feature.image}
                            alt={feature.title}
                            className="aspect-[4/3] w-full object-cover rounded-2xl shadow-md"
                          />
                        ) : (
                          <div className="aspect-[4/3] w-full border-2 border-dashed border-warm-gray/40 bg-[#faf7f2] rounded-2xl flex items-center justify-center text-warm-gray/80">
                            <span className="text-xs font-medium">
                              Image Placeholder
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading text-charcoal text-2xl font-bold tracking-tight mb-3">
                          {accentLastWord(feature.title)}
                        </h3>
                        <p className="text-warm-gray leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
              {block.tiles && (
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {block.tiles.map((tile, tileIndex) => (
                    <HoverMediaCard
                      key={tile.title}
                      title={tile.title}
                      description={tile.description}
                      image={tile.image}
                      index={tileIndex}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        ))
      ) : (
        <section className={`${bandTone("intro")} py-10 md:py-12`}>
          <div className="max-w-4xl mx-auto px-6">
            <motion.div {...fadeUp}>
              <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4 text-center">
                {accentLastWord(
                  program.introHeading ?? `What Makes Our ${shortName} Special?`
                )}
              </h2>
              <div className="w-16 h-1 bg-maroon rounded-full mb-8 mx-auto" />
              <p className="text-warm-gray leading-relaxed text-base md:text-lg text-center">
                {program.intro}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Curriculum as hover tiles — hover reveals the description ── */}
      {program.curriculum && (
        <section className={`${bandTone("curriculum")} py-10 md:py-12`}>
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
            >
              {program.learningHeading ? (
                accentLastWord(program.learningHeading)
              ) : (
                <>
                  Life in the <span className="text-maroon">{shortName}</span>
                </>
              )}
            </motion.h2>
            <motion.p
              {...fadeUp}
              className="text-warm-gray text-center max-w-2xl mx-auto mb-8"
            >
              {/* {program.learningSubtitle ??
                "Hover over each card to learn more. Photos coming soon."} */}
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {program.curriculum.map((item, i) => (
                <HoverMediaCard
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  image={item.image}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Slideshow — captioned photos, placeholders until images are set ── */}
      {program.slideshow && (
        <section className={`${bandTone("slideshow")} py-10 md:py-12`}>
          <ImageSlideshow slides={program.slideshow} />
        </section>
      )}

      {news && (
        <NewsCorner
          items={news.items}
          viewAllHref={news.viewAllHref}
          showViewAll={news.hasMore}
        />
      )}

      {events && (
        <UpcomingEvents
          items={events.items}
          viewAllHref={events.viewAllHref}
          showViewAll={events.hasMore}
        />
      )}

      {/* ── Community Voices — the home page "Voices of Trust" ── */}
      {/* Parents lead: a wing is a stage of school, and a student voice usually
          speaks about a subject, so those sit on the subject pages instead. The
          exception is a student writing about the school itself — that voice has
          no subject page to belong to, so it joins the parents on its own wing,
          and the tab appears only for a wing that has one. Locked to this wing —
          a Foundation visitor reads Foundation parents, not a switcher across
          all three wings. */}
      <Testimonials
        tabs={wingStudents ? ["Parents", "Students"] : ["Parents"]}
        parentGroup={parentGroup}
        students={wingStudents}
        lockGroup
      />

    </>
  );
}
