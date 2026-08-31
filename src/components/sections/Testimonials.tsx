import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { TESTIMONIALS } from "../../data/content";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="border-y border-[var(--color-line)] bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-12">
        <Reveal>
          <Eyebrow>
            <span className="mx-auto block w-fit">Testimonials</span>
          </Eyebrow>
        </Reveal>

        <div className="relative mt-12 min-h-[240px]">
          <Quote className="mx-auto mb-6 text-[var(--color-gold)]" size={28} strokeWidth={1} />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-serif text-2xl leading-snug text-[#f4efe6] sm:text-3xl">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-8 text-[11px] uppercase tracking-widest text-[#afa99f]">
                {t.name} &middot; {t.event} &middot; {t.location} &middot; {t.year}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-[#f4efe6] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          >
            <ChevronLeft size={18} strokeWidth={1.2} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 w-6 transition-colors ${i === index ? "bg-[var(--color-gold)]" : "bg-[var(--color-line)]"}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-[#f4efe6] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          >
            <ChevronRight size={18} strokeWidth={1.2} />
          </button>
        </div>
        <p className="mt-10 text-xs italic text-[#afa99f]/70">
          Placeholder testimonial content — replace with verified client quotes via CMS.
        </p>
      </div>
    </section>
  );
}
