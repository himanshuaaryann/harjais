import { useState } from "react";
import { Plus } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import ContactCta from "../components/sections/ContactCta";
import { FAQS } from "../data/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Common questions, answered plainly."
        image="/images/contact-hero.jpg"
        small
      />

      <section className="bg-[#0b0b0b] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
            {FAQS.map((item, i) => (
              <Reveal key={item.question} delay={(i % 6) * 0.04}>
                <div className="py-6">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex w-full items-center justify-between gap-6 text-left"
                  >
                    <span className="font-serif text-lg text-[#f4efe6] sm:text-xl">{item.question}</span>
                    <Plus
                      size={18}
                      strokeWidth={1.2}
                      className={`flex-shrink-0 text-[var(--color-gold)] transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
                    />
                  </button>
                  <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: open === i ? "260px" : "0px" }}>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#afa99f]">{item.answer}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
