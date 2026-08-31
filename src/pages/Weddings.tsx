import PageHero from "../components/PageHero";
import WeddingTypesGallery from "../components/sections/WeddingTypesGallery";
import ProcessTimeline from "../components/sections/ProcessTimeline";
import WeddingFunctions from "../components/sections/WeddingFunctions";
import ServicesGrid from "../components/sections/ServicesGrid";
import Testimonials from "../components/sections/Testimonials";
import ContactCta from "../components/sections/ContactCta";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";

export default function Weddings() {
  return (
    <>
      <PageHero
        eyebrow="Weddings"
        title="Weddings, designed around you."
        subtitle="From the first invitation to the final farewell, every element is designed around the people, traditions, tastes and aspirations that make your celebration uniquely yours."
        image="/images/weddings-feature.jpg"
      />

      <section className="bg-[#0b0b0b] py-24 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8 lg:px-12">
          <Reveal>
            <Eyebrow><span className="mx-auto block w-fit">Our Philosophy</span></Eyebrow>
            <p className="mt-8 font-serif text-2xl leading-relaxed text-[#f4efe6] sm:text-3xl">
              We don&rsquo;t simply plan occasions. We orchestrate the people, places, details and moments that
              make them unforgettable.
            </p>
          </Reveal>
        </div>
      </section>

      <WeddingTypesGallery id="destinations" />
      <ProcessTimeline />
      <WeddingFunctions />
      <ServicesGrid />
      <Testimonials />
      <ContactCta />
    </>
  );
}
