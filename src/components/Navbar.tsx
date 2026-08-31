import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-[#0b0b0b]/90 backdrop-blur-md border-b border-[var(--color-line)]" : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1680px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <Link to="/" className="font-serif text-xl tracking-[0.28em] text-[#f4efe6] sm:text-2xl">
          {BRAND.name}
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[11px] uppercase tracking-widest-xl transition-colors underline-grow ${
                  isActive ? "text-[var(--color-gold)]" : "text-[#e9e4d9]/85 hover:text-[#f4efe6]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="hidden rounded-full border border-[var(--color-line)] px-6 py-2.5 text-[11px] uppercase tracking-widest-xl text-[#f4efe6] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] sm:inline-block"
          >
            Enquire
          </Link>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center text-[#f4efe6] lg:hidden"
          >
            {open ? <X size={22} strokeWidth={1.4} /> : <Menu size={22} strokeWidth={1.4} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-[#0b0b0b] lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-6">
              <nav className="mt-10 flex flex-col gap-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `block border-b border-[var(--color-line)] py-4 font-serif text-3xl ${
                          isActive ? "text-[var(--color-gold)]" : "text-[#f4efe6]"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="flex flex-col gap-3 text-sm text-[#afa99f]">
                <a href={BRAND.phoneHref} className="underline-grow w-fit">{BRAND.phone}</a>
                <a href={BRAND.emailHref} className="underline-grow w-fit">{BRAND.email}</a>
                <Link
                  to="/contact"
                  className="mt-4 w-full rounded-full border border-[var(--color-gold)] py-3 text-center text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)]"
                >
                  Enquire
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
