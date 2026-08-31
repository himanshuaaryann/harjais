import { motion } from "framer-motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  small?: boolean;
}

export default function PageHero({ eyebrow, title, subtitle, image, small }: PageHeroProps) {
  return (
    <section className={`relative flex ${small ? "h-[55vh]" : "h-[75vh]"} w-full items-end overflow-hidden bg-[#0b0b0b]`}>
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/60" />
      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)]"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-3xl font-serif text-4xl leading-[1.05] text-[#f4efe6] sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#e9e4d9]/85"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
