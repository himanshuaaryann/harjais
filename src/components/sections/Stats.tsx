import Counter from "../ui/Counter";
import Reveal from "../ui/Reveal";
import { STATS } from "../../data/content";

export default function Stats() {
  return (
    <section className="border-y border-[var(--color-line)] bg-[#0b0b0b] py-16 sm:py-20">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="border-l border-[var(--color-line)] pl-5 first:border-l-0 sm:first:border-l">
              {stat.isText ? (
                <div className="font-serif text-2xl text-[#f4efe6] sm:text-3xl">ISO 9001:2015</div>
              ) : (
                <div className="font-serif text-4xl text-[#f4efe6] sm:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
              )}
              <p className="mt-2 text-[11px] uppercase tracking-widest text-[#afa99f]">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
