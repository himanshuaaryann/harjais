import { Link, useParams, Navigate } from "react-router-dom";
import { Check } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import Testimonials from "../components/sections/Testimonials";
import ContactCta from "../components/sections/ContactCta";
import { SERVICES, PROCESS_STEPS } from "../data/content";

export default function Service() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/weddings" replace />;

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Wedding Services" title={service.title} subtitle={service.tagline} image={service.image} />

      <section className="bg-[#0b0b0b] py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Introduction</Eyebrow>
              <p className="mt-8 font-serif text-2xl leading-relaxed text-[#f4efe6] sm:text-3xl">
                {service.description}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <Eyebrow>What We Do</Eyebrow>
              <ul className="mt-8 space-y-4">
                {service.whatWeDo.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#e9e4d9]/90">
                    <Check size={16} strokeWidth={1.5} className="mt-1 flex-shrink-0 text-[var(--color-gold)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-line)] bg-[#0b0b0b] py-24 sm:py-32">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-xl">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="mt-8 font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
              How this comes to life.
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.slice(0, 4).map((step, i) => (
              <Reveal key={step.number} delay={i * 0.06} className="border-t border-[var(--color-line)] pt-5">
                <span className="font-serif text-2xl text-[var(--color-gold)]">{step.number}</span>
                <h3 className="mt-2 font-serif text-lg text-[#f4efe6]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#afa99f]">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="bg-[#0b0b0b] py-24 sm:py-32">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <Eyebrow>Related Services</Eyebrow>
            <h2 className="mt-8 font-serif text-3xl text-[#f4efe6] sm:text-4xl">Explore more disciplines.</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {others.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="group border-t border-[var(--color-line)] pt-6">
                <h3 className="font-serif text-lg text-[#f4efe6] group-hover:text-[var(--color-gold)] transition-colors">{s.title}</h3>
                <p className="mt-2 text-sm text-[#afa99f]">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
