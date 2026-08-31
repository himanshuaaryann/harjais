import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import BoutiqueProperty from "../components/sections/BoutiqueProperty";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import ContactCta from "../components/sections/ContactCta";

const CAPABILITIES = [
  {
    title: "Guest Accommodation",
    description: "Room allocation, travel coordination and stay management across multi-day celebrations.",
  },
  {
    title: "Destination Support",
    description: "On-ground teams managing arrivals, transfers, itineraries and guest care at every destination.",
  },
  {
    title: "Boutique Property Management",
    description: "Direct operation of our own 31-key property, translating hotel-grade standards into event hospitality.",
  },
  {
    title: "VIP & International Guest Handling",
    description: "Dedicated protocols for high-profile guests, government delegations and international travellers.",
  },
];

export default function Hospitality() {
  return (
    <>
      <PageHero
        eyebrow="Hospitality"
        title="Hospitality as a discipline."
        subtitle="Guest accommodation, hospitality management and destination support delivered with institutional discipline."
        image="/images/boutique-property.jpg"
      />

      <section className="bg-[#0b0b0b] py-24 sm:py-32">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <Eyebrow>What We Manage</Eyebrow>
            <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
              Every guest, considered.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} className="border-t border-[var(--color-line)] pt-6">
                <h3 className="font-serif text-xl text-[#f4efe6]">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#afa99f]">{c.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BoutiqueProperty />

      <section className="bg-[#0b0b0b] pb-24 text-center sm:pb-32">
        <Reveal>
          <Link
            to="/services/venues-accommodation"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)] underline-grow"
          >
            Explore Venues &amp; Accommodation Services <span aria-hidden>&rarr;</span>
          </Link>
        </Reveal>
      </section>

      <ContactCta />
    </>
  );
}
