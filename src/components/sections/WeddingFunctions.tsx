import { useState } from "react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { WEDDING_FUNCTIONS } from "../../data/content";

export default function WeddingFunctions() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl">
          <Eyebrow>Every Function, Considered</Eyebrow>
          <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
            From announcement to reception.
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-3">
          {WEDDING_FUNCTIONS.map((group, i) => (
            <button
              key={group.group}
              onClick={() => setActive(i)}
              className={`rounded-full border px-5 py-2 text-[11px] uppercase tracking-widest transition-colors ${
                active === i
                  ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                  : "border-[var(--color-line)] text-[#afa99f] hover:border-[#f4efe6]/40 hover:text-[#f4efe6]"
              }`}
            >
              {group.group}
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {WEDDING_FUNCTIONS[active].items.map((item, i) => (
            <Reveal key={item} delay={i * 0.03}>
              <span className="inline-block rounded-full border border-[var(--color-line)] px-5 py-2.5 text-sm text-[#e9e4d9]/90">
                {item}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
