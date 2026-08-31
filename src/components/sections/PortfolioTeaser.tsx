import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { PORTFOLIO_PROJECTS } from "../../data/content";

export default function PortfolioTeaser() {
  const projects = PORTFOLIO_PROJECTS.slice(0, 5);
  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Eyebrow>Portfolio</Eyebrow>
            <h2 className="mt-8 max-w-xl font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
              A record of celebrations delivered.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)] underline-grow">
              View Full Portfolio <span aria-hidden>&rarr;</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-6 sm:grid-rows-2">
          {projects.map((p, i) => {
            const spanClasses = [
              "sm:col-span-4 sm:row-span-2 h-[340px] sm:h-full",
              "sm:col-span-2 h-[280px]",
              "sm:col-span-2 h-[280px]",
              "sm:col-span-3 h-[300px]",
              "sm:col-span-3 h-[300px]",
            ];
            return (
              <Reveal key={p.slug} delay={i * 0.06} className={spanClasses[i]}>
                <Link to={`/portfolio/${p.slug}`} className="group relative block h-full w-full overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <p className="text-[10px] uppercase tracking-widest text-[var(--color-gold)]">{p.category}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <h3 className="font-serif text-xl text-[#f4efe6]">{p.title}</h3>
                      <ArrowUpRight size={18} strokeWidth={1.2} className="text-[#f4efe6] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                    <p className="text-xs text-[#afa99f]">{p.location}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
