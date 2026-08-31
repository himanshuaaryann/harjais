import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { FAQS } from "../../data/content";

export default function FaqTeaser() {
  const [open, setOpen] = useState<number | null>(0);
  const items = FAQS.slice(0, 5);

  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <Reveal className="text-center">
          <Eyebrow><span className="mx-auto block w-fit">Questions</span></Eyebrow>
          <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">Common questions.</h2>
        </Reveal>

        <div className="mt-14 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
          {items.map((item, i) => (
            <div key={item.question} className="py-6">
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
              <div
                className="overflow-hidden transition-all duration-500"
                style={{ maxHeight: open === i ? "220px" : "0px" }}
              >
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#afa99f]">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link to="/faq" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)] underline-grow">
            View All Questions <span aria-hidden>&rarr;</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
