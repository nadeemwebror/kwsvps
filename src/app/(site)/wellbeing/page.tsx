"use client";

import { motion } from "framer-motion";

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
          style={{ backgroundImage: "url(/assets/emotionalup1.jpg)" }}
          role="img"
          aria-label="Special Education Program at Khaitan World School"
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
            Special Education Program
          </motion.h1>
        </div>
      </section>

      {/* ══════ SPECIAL EDUCATION PROGRAM ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div {...fadeUp} className="space-y-6 text-warm-gray text-lg leading-relaxed">
            <p className="font-bold text-charcoal">
              Karuna School – The Khaitan Legacy of Inclusive Education: A safe,
              inclusive, and joyful learning space where every child feels
              respected, inspired, and loved for who they are.
            </p>
            <p>
              As a proud part of the Khaitan legacy, Karuna is a specialized
              learning space that celebrates diversity and champions potential.
              From occupational and behavioural therapy to creative arts,
              sports, and cultural experiences, every program is designed to
              build confidence, communication, and essential life skills.
            </p>
            <p>
              Designed for children with Autism, ADHD, Dyslexia, and other
              learning differences, it offers a nurturing ecosystem that blends
              compassion, expertise, and innovation.
            </p>
            <p>
              With a student–teacher ratio of 1:7, a team of passionate and
              highly skilled special educators, therapists, and counsellors
              combine academics with therapies, life skills, and emotional
              development.
            </p>
            <p>
              At Karuna, we believe every child is exceptional; not in spite of
              their differences, but because of them.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════ SEN AND GUIDANCE CELL ══════ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-8"
          >
            SEN and Guidance Cell
          </motion.h2>
          <motion.div {...fadeUp} className="space-y-6 text-warm-gray text-lg leading-relaxed">
            <p>
              Education is all about inclusion and personal growth of a child.
              As the top school in Ghaziabad, we have taken this as a noble
              mission and cater to children with special needs. We have formed
              Karuna – a special school for children wherein we collaborate with
              professionals in their respective fields to achieve this noble
              mission.
            </p>
            <p>
              Karuna – A Special School for Children has been formed to deliver
              appropriate, inclusive services and to develop a plan of action to
              strengthen the capacity of the children with special needs. The
              purpose is ‘to promote and support children with special needs’.
              The Special Education Department is an integral part of the school
              and works in consultation and collaboration with administrators,
              coordinators, counselors and mainstream teachers.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
