import { useRef } from "react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { WEDDING_TYPES } from "../../data/content";

export default function WeddingTypesGallery({ id }: { id?: string }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <section id={id} className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <Eyebrow>Destinations &amp; Settings</Eyebrow>
          <h2 className="mt-8 max-w-2xl font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
            Every celebration finds its landscape.
          </h2>
        </Reveal>
      </div>

      <div ref={scrollerRef} className="mt-14 flex gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {WEDDING_TYPES.map((type, i) => (
          <Reveal key={type.name} delay={i * 0.05} className="group relative h-[440px] w-[300px] flex-shrink-0 overflow-hidden sm:h-[520px] sm:w-[360px]">
            <img
              src={type.image}
              alt={type.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-7">
              <h3 className="font-serif text-2xl text-[#f4efe6]">{type.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#e9e4d9]/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {type.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
