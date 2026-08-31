import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import Stats from "../components/sections/Stats";
import Recognition from "../components/sections/Recognition";
import BoutiqueProperty from "../components/sections/BoutiqueProperty";
import ContactCta from "../components/sections/ContactCta";
import { BRAND } from "../data/content";

const MILESTONES = [
  { year: "1988", text: "Harjais is founded, beginning work in hospitality, tourism and event management." },
  { year: "1996", text: "First major national assignment — the Kisan Summit." },
  { year: "1999", text: "Our 31-key boutique property opens in Rohtak, Delhi NCR." },
  { year: "2004–2019", text: "A decade and a half of national institutional events, from the Indian Science Congress to the Kumbh Mela." },
  { year: "2017–2019", text: "International recognition, including awards from the Indian Hospitality Congress and Luxury Travel Guide, London." },
  { year: "Today", text: "31+ years, 1,100+ events delivered and an ISO 9001:2015 certified operation across India." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Harjais"
        title="An institution built on three decades of trust."
        subtitle="We are not a wedding planner that grew large. We are a hospitality group that has always understood celebration as a discipline."
        image="/images/about-hero.jpg"
      />

      <section className="bg-[#0b0b0b] py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Our Story</Eyebrow>
              <h2 className="mt-8 font-serif text-3xl leading-tight text-[#f4efe6] sm:text-4xl">
                Since {BRAND.since}, we have built celebrations the way institutions build reputations — carefully,
                consistently and with an obsessive attention to detail.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.15}>
              <div className="space-y-5 text-[15px] leading-relaxed text-[#afa99f]">
                <p>
                  Harjais began as a hospitality and tourism enterprise, long before "wedding planning" existed as
                  an industry in India. That heritage still shapes the way we work — as hospitality specialists
                  first, and event producers second.
                </p>
                <p>
                  Today, our teams manage weddings, destination experiences, MICE and institutional events at a
                  scale few Indian companies can match — without ever losing the personal attention a family
                  celebration deserves.
                </p>
                <p>
                  We operate our own 31-key boutique property in Rohtak, Delhi NCR, giving us direct, first-hand
                  command over the hospitality standards we bring to every engagement.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      <section className="bg-[#0b0b0b] py-24 sm:py-32">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-xl">
            <Eyebrow>Milestones</Eyebrow>
            <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
              Three decades, in brief.
            </h2>
          </Reveal>

          <div className="mt-16 divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
            {MILESTONES.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.05}>
                <div className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-center sm:gap-6">
                  <span className="font-serif text-2xl text-[var(--color-gold)] sm:col-span-2">{m.year}</span>
                  <p className="text-sm leading-relaxed text-[#afa99f] sm:col-span-10">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Recognition />
      <BoutiqueProperty />
      <ContactCta />
    </>
  );
}
