import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { SERVICES } from "../../data/content";

export default function ServicesGrid() {
  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl">
          <Eyebrow>Wedding Services</Eyebrow>
          <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
            Every discipline, under one roof.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden bg-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.04}>
              <Link
                to={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between bg-[#0b0b0b] p-8 transition-colors hover:bg-[#111110]"
              >
                <div>
                  <h3 className="font-serif text-xl leading-snug text-[#f4efe6]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#afa99f]">{service.short}</p>
                </div>
                <div className="mt-8 flex items-center gap-2 text-[11px] uppercase tracking-widest text-[var(--color-gold)]">
                  Explore
                  <ArrowUpRight size={14} strokeWidth={1.4} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
