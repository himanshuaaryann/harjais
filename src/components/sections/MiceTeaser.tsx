import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { MICE_TIMELINE } from "../../data/content";

export default function MiceTeaser() {
  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>MICE &amp; Large-Scale Events</Eyebrow>
              <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
                Built for scale. Defined by detail.
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#afa99f]">
                Beyond weddings, Harjais has delivered conferences, institutional gatherings and national-scale
                events across decades — logistics, hospitality and production, managed at any scale.
              </p>
              <Link
                to="/mice"
                className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)] underline-grow"
              >
                View Our Track Record <span aria-hidden>&rarr;</span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
              {MICE_TIMELINE.map((item, i) => (
                <Reveal key={item.title + item.year} delay={i * 0.05}>
                  <div className="flex items-start gap-6 py-5 sm:items-center">
                    <span className="w-16 flex-shrink-0 font-serif text-xl text-[var(--color-gold)] sm:text-2xl">
                      {item.year}
                    </span>
                    <div>
                      <h4 className="text-[15px] text-[#f4efe6]">{item.title}</h4>
                      <p className="mt-1 text-sm text-[#afa99f]">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
