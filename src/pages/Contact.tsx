import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import { BRAND } from "../data/content";

const EVENT_TYPES = ["Wedding", "Destination Wedding", "Corporate / MICE", "Hospitality", "Anniversary / Milestone", "Other"];
const BUDGET_RANGES = ["Under ₹25 Lakh", "₹25 – 50 Lakh", "₹50 Lakh – ₹1 Crore", "₹1 – 5 Crore", "₹5 Crore+"];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's create something extraordinary."
        subtitle="Share a few details about your celebration and our team will reach out within one business day."
        image="/images/contact-hero.jpg"
        small
      />

      <section className="bg-[#0b0b0b] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Reach Us</Eyebrow>
              <h2 className="mt-6 font-serif text-3xl text-[#f4efe6]">{BRAND.name}</h2>
              <div className="mt-8 space-y-5">
                <a href={BRAND.phoneHref} className="flex items-center gap-3 text-sm text-[#e9e4d9]/90 underline-grow w-fit">
                  <Phone size={16} strokeWidth={1.4} className="text-[var(--color-gold)]" /> {BRAND.phone}
                </a>
                <a href={BRAND.emailHref} className="flex items-center gap-3 text-sm text-[#e9e4d9]/90 underline-grow w-fit">
                  <Mail size={16} strokeWidth={1.4} className="text-[var(--color-gold)]" /> {BRAND.email}
                </a>
                <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-[#e9e4d9]/90 underline-grow w-fit">
                  <MessageCircle size={16} strokeWidth={1.4} className="text-[var(--color-gold)]" /> WhatsApp Us
                </a>
                <div className="flex items-start gap-3 text-sm text-[#afa99f]">
                  <MapPin size={16} strokeWidth={1.4} className="mt-0.5 flex-shrink-0 text-[var(--color-gold)]" /> {BRAND.address}
                </div>
              </div>

              <div className="mt-10 flex gap-4 border-t border-[var(--color-line)] pt-8">
                {BRAND.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-[11px] uppercase tracking-wider text-[#afa99f] underline-grow">
                    {s.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              {submitted ? (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center border border-[var(--color-line)] text-center">
                  <p className="font-serif text-2xl text-[#f4efe6]">Thank you.</p>
                  <p className="mt-4 max-w-sm text-sm text-[#afa99f]">
                    Your enquiry has been received. A member of our team will be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label="Full Name" name="name" required />
                  <Field label="Phone" name="phone" type="tel" required />
                  <Field label="Email" name="email" type="email" required />
                  <SelectField label="Event Type" name="eventType" options={EVENT_TYPES} />
                  <Field label="Event Date" name="date" type="date" />
                  <Field label="Location" name="location" />
                  <Field label="Approx. Guest Count" name="guests" type="number" />
                  <SelectField label="Budget Range" name="budget" options={BUDGET_RANGES} />
                  <div className="sm:col-span-2">
                    <label className="text-[11px] uppercase tracking-widest text-[#afa99f]">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      className="mt-3 w-full border-b border-[var(--color-line)] bg-transparent py-2 text-[15px] text-[#f4efe6] outline-none transition-colors focus:border-[var(--color-gold)]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#f4efe6] py-4 text-[11px] uppercase tracking-widest-xl text-[#0b0b0b] transition-colors hover:bg-[var(--color-gold)] sm:w-auto sm:px-10"
                    >
                      Begin The Conversation
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-line)] bg-[#0b0b0b] py-20 sm:py-28">
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <Eyebrow>Find Harjais</Eyebrow>
            <h2 className="mt-6 font-serif text-3xl text-[#f4efe6] sm:text-4xl">Visit our boutique property.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mt-10 overflow-hidden border border-[var(--color-line)]">
              <div className="absolute left-0 top-0 z-10 bg-[#0b0b0b]/90 px-6 py-4 backdrop-blur-sm">
                <p className="font-serif text-lg text-[#f4efe6]">{BRAND.name}</p>
                <p className="text-xs text-[#afa99f]">{BRAND.address}</p>
              </div>
              <iframe
                title="Harjais location map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(BRAND.mapsEmbedQuery)}&output=embed`}
                className="h-[420px] w-full grayscale contrast-125 sm:h-[480px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xl text-[var(--color-gold)] underline-grow"
            >
              Open in Google Maps <span aria-hidden>&rarr;</span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-widest text-[#afa99f]">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-3 w-full border-b border-[var(--color-line)] bg-transparent py-2 text-[15px] text-[#f4efe6] outline-none transition-colors focus:border-[var(--color-gold)]"
      />
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-widest text-[#afa99f]">{label}</label>
      <select
        name={name}
        defaultValue=""
        className="mt-3 w-full border-b border-[var(--color-line)] bg-transparent py-2 text-[15px] text-[#f4efe6] outline-none transition-colors focus:border-[var(--color-gold)]"
      >
        <option value="" disabled className="bg-[#0b0b0b]">Select</option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-[#0b0b0b]">{opt}</option>
        ))}
      </select>
    </div>
  );
}
