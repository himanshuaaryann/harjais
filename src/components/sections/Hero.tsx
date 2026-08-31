import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { VIDEO_IDS } from "../../data/content";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="relative flex h-[100svh] w-full items-end overflow-hidden bg-[#0b0b0b] sm:items-center">
      {/* Poster fallback */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{
          backgroundImage: "url(/images/hero-poster.jpg)",
          opacity: loaded ? 0 : 1,
        }}
      />

      {/* Cinematic video background */}
      <div className="absolute inset-0 overflow-hidden">
        <iframe
          title="Harjais cinematic film"
          src={`https://www.youtube.com/embed/${VIDEO_IDS.hero}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_IDS.hero}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1`}
          allow="autoplay; encrypted-media"
          onLoad={() => setLoaded(true)}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[max(100vh,56.25vw)] w-[max(177.78vh,100vw)] -translate-x-1/2 -translate-y-1/2 scale-[1.02]"
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/85" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-5 pb-24 sm:px-8 sm:pb-28 lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] uppercase tracking-widest-xl text-[#e9e4d9]/80"
        >
          Luxury Weddings &bull; Hospitality &bull; MICE &bull; Destination Events
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-4xl font-serif text-[13vw] leading-[0.98] text-[#f4efe6] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Bespoke Celebrations.
          <br />
          Timeless Experiences.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <Link
            to="/contact"
            className="rounded-full bg-[#f4efe6] px-8 py-3.5 text-[11px] uppercase tracking-widest-xl text-[#0b0b0b] transition-colors hover:bg-[var(--color-gold)]"
          >
            Plan Your Experience
          </Link>
          <Link
            to="/about"
            className="rounded-full border border-[#f4efe6]/40 px-8 py-3.5 text-[11px] uppercase tracking-widest-xl text-[#f4efe6] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          >
            Explore Harjais
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#f4efe6]/70 sm:flex"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ChevronDown size={18} strokeWidth={1.2} />
        </motion.div>
      </motion.div>
    </section>
  );
}
