// Central content store for the Harjais website.
// Marked sections are CMS-ready: replace with data fetched from a CMS/API as needed.

export const BRAND = {
  name: "HARJAIS",
  since: 1988,
  phone: "+91 98120 08642",
  phoneHref: "tel:+919812008642",
  whatsapp: "https://wa.me/919812008642",
  email: "harjais@gmail.com",
  emailHref: "mailto:harjais@gmail.com",
  address: "31-Key Boutique Property, Rohtak, Delhi NCR",
  mapsUrl: "https://maps.app.goo.gl/eicQi5nAwiZr2LtD6",
  mapsEmbedQuery: "Harjais, Rohtak, Haryana",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};

export const NAV_LINKS = [
  { label: "About", to: "/about" },
  { label: "Weddings", to: "/weddings" },
  { label: "Hospitality", to: "/hospitality" },
  { label: "MICE & Events", to: "/mice" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];

export const STATS = [
  { value: 31, suffix: "+", label: "Years of Experience" },
  { value: 1100, suffix: "+", label: "Events Completed" },
  { value: 150, suffix: "+", label: "Events Every Year" },
  { value: 31, suffix: "", label: "Key Boutique Property" },
  { value: 0, suffix: "", label: "ISO 9001:2015 Certified", isText: true },
];

export const SIGNATURE_EXPERIENCES = [
  {
    slug: "weddings",
    title: "Weddings",
    description:
      "Royal celebrations, destination weddings and bespoke multi-day experiences, orchestrated with precision and warmth.",
    image:
      "https://images.pexels.com/photos/30184678/pexels-photo-30184678.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    link: "/weddings",
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    description:
      "Guest accommodation, hospitality management and destination support delivered with institutional discipline.",
    image:
      "https://images.pexels.com/photos/33803745/pexels-photo-33803745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    link: "/hospitality",
  },
  {
    slug: "mice",
    title: "MICE & Events",
    description:
      "Conferences, corporate events, institutional gatherings and large-scale productions, executed at national scale.",
    image:
      "https://images.pexels.com/photos/29708258/pexels-photo-29708258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    link: "/mice",
  },
  {
    slug: "destinations",
    title: "Destination Experiences",
    description:
      "India's most remarkable destinations, transformed into unforgettable, seamlessly managed celebrations.",
    image:
      "https://images.pexels.com/photos/13105868/pexels-photo-13105868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    link: "/weddings#destinations",
  },
];

export const WEDDING_TYPES = [
  {
    name: "Royal Weddings",
    image:
      "/images/portfolio-royal.jpg",
    description: "Palace courtyards, heritage forts and durbar halls, reimagined for the modern celebration.",
  },
  {
    name: "Beach Weddings",
    image:
      "https://images.pexels.com/photos/2548567/pexels-photo-2548567.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1200",
    description: "Coastal horizons and golden light along India's and the world's finest shorelines.",
  },
  {
    name: "Himalayan Weddings",
    image:
      "/images/journal-cover-1.jpg",
    description: "Mountain air, mist-laced valleys and celebrations set against the great Himalayan range.",
  },
  {
    name: "Adventure Weddings",
    image:
      "https://images.pexels.com/photos/31499096/pexels-photo-31499096.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1200",
    description: "For families who wish their celebration to carry the spirit of the extraordinary.",
  },
  {
    name: "Romantic Weddings",
    image:
      "https://images.pexels.com/photos/2548566/pexels-photo-2548566.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1200",
    description: "Intimate settings, softened light and details designed around two people.",
  },
  {
    name: "Religious Venue Weddings",
    image:
      "https://images.pexels.com/photos/7410739/pexels-photo-7410739.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1200",
    description: "Ceremonies conducted with deep respect for tradition, ritual and sanctity.",
  },
  {
    name: "Metropolitan Weddings",
    image:
      "https://images.pexels.com/photos/36464518/pexels-photo-36464518.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1200",
    description: "City skylines and contemporary architecture, styled with editorial precision.",
  },
  {
    name: "International Destination Weddings",
    image:
      "https://images.pexels.com/photos/32504943/pexels-photo-32504943.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1200",
    description: "Cross-border logistics, guest travel and design, managed without compromise.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We meet with the organizers and family members to understand priorities, expectations and aspirations.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We understand the occasion, number of functions, guest counts, proposed guest list, location, budget and individual family or organizing committee requirements.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We create the concept, experience and complete event architecture around the client's requirements.",
  },
  {
    number: "04",
    title: "Plan",
    description: "We allocate the budget and develop the complete execution strategy.",
  },
  {
    number: "05",
    title: "Curate",
    description: "Vendor selection, negotiations and service coordination, managed end to end.",
  },
  {
    number: "06",
    title: "Execute",
    description: "Supervision, control, coordination and complete on-ground management.",
  },
  {
    number: "07",
    title: "Deliver",
    description: "A seamless experience allowing the family and guests to enjoy every moment.",
  },
];

export const WEDDING_FUNCTIONS = [
  { group: "Beginnings", items: ["Announcement Party", "Roka", "Thaka", "Engagement", "Sagai", "Tikka / Tilak"] },
  { group: "Celebration", items: ["Sangeet", "Cocktails", "Bachelor's Bash", "Hen Party"] },
  { group: "Rituals", items: ["Bhaat", "Chunni", "Vatna", "Choora", "Uptan", "Mehendi"] },
  { group: "The Occasion", items: ["Wedding", "Reception"] },
  { group: "Beyond", items: ["Anniversary", "Birthdays", "Jubilee Functions", "Sashtiabdapoorthi Ceremony"] },
];

export const SERVICES = [
  {
    slug: "wedding-hospitality-management",
    title: "Wedding & Hospitality Management",
    short: "Complete planning, coordination and execution.",
    tagline: "Every detail orchestrated. Every guest cared for.",
    description:
      "From the first conversation to the final farewell, we take complete ownership of the wedding experience — coordinating every vendor, every function and every guest interaction into one seamless production.",
    whatWeDo: [
      "End-to-end wedding planning and execution",
      "Guest hospitality and travel coordination",
      "On-ground management across multiple venues",
      "Vendor and supplier orchestration",
      "Budgeting, scheduling and contingency planning",
    ],
    image: "/images/about-hero.jpg",
  },
  {
    slug: "designer-invitations",
    title: "Designer Invitations & Accompaniments",
    short: "Bespoke stationery that sets the tone.",
    tagline: "The first impression of your celebration.",
    description:
      "Invitations designed as keepsakes — from traditional hand-crafted boxes to contemporary digital experiences, every piece is created to reflect the celebration ahead.",
    whatWeDo: [
      "Custom invitation design and printing",
      "Traditional and contemporary formats",
      "Gifting and accompaniment curation",
      "Digital save-the-dates and guest communication",
    ],
    image:
      "https://images.pexels.com/photos/14395559/pexels-photo-14395559.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
  },
  {
    slug: "shopping-trousseau",
    title: "Shopping & Trousseau",
    short: "Curated wardrobes and personal styling.",
    tagline: "Dressed for every function, every moment.",
    description:
      "Our trousseau specialists work closely with families to curate outfits, jewellery and accessories across every function — balancing tradition, personal style and comfort.",
    whatWeDo: [
      "Personal shopping and designer coordination",
      "Trousseau planning across functions",
      "Jewellery and accessory curation",
      "Fittings and styling schedules",
    ],
    image:
      "https://images.pexels.com/photos/13156145/pexels-photo-13156145.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
  },
  {
    slug: "venues-accommodation",
    title: "Venues & Accommodation",
    short: "The right setting, secured and managed.",
    tagline: "A setting worthy of the occasion.",
    description:
      "We identify, negotiate and manage venues and guest accommodation across India and abroad — from heritage palaces to contemporary resorts.",
    whatWeDo: [
      "Venue sourcing and contracting",
      "Room block and accommodation management",
      "Site visits and logistics planning",
      "Multi-venue itinerary coordination",
    ],
    image: "/images/boutique-property.jpg",
  },
  {
    slug: "sets-themes-decor",
    title: "Sets, Themes, Concepts & Decorations",
    short: "Complete environments, designed from concept.",
    tagline: "Spaces transformed into experiences.",
    description:
      "Our design studio conceives complete event architecture — from mandap design and floral installations to lighting and spatial storytelling.",
    whatWeDo: [
      "Concept development and mood boards",
      "Set construction and floral design",
      "Lighting and production design",
      "Thematic storytelling across functions",
    ],
    image: "/images/portfolio-decor.jpg",
  },
  {
    slug: "choreography-music-entertainment",
    title: "Choreography, Music & Entertainment",
    short: "Performance and programming, curated with intent.",
    tagline: "Moments that move your guests.",
    description:
      "We curate performers, choreographers and entertainment programming that suit the tone of each family and function — never generic, always considered.",
    whatWeDo: [
      "Sangeet choreography and rehearsals",
      "Live music, artists and performers",
      "Entertainment programming across functions",
      "Sound and stage production",
    ],
    image:
      "https://images.pexels.com/photos/33885310/pexels-photo-33885310.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
  },
  {
    slug: "menu-fnb-bartending",
    title: "Menu Planning, F&B & Bartending",
    short: "Cuisine and craft, matched to the occasion.",
    tagline: "Hospitality, tasted.",
    description:
      "From regional Indian cuisine to international menus and bespoke bar programmes, our culinary team designs dining experiences guests remember.",
    whatWeDo: [
      "Menu design and tasting sessions",
      "Live counters and specialty cuisine",
      "Bar programming and mixology",
      "Service staffing and coordination",
    ],
    image: "/images/portfolio-decor.jpg",
  },
  {
    slug: "photography",
    title: "Photography",
    short: "Documentation, directed with an editorial eye.",
    tagline: "Every moment, held in time.",
    description:
      "We work with photography and film teams who understand pace, light and emotion — producing documentation worthy of the celebration itself.",
    whatWeDo: [
      "Photography and cinematography direction",
      "Pre-wedding and destination shoots",
      "Same-day edits and highlight films",
      "Archival albums and prints",
    ],
    image: "/images/weddings-feature.jpg",
  },
  {
    slug: "designers-accessories",
    title: "Designers & Accessories",
    short: "Access to India's finest design houses.",
    tagline: "Craftsmanship, curated.",
    description:
      "Our relationships with designers and ateliers across India allow families access to bespoke outfits, jewellery and accessories suited to every function.",
    whatWeDo: [
      "Designer introductions and appointments",
      "Custom outfit commissioning",
      "Accessory and jewellery sourcing",
      "Fitting schedules across cities",
    ],
    image:
      "https://images.pexels.com/photos/20626511/pexels-photo-20626511.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
  },
  {
    slug: "rental-services",
    title: "Rental Services",
    short: "Furniture, decor and production equipment.",
    tagline: "Every element, in place.",
    description:
      "From furniture and lighting to production equipment, our rental division ensures every physical element of your event is available, on time and in perfect condition.",
    whatWeDo: [
      "Furniture and decor rental",
      "Lighting and sound equipment",
      "Tenting and structural rentals",
      "Logistics and on-site setup",
    ],
    image: "/images/mice-hero.jpg",
  },
];

export const MICE_TIMELINE = [
  { year: "1996", title: "Kisan Summit", description: "National agricultural summit convened for policymakers and farming communities." },
  { year: "2004", title: "Indian Science Congress", description: "A landmark scientific congregation hosting delegates from across the country." },
  { year: "2007", title: "PGIMS Convocation", description: "A formal institutional convocation delivered with academic gravitas." },
  { year: "2013", title: "Conference of Microbiologists of India", description: "A national scientific conference for India's microbiology community." },
  { year: "2017", title: "National Youth Festival", description: "A multi-day national festival programme for thousands of young delegates." },
  { year: "2019", title: "AMI Conference", description: "A large-scale institutional gathering with complex logistical requirements." },
  { year: "2019", title: "Kumbh Mela", description: "Operational support at one of the world's largest gatherings of people." },
];

export const RECOGNITION = {
  press: ["BBC", "The Times", "The Guardian"],
  awards: [
    {
      title: "Face of the Future Award",
      body: "Indian Hospitality Congress — 2017",
    },
    {
      title: "Wedding Company of the Year — India",
      body: "Luxury Travel Guide, London — 2018",
    },
    {
      title: "Outstanding Contribution to Mega Weddings & Events",
      body: "Ravishing Awards & Summit — 2019",
    },
  ],
};

// CMS-ready: replace with live portfolio data
export const PORTFOLIO_PROJECTS = [
  {
    slug: "a-royal-union-jaipur",
    title: "A Royal Union",
    location: "Jaipur, Rajasthan",
    category: "Weddings",
    year: "2023",
    image: "/images/portfolio-royal.jpg",
    description:
      "A four-day celebration across two palace properties, hosting over 1,200 guests from twelve countries.",
  },
  {
    slug: "himalayan-vows",
    title: "Himalayan Vows",
    location: "Manali, Himachal Pradesh",
    category: "Destination Weddings",
    year: "2022",
    image: "/images/journal-cover-1.jpg",
    description: "An intimate mountainside wedding designed around mist, pine and dramatic elevation.",
  },
  {
    slug: "the-coastal-affair",
    title: "The Coastal Affair",
    location: "Goa",
    category: "Destination Weddings",
    year: "2023",
    image:
      "https://images.pexels.com/photos/34677249/pexels-photo-34677249.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
    description: "A three-day beachfront celebration with a fully constructed pavilion and private dining pier.",
  },
  {
    slug: "table-and-light",
    title: "Table & Light",
    location: "New Delhi",
    category: "Decor",
    year: "2023",
    image: "/images/portfolio-decor.jpg",
    description: "A study in fine dining design — gold accents, candlelight and layered floral composition.",
  },
  {
    slug: "the-boutique-retreat",
    title: "The Boutique Retreat",
    location: "Rohtak, Delhi NCR",
    category: "Hospitality",
    year: "2021",
    image: "/images/boutique-property.jpg",
    description: "Guest hospitality management for a multi-day family celebration hosted at our own property.",
  },
  {
    slug: "the-national-congregation",
    title: "The National Congregation",
    location: "New Delhi",
    category: "Corporate & MICE",
    year: "2019",
    image:
      "https://images.pexels.com/photos/29708258/pexels-photo-29708258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
    description: "Full production and delegate management for a multi-day institutional conference.",
  },
  {
    slug: "at-the-kumbh",
    title: "At The Kumbh",
    location: "Prayagraj, Uttar Pradesh",
    category: "Large-Scale Events",
    year: "2019",
    image:
      "https://images.pexels.com/photos/9275222/pexels-photo-9275222.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
    description: "Operational and hospitality support delivered at extraordinary scale.",
  },
  {
    slug: "the-sangeet-stage",
    title: "The Sangeet Stage",
    location: "Udaipur, Rajasthan",
    category: "Weddings",
    year: "2022",
    image:
      "https://images.pexels.com/photos/26558729/pexels-photo-26558729.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
    description: "A choreographed evening production for four hundred guests on a lakeside stage.",
  },
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Weddings",
  "Destination Weddings",
  "Decor",
  "Hospitality",
  "Corporate & MICE",
  "Large-Scale Events",
];

// CMS-ready: replace with live testimonial data or remove placeholders once supplied
export const TESTIMONIALS = [
  {
    quote:
      "Harjais understood, within a single conversation, exactly what our family wanted — and then delivered it across four cities without a single misstep.",
    name: "Placeholder Client Name",
    event: "Destination Wedding",
    location: "Udaipur",
    year: "2023",
  },
  {
    quote:
      "What struck us most was the calm. A wedding of this scale should have felt overwhelming. Instead, it felt effortless.",
    name: "Placeholder Client Name",
    event: "Wedding & Reception",
    location: "New Delhi",
    year: "2022",
  },
  {
    quote:
      "Their command over logistics at scale is unlike anything we have seen from an Indian events company.",
    name: "Placeholder Client Name",
    event: "Institutional Conference",
    location: "Chandigarh",
    year: "2021",
  },
];

// CMS-ready: replace with live journal data
export const JOURNAL_POSTS = [
  {
    slug: "art-of-the-multi-day-wedding",
    title: "The Art of the Multi-Day Wedding",
    category: "Wedding Ideas",
    date: "March 2024",
    readingTime: "6 min read",
    image: "/images/weddings-feature.jpg",
    excerpt:
      "How to sequence a week of celebration so that every function feels distinct, intentional and unhurried.",
    content: [
      "A multi-day wedding is, in many ways, closer to producing a season of television than planning a single event. Each function needs its own tone, pacing and visual identity, while still contributing to one coherent story.",
      "At Harjais, our process begins by mapping emotional arcs across the week — quiet, ceremonial mornings; expressive, high-energy evenings; and moments of stillness built in deliberately for the families at the centre of it all.",
      "The result, when done well, is a celebration guests remember not as a blur of events, but as a sequence of distinct, considered moments.",
    ],
  },
  {
    slug: "why-himachal-is-indias-next-wedding-frontier",
    title: "Why the Himalayas Are India's Next Wedding Frontier",
    category: "Destination Weddings",
    date: "January 2024",
    readingTime: "5 min read",
    image: "/images/journal-cover-1.jpg",
    excerpt:
      "Mountain celebrations bring logistical complexity — and an unmatched sense of occasion.",
    content: [
      "Destination weddings in the Himalayas demand a different kind of planning discipline: altitude, weather windows, limited vendor infrastructure and guest travel all require early, precise coordination.",
      "But for families willing to navigate that complexity, the reward is a setting no ballroom can replicate — dramatic light, cool mountain air and a sense of scale that lends real gravity to the occasion.",
    ],
  },
  {
    slug: "inside-a-500-person-sangeet",
    title: "Inside a 500-Person Sangeet Production",
    category: "Event Design",
    date: "November 2023",
    readingTime: "7 min read",
    image:
      "https://images.pexels.com/photos/33885311/pexels-photo-33885311.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    excerpt: "A behind-the-scenes look at choreography, staging and production at scale.",
    content: [
      "Producing a sangeet for 500 guests is closer to staging a live show than hosting a party. Choreography rehearsals begin months in advance, staging must account for sightlines from every table, and sound design has to carry emotion without overwhelming the room.",
      "We walk through how our production team builds the run of show, minute by minute, to ensure every family performance lands exactly as intended.",
    ],
  },
  {
    slug: "hospitality-as-a-discipline",
    title: "Hospitality as a Discipline, Not a Department",
    category: "Hospitality",
    date: "September 2023",
    readingTime: "4 min read",
    image: "/images/boutique-property.jpg",
    excerpt: "What running a 31-key boutique property has taught us about guest experience.",
    content: [
      "Operating our own boutique property in Rohtak has shaped the way we think about every event we design — because hospitality, at its core, is about anticipating needs before they are voiced.",
      "That discipline now informs how we manage guest experience across every wedding and large-scale event we deliver.",
    ],
  },
];

export const JOURNAL_CATEGORIES = [
  "All",
  "Wedding Ideas",
  "Destination Weddings",
  "Hospitality",
  "Event Design",
  "Planning",
  "Destinations",
  "Harjais Stories",
];

// CMS-ready: replace/extend with live FAQ data
export const FAQS = [
  {
    question: "What types of weddings do you organize?",
    answer:
      "We design and execute royal, destination, beach, Himalayan, adventure, romantic, religious-venue, metropolitan and international destination weddings — each shaped around the family's traditions and preferences.",
  },
  {
    question: "Do you manage destination weddings?",
    answer:
      "Yes. Destination weddings, across India and internationally, form a significant part of our work — including venue sourcing, guest travel, accommodation and full on-ground execution.",
  },
  {
    question: "Can Harjais manage the complete wedding?",
    answer:
      "Yes. We offer complete wedding and hospitality management, from the first planning conversation through to final execution and guest departure, or we can support specific elements as required.",
  },
  {
    question: "Do you handle accommodation?",
    answer:
      "Yes. We manage venue sourcing, room allocation and guest accommodation, including at our own 31-key boutique property in Rohtak, Delhi NCR.",
  },
  {
    question: "Can you work with our existing vendors?",
    answer:
      "Yes. We regularly coordinate with families' existing designers, caterers and vendors, integrating them into our overall planning and execution framework.",
  },
  {
    question: "Do you manage large-scale corporate events?",
    answer:
      "Yes. Alongside weddings, we manage MICE, institutional and large-scale public events — including conferences, summits and national gatherings.",
  },
  {
    question: "How early should we contact Harjais?",
    answer:
      "For destination weddings and large-scale events, we recommend an initial conversation 9–12 months in advance, though we have successfully delivered celebrations on shorter timelines.",
  },
  {
    question: "Which destinations do you cover?",
    answer:
      "We operate across India — from Rajasthan and Himachal Pradesh to Goa and metropolitan cities — as well as select international destinations, depending on the family's requirements.",
  },
  {
    question: "How does the planning process work?",
    answer:
      "Our process follows seven stages: Discover, Define, Design, Plan, Curate, Execute and Deliver — detailed further on our process page.",
  },
];

export const VIDEO_IDS = {
  hero: "-g7tuPXRenk",
  film: "kICPH0bAUTM",
};
