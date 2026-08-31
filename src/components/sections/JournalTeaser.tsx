import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { JOURNAL_POSTS } from "../../data/content";

export default function JournalTeaser() {
  const posts = JOURNAL_POSTS.slice(0, 3);
  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Eyebrow>Journal</Eyebrow>
            <h2 className="mt-8 max-w-xl font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
              Stories from the field.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/journal" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)] underline-grow">
              Visit The Journal <span aria-hidden>&rarr;</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link to={`/journal/${post.slug}`} className="group block">
                <div className="h-64 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                </div>
                <p className="mt-5 text-[10px] uppercase tracking-widest text-[var(--color-gold)]">{post.category}</p>
                <h3 className="mt-2 font-serif text-xl leading-snug text-[#f4efe6] group-hover:text-[var(--color-gold)] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-[11px] uppercase tracking-wider text-[#afa99f]">
                  {post.date} &middot; {post.readingTime}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
