import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import MagneticButton from "../ui/MagneticButton";
import { BRAND } from "../../data/content";

export default function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] py-28 sm:py-36">
      <div className="mx-auto max-w-[1680px] px-5 text-center sm:px-8 lg:px-12">
        <Reveal>
          <p className="text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)]">Begin The Conversation</p>
          <h2 className="mx-auto mt-8 max-w-3xl font-serif text-4xl leading-[1.1] text-[#f4efe6] sm:text-5xl lg:text-6xl">
            Let&rsquo;s create something extraordinary.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <MagneticButton as={Link} to="/contact" className="rounded-full bg-[#f4efe6] px-9 py-4 text-[11px] uppercase tracking-widest-xl text-[#0b0b0b] transition-colors hover:bg-[var(--color-gold)]">
              Begin The Conversation
            </MagneticButton>
            <a href={BRAND.phoneHref} className="text-sm text-[#afa99f] underline-grow">
              {BRAND.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
