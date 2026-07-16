"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Wellbeing pillars ── */
type Card = { name: string; desc: string };
type GalleryImage = { src: string; alt: string };
type Block = {
  heading: string;
  lead?: string;
  cards?: Card[];
  cardCols?: string;
  images?: GalleryImage[];
};
type Pillar = {
  title: string;
  intros: string[];
  image: string;
  imageAlt: string;
  blocks: Block[];
};

const pillars: Pillar[] = [
  {
    title: "Academic wellbeing",
    intros: [
      "We use active, student-centered approaches that connect learning to the real world, so children build knowledge alongside critical thinking, creativity and collaboration.",
    ],
    image: "/assets/learning_studios.jpg",
    imageAlt: "Students engaged in classroom learning",
    blocks: [
      {
        heading: "How our students learn",
        cardCols: "sm:grid-cols-2",
        cards: [
          {
            name: "Project Based Learning",
            desc: "Project-Based Learning is a dynamic, student-centered approach that empowers learners to acquire knowledge and skills through engaging, real-world projects. It emphasises inquiry, exploration and problem-solving as students work collaboratively to address complex questions or challenges. By connecting learning to practical applications, PBL fosters critical thinking, creativity and collaboration.",
          },
          {
            name: "Experiential Learning",
            desc: "This method involves students actively participating in meaningful activities, reflecting on their experiences and applying their knowledge to real-world situations. Experiential learning provides hands-on experience, allowing students to connect theory with practice and gain deeper insights through direct involvement.",
          },
          {
            name: "Inquiry Based Learning",
            desc: "Inquiry-based learning emphasises exploration, questioning and critical thinking. In this process, students actively engage by asking questions, investigating solutions and constructing their understanding of the subject matter.",
          },
          {
            name: "Social, Emotional and Ethical Learning",
            desc: "At KWS, we are committed to nurturing not just academically proficient students, but also emotionally intelligent, compassionate and ethically grounded individuals. Our Social, Emotional and Ethical (SEE) Learning program is designed to equip students with the skills needed to navigate life's challenges with empathy, resilience and integrity.",
          },
        ],
      },
      {
        heading: "Academic wellbeing in action",
        lead: "Real-world projects, technology-enabled inquiry and social-emotional learning, all part of everyday classroom life.",
        images: [
          {
            src: "/assets/acadamicup1.jpg",
            alt: "A Khaitan World School student during a project-based learning activity.",
          },
          {
            src: "/assets/technolgyup1.jpg",
            alt: "Khaitan World School students working together on tablets during a technology-enabled inquiry lesson.",
          },
          {
            src: "/assets/emotionnew.jpg",
            alt: "A SEE Week display board at Khaitan World School with students' written reflections.",
          },
        ],
      },
    ],
  },
  {
    title: "Creative wellbeing",
    intros: [
      "Creative Wellbeing at our school nurtures self-expression through drama, dance and music. Students explore their emotions, build confidence and develop teamwork skills in a fun, supportive environment that fosters creativity and personal growth.",
    ],
    image: "/assets/dance.jpg",
    imageAlt: "Students in a dance performance",
    blocks: [
      {
        heading: "Creative pursuits",
        lead: "Performing arts, visual arts and Kautukum, our interest-led hobby clubs, give every child a way to express themselves.",
        cardCols: "sm:grid-cols-2 lg:grid-cols-3",
        cards: [
          {
            name: "Dance",
            desc: "Classical and contemporary dance that builds expression and confidence on stage.",
          },
          {
            name: "Music",
            desc: "Singing, keyboard and percussion in the school music room.",
          },
          {
            name: "Visual Arts",
            desc: "Colour, form and imagination explored through painting and craft.",
          },
          {
            name: "Baketopia",
            desc: "Hands-on baking and kitchen skills in the Baketopia hobby club.",
          },
          {
            name: "Photography",
            desc: "Learning to frame and capture images in the photography club.",
          },
          {
            name: "Sculpture",
            desc: "Shaping clay and form by hand in the sculpture club.",
          },
        ],
      },
    ],
  },
  {
    title: "Physical wellbeing",
    intros: [
      "Physical Wellbeing at our school focuses on Manipulative Skills such as handling balls and hoops, Gross Motor Skills such as jumping, running and balancing, Kinesthetic Skills of body awareness and movement control, and Swimming, including water safety and techniques.",
      "Children develop fine motor skills through ball control with feet and hands and striking with the hand, and take part in swimming, handball, yoga and the Athletic Meet.",
    ],
    image: "/assets/sports_new.jpg",
    imageAlt: "Students at sports practice",
    blocks: [
      {
        heading: "Physical wellbeing in action",
        lead: "Fine motor skills, gross motor skills and water confidence, built through play.",
        cardCols: "sm:grid-cols-2 lg:grid-cols-4",
        cards: [
          {
            name: "Ball control",
            desc: "Fine motor skill practice, guiding and controlling the ball with the feet.",
          },
          {
            name: "Swimming",
            desc: "Water safety and swimming technique in the school pool.",
          },
          {
            name: "Handball",
            desc: "Throwing, catching and teamwork through handball on the field.",
          },
          {
            name: "Yoga",
            desc: "Breathing, balance and focus through guided yoga sessions.",
          },
        ],
      },
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function WellbeingPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/emoinner1.jpg)" }}
          role="img"
          aria-label="Whole-child wellbeing at Khaitan World School"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.7) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Wellbeing
          </motion.h1>
        </div>
      </section>

      {/* ══════ INTRO ══════ */}
      <section className="pt-20 bg-light-gray">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
          >
            Wellbeing across mind, heart and{" "}
            <span className="text-maroon">body.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-warm-gray text-base md:text-lg leading-relaxed"
          >
            At KWS, wellbeing runs through everything we do. Our approach
            nurtures academic, creative and physical growth so every child
            develops as a whole person.
          </motion.p>
        </div>
      </section>

      {/* ══════ PILLARS ══════ */}
      {pillars.map((pillar, idx) => (
        <section key={pillar.title} className="py-20 bg-light-gray">
          <div className="max-w-7xl mx-auto px-6">
            <div
              className={`flex flex-col ${
                idx % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-14 mb-14`}
            >
              <motion.div {...fadeUp} className="flex-1">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
                  {pillar.title.split(" ")[0]}{" "}
                  <span className="text-maroon">
                    {pillar.title.split(" ").slice(1).join(" ")}
                  </span>
                </h2>
                <div className="w-12 h-[3px] bg-gradient-to-r from-maroon to-gold mb-6" />
                {pillar.intros.map((intro) => (
                  <p
                    key={intro}
                    className="text-warm-gray text-lg leading-relaxed mb-4 last:mb-0"
                  >
                    {intro}
                  </p>
                ))}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 !== 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" as const }}
                className="flex-1 w-full"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden img-hover-pop shadow-lg">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </div>

            {pillar.blocks.map((block) => (
              <div key={block.heading} className="mb-14 last:mb-0">
                <motion.div {...fadeUp} className="mb-8 max-w-3xl">
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-charcoal tracking-tight">
                    {block.heading}
                  </h3>
                  {block.lead && (
                    <p className="text-warm-gray text-lg leading-relaxed mt-3">
                      {block.lead}
                    </p>
                  )}
                </motion.div>

                {block.cards && (
                  <div className={`grid gap-6 ${block.cardCols ?? "sm:grid-cols-2"}`}>
                    {block.cards.map((card) => (
                      <motion.div
                        key={card.name}
                        {...fadeUp}
                        className="bg-white rounded-2xl shadow-lg p-7"
                      >
                        <h4 className="font-heading text-lg font-bold text-charcoal mb-2">
                          {card.name}
                        </h4>
                        <p className="text-warm-gray text-[15px] leading-relaxed">
                          {card.desc}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {block.images && (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {block.images.map((img) => (
                      <motion.div
                        key={img.src}
                        {...fadeUp}
                        className="relative aspect-[4/3] rounded-2xl overflow-hidden img-hover-pop shadow-lg"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-cover"
                        />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      <AdmissionCTA />
    </>
  );
}
