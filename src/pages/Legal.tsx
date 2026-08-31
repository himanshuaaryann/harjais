import PageHero from "../components/PageHero";
import Reveal from "../components/ui/Reveal";

export function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" image="/images/about-hero.jpg" small />
      <section className="bg-[#0b0b0b] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-6 px-5 text-sm leading-relaxed text-[#afa99f] sm:px-8 lg:px-12">
          <Reveal>
            <p>
              Harjais respects the privacy of every visitor and client. Information shared through our enquiry
              forms, telephone or email is used solely to respond to your request and to plan the services you
              have asked us to provide.
            </p>
            <p className="mt-4">
              We do not sell or rent personal information to third parties. Details shared with vendors or
              partners are limited to what is necessary to deliver your event.
            </p>
            <p className="mt-4">
              For any questions regarding this policy, please contact us at harjais@gmail.com.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" image="/images/about-hero.jpg" small />
      <section className="bg-[#0b0b0b] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-6 px-5 text-sm leading-relaxed text-[#afa99f] sm:px-8 lg:px-12">
          <Reveal>
            <p>
              Engagement with Harjais for wedding, hospitality, MICE or event management services is governed by a
              separate, individually negotiated service agreement executed with each client.
            </p>
            <p className="mt-4">
              Content on this website — including photography, copy and design — is the property of Harjais and
              may not be reproduced without written permission.
            </p>
            <p className="mt-4">
              For a full copy of our service terms, please contact our team directly.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
