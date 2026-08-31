import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { PROCESS_STEPS } from "../../data/content";

export default function ProcessTimeline() {
  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl">
          <Eyebrow>How We Work</Eyebrow>
          <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
            From vision to execution.
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-[#afa99f]">
            A disciplined process behind extraordinary celebrations.
          </p>
        </Reveal>

        <div className="mt-16 divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.05}>
              <div className="group grid grid-cols-1 gap-4 py-8 transition-colors sm:grid-cols-12 sm:items-center sm:gap-6 sm:py-10">
                <span className="font-serif text-3xl text-[var(--color-gold)] sm:col-span-2 sm:text-4xl">
                  {step.number}
                </span>
                <h3 className="font-serif text-2xl text-[#f4efe6] sm:col-span-3">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#afa99f] sm:col-span-7">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
