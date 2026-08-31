import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import ContactCta from "../components/sections/ContactCta";
import { PORTFOLIO_PROJECTS } from "../data/content";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) return <Navigate to="/portfolio" replace />;

  const related = PORTFOLIO_PROJECTS.filter((p) => p.category === project.category && p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={project.category} title={project.title} subtitle={`${project.location} · ${project.year}`} image={project.image} />

      <section className="bg-[#0b0b0b] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#afa99f] underline-grow">
            <ArrowLeft size={14} /> Back to Portfolio
          </Link>

          <Reveal>
            <p className="mt-10 font-serif text-2xl leading-relaxed text-[#f4efe6] sm:text-3xl">
              {project.description}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[var(--color-line)] py-6 sm:grid-cols-4">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#afa99f]">Category</p>
                <p className="mt-1 text-sm text-[#f4efe6]">{project.category}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#afa99f]">Location</p>
                <p className="mt-1 text-sm text-[#f4efe6]">{project.location}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#afa99f]">Year</p>
                <p className="mt-1 text-sm text-[#f4efe6]">{project.year}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#afa99f]">Scope</p>
                <p className="mt-1 text-sm text-[#f4efe6]">Full Management</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#0b0b0b] pb-24 sm:pb-32">
          <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
            <h3 className="font-serif text-2xl text-[#f4efe6]">Related Work</h3>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((p) => (
                <Link key={p.slug} to={`/portfolio/${p.slug}`} className="group block">
                  <div className="h-56 overflow-hidden">
                    <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <h4 className="mt-4 font-serif text-lg text-[#f4efe6] group-hover:text-[var(--color-gold)]">{p.title}</h4>
                  <p className="text-xs text-[#afa99f]">{p.location}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCta />
    </>
  );
}
