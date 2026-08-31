import { Link } from "react-router-dom";
import { BRAND, NAV_LINKS } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-line)] bg-[#0b0b0b] pt-20">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 border-b border-[var(--color-line)] pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="font-serif text-3xl tracking-[0.24em] text-[#f4efe6]">
              {BRAND.name}
            </Link>
            <p className="mt-6 max-w-xs font-serif text-2xl leading-snug text-[#f4efe6]/90">
              Bespoke celebrations. Timeless experiences.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-widest-xl text-[#afa99f]">Since {BRAND.since}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-4 lg:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-widest-xl text-[#afa99f]">Navigate</p>
              <ul className="mt-5 space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="underline-grow text-sm text-[#e9e4d9]/90">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest-xl text-[#afa99f]">Company</p>
              <ul className="mt-5 space-y-3">
                <li><Link to="/faq" className="underline-grow text-sm text-[#e9e4d9]/90">FAQ</Link></li>
                <li><Link to="/privacy" className="underline-grow text-sm text-[#e9e4d9]/90">Privacy Policy</Link></li>
                <li><Link to="/terms" className="underline-grow text-sm text-[#e9e4d9]/90">Terms &amp; Conditions</Link></li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-widest-xl text-[#afa99f]">Contact</p>
            <div className="mt-5 space-y-3 text-sm text-[#e9e4d9]/90">
              <a href={BRAND.phoneHref} className="underline-grow block w-fit">{BRAND.phone}</a>
              <a href={BRAND.emailHref} className="underline-grow block w-fit">{BRAND.email}</a>
              <p className="pt-2 text-[#afa99f]">{BRAND.address}</p>
            </div>
            <div className="mt-6 flex gap-4">
              {BRAND.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] uppercase tracking-wider text-[#afa99f] underline-grow"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-[11px] uppercase tracking-widest text-[#afa99f] sm:flex-row">
          <p>&copy; {BRAND.name}. All Rights Reserved.</p>
          <p>ISO 9001:2015 Certified · Since {BRAND.since}</p>
        </div>
      </div>
    </footer>
  );
}
