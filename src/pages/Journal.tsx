import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import ContactCta from "../components/sections/ContactCta";
import { JOURNAL_POSTS, JOURNAL_CATEGORIES } from "../data/content";

export default function Journal() {
  const [filter, setFilter] = useState("All");
  const posts = filter === "All" ? JOURNAL_POSTS : JOURNAL_POSTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Stories from the field."
        subtitle="Editorial notes on weddings, hospitality, event design and the destinations we love."
        image="/images/journal-cover-1.jpg"
        small
      />

      <section className="bg-[#0b0b0b] py-16 sm:py-20">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-3">
            {JOURNAL_CATEGORIES.map((cat) => (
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

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 6) * 0.05}>
                <Link to={`/journal/${post.slug}`} className="group block">
                  <div className="h-64 overflow-hidden">
                    <img src={post.image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                  </div>
                  <p className="mt-5 text-[10px] uppercase tracking-widest text-[var(--color-gold)]">{post.category}</p>
                  <h3 className="mt-2 font-serif text-xl leading-snug text-[#f4efe6] transition-colors group-hover:text-[var(--color-gold)]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#afa99f]">{post.excerpt}</p>
                  <p className="mt-3 text-[11px] uppercase tracking-wider text-[#afa99f]/70">
                    {post.date} &middot; {post.readingTime}
                  </p>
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
