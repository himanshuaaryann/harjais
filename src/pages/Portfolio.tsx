import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import ContactCta from "../components/sections/ContactCta";
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES } from "../data/content";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const projects = filter === "All" ? PORTFOLIO_PROJECTS : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="A record of celebrations delivered."
        subtitle="Selected work across weddings, destination experiences, hospitality and large-scale events."
        image="/images/portfolio-royal.jpg"
        small
      />

      <section className="bg-[#0b0b0b] py-16 sm:py-20">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-3">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-5 py-2 text-[11px] uppercase tracking-widest transition-colors ${
                  filter === cat
                    ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                    : "border-[var(--color-line)] text-[#afa99f] hover:border-[#f4efe6]/40 hover:text-[#f4efe6]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 6) * 0.05}>
                <Link to={`/portfolio/${p.slug}`} className="group relative block h-[380px] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <p className="text-[10px] uppercase tracking-widest text-[var(--color-gold)]">{p.category}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <h3 className="font-serif text-xl text-[#f4efe6]">{p.title}</h3>
                      <ArrowUpRight size={18} strokeWidth={1.2} className="text-[#f4efe6] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                    <p className="text-xs text-[#afa99f]">{p.location} &middot; {p.year}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
