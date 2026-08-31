import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";

export default function BoutiqueProperty() {
  return (
    <section className="bg-[#0b0b0b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal className="mask-reveal">
              <img
                src="/images/boutique-property.jpg"
                alt="Harjais boutique property in Rohtak, Delhi NCR at dusk"
                className="h-[420px] w-full object-cover sm:h-[520px]"
                loading="lazy"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Our Property</Eyebrow>
              <h2 className="mt-8 max-w-lg font-serif text-4xl leading-tight text-[#f4efe6] sm:text-5xl">
                A home for hospitality.
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#afa99f]">
                Our 31-key boutique property in Rohtak, Delhi NCR has, since 1999, served as a working laboratory
                for the hospitality standards we bring to every wedding and event we design.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-[var(--color-line)] py-6">
                <div>
                  <p className="font-serif text-3xl text-[#f4efe6]">31</p>
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-[#afa99f]">Key Property</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#f4efe6]">1999</p>
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-[#afa99f]">Est.</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#f4efe6]">NCR</p>
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-[#afa99f]">Rohtak, Delhi</p>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-3 text-[#afa99f]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" />
                <p className="text-sm italic">
                  A new Convention Centre near Chandigarh International Airport is coming soon.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
