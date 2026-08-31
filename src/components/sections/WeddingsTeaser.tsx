import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";

export default function WeddingsTeaser() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] py-24 sm:py-32">
      <div className="absolute inset-0">
        <img
          src="/images/weddings-feature.jpg"
          alt="Bride and groom walking through an illuminated mandap corridor"
          className="h-full w-full object-cover opacity-45"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
      </div>
      <div className="relative mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow light>Weddings</Eyebrow>
            <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl lg:text-6xl">
              Weddings, designed around you.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-[#e9e4d9]/85">
              From the first invitation to the final farewell, every element is designed around the people,
              traditions, tastes and aspirations that make your celebration uniquely yours.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <Link
              to="/weddings"
              className="mt-10 inline-block rounded-full border border-[#f4efe6]/40 px-8 py-3.5 text-[11px] uppercase tracking-widest-xl text-[#f4efe6] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              Explore Weddings
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
