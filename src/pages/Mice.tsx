import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import ContactCta from "../components/sections/ContactCta";
import { MICE_TIMELINE } from "../data/content";

const CAPABILITIES = [
  { title: "Conferences & Summits", description: "Multi-day institutional conferences with full delegate management." },
  { title: "Corporate Events", description: "Product launches, offsites, annual meets and brand experiences." },
  { title: "Government & Institutional", description: "Large-scale public events requiring rigorous coordination and protocol." },
  { title: "Exhibitions & Productions", description: "Stage, set and production design for large audiences." },
];

export default function Mice() {
  return (
    <>
      <PageHero
        eyebrow="MICE & Events"
        title="Built for scale. Defined by detail."
        subtitle="Conferences, corporate events, institutional gatherings and large-scale productions, executed at national scale."
        image="/images/mice-hero.jpg"
      />

      <section className="bg-[#0b0b0b] py-24 sm:py-32">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <Eyebrow>Capabilities</Eyebrow>
            <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
              Not simply a wedding company.
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#afa99f]">
              Alongside our wedding and hospitality work, Harjais has delivered institutional and government-scale
              events for over two decades — bringing the same discipline to audiences of thousands.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} className="border-t border-[var(--color-line)] pt-6">
                <h3 className="font-serif text-lg text-[#f4efe6]">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#afa99f]">{c.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-line)] bg-[#0b0b0b] py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <Reveal className="text-center">
            <Eyebrow><span className="mx-auto block w-fit">Heritage Archive</span></Eyebrow>
            <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
              A national-scale track record.
            </h2>
          </Reveal>

          <div className="mt-16 space-y-0 divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
            {MICE_TIMELINE.map((item, i) => (
              <Reveal key={item.title + item.year} delay={i * 0.05}>
                <div className="flex flex-col gap-2 py-7 sm:flex-row sm:items-center sm:gap-8">
                  <span className="font-serif text-2xl text-[var(--color-gold)] sm:w-28 sm:flex-shrink-0">{item.year}</span>
                  <div>
                    <h4 className="font-serif text-lg text-[#f4efe6]">{item.title}</h4>
                    <p className="mt-1 text-sm text-[#afa99f]">{item.description}</p>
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
