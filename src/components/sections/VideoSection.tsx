import { useState } from "react";
import { Play } from "lucide-react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import { VIDEO_IDS } from "../../data/content";

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <Reveal className="text-center">
          <Eyebrow>See The Experience</Eyebrow>
          <h2 className="mx-auto mt-8 max-w-2xl font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
            Film speaks where words fall short.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto mt-14 aspect-video max-w-5xl overflow-hidden bg-black">
            {playing ? (
              <iframe
                title="Harjais film"
                src={`https://www.youtube.com/embed/${VIDEO_IDS.film}?autoplay=1&rel=0&modestbranding=1`}
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <button
                onClick={() => setPlaying(true)}
                className="group relative h-full w-full"
                aria-label="Watch film"
              >
                <img
                  src="/images/hero-poster.jpg"
                  alt="Harjais brand film preview"
                  className="h-full w-full object-cover opacity-70 transition-opacity duration-500 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#f4efe6]/50 text-[#f4efe6] transition-transform duration-500 group-hover:scale-110 group-hover:border-[var(--color-gold)] group-hover:text-[var(--color-gold)]">
                    <Play size={22} strokeWidth={1} fill="currentColor" />
                  </span>
                  <span className="text-[11px] uppercase tracking-widest-xl text-[#f4efe6]">Watch Film</span>
                </div>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
