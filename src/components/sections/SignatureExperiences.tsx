import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { SIGNATURE_EXPERIENCES } from "../../data/content";

export default function SignatureExperiences() {
  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <Eyebrow>What We Create</Eyebrow>
          <h2 className="mt-8 max-w-2xl font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
            Four disciplines. One standard of execution.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden bg-[var(--color-line)] sm:grid-cols-2">
          {SIGNATURE_EXPERIENCES.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.1}>
              <Link to={item.link} className="group relative block h-[420px] overflow-hidden bg-[#0b0b0b] sm:h-[480px]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-[1400ms] ease-out group-hover:scale-110 group-hover:opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
                <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl text-[#f4efe6] sm:text-3xl">{item.title}</h3>
                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.2}
                      className="text-[var(--color-gold)] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#e9e4d9]/80">{item.description}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
