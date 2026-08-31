import Reveal from "../ui/Reveal";
import { RECOGNITION } from "../../data/content";

export default function Recognition() {
  return (
    <section className="border-y border-[var(--color-line)] bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <Reveal className="text-center">
          <div className="mx-auto flex w-fit items-center gap-3">
            <span className="h-px w-8 bg-[var(--color-gold)]" />
            <span className="text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)]">Recognition</span>
            <span className="h-px w-8 bg-[var(--color-gold)]" />
          </div>
          <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
            Recognised for what we do.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
            {RECOGNITION.press.map((p) => (
              <span key={p} className="font-serif text-xl text-[#afa99f] sm:text-2xl">
                {p}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mx-auto mt-20 grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-3">
          {RECOGNITION.awards.map((award, i) => (
            <Reveal key={award.title} delay={i * 0.1}>
              <div className="border-t border-[var(--color-line)] pt-6 text-center">
                <h3 className="font-serif text-lg leading-snug text-[#f4efe6]">{award.title}</h3>
                <p className="mt-3 text-[11px] uppercase tracking-wider text-[#afa99f]">{award.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
