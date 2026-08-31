import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { BRAND } from "../../data/content";

export default function Intro() {
  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow>Since {BRAND.since}</Eyebrow>
            <h2 className="mt-8 max-w-xl font-serif text-4xl leading-[1.1] text-[#f4efe6] sm:text-5xl">
              Three decades of turning occasions into extraordinary experiences.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 max-w-lg space-y-5 text-[15px] leading-relaxed text-[#afa99f]">
              <p>
                Harjais, since 1988, has been a pioneer in hospitality &amp; tourism, leisure &amp; recreation,
                weddings, MICE and event management.
              </p>
              <p>
                We conceptualize, design, plan and execute bespoke weddings and large-scale events across India and
                beyond, bringing together creative vision, hospitality expertise and disciplined execution.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)] underline-grow"
            >
              Discover Our Story <span aria-hidden>&rarr;</span>
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1} className="mask-reveal">
            <img
              src="/images/intro-story.jpg"
              alt="Harjais hospitality team preparing a grand banquet hall"
              className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[600px]"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
