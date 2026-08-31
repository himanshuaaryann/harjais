import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import ContactCta from "../components/sections/ContactCta";
import { JOURNAL_POSTS } from "../data/content";

export default function JournalPost() {
  const { slug } = useParams();
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/journal" replace />;

  const related = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} subtitle={`${post.date} · ${post.readingTime}`} image={post.image} />

      <section className="bg-[#0b0b0b] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-12">
          <Link to="/journal" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#afa99f] underline-grow">
            <ArrowLeft size={14} /> Back to Journal
          </Link>

          <div className="mt-10 space-y-6">
            {post.content.map((para, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="text-[16px] leading-relaxed text-[#e9e4d9]/90">{para}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-14 border-t border-[var(--color-line)] pt-8 text-center">
              <p className="font-serif text-xl text-[#f4efe6]">Planning something similar?</p>
              <Link
                to="/contact"
                className="mt-5 inline-block rounded-full border border-[var(--color-gold)] px-8 py-3 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)]"
              >
                Enquire With Harjais
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0b0b0b] pb-24 sm:pb-32">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <h3 className="font-serif text-2xl text-[#f4efe6]">Related Stories</h3>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} to={`/journal/${p.slug}`} className="group block">
                <div className="h-52 overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <h4 className="mt-4 font-serif text-lg text-[#f4efe6] group-hover:text-[var(--color-gold)]">{p.title}</h4>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
