/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single place to rebrand this demo for a new client.
 *  Everything visible on the site (text, colours, fonts, contact details,
 *  feature toggles) is read from here and from /src/data.
 *
 *  DEMO CONTENT: "Astra Estates" is a fictional brand. Phone numbers, emails,
 *  addresses, RERA numbers, awards and statistics are SAMPLE values for a pitch
 *  demo and must be replaced with the client's verified details before going live.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type BusinessType = 'developer' | 'broker';

const businessType: BusinessType = 'developer';
const isDeveloper = businessType === 'developer';

export const site = {
  brand: {
    name: 'Astra Estates',
    shortName: 'Astra',
    legalName: 'Astra Estates Pvt. Ltd. (demo)',
    tagline: 'Considered homes for Mumbai, built to last a lifetime.',
    logoMark: '/images/logo-mark.svg', // square mark used in nav & footer
    foundedYear: 1998,
    businessType,
  },

  /** Theme tokens → CSS variables. Hex values only. */
  theme: {
    colors: {
      stone: '#EDE8E0', // page background
      paper: '#F6F3EE', // raised surfaces
      ink: '#1C2321', // text
      teal: '#1F3A36', // primary accent
      terra: '#A4553A', // CTAs (use sparingly)
      brass: '#B08D57', // rare details
      mute: '#5E6662', // secondary text
      line: '#CFC7BA', // hairlines
    },
    fonts: {
      display: "'Fraunces', 'Times New Roman', serif",
      body: "'Manrope', system-ui, sans-serif",
      /** Google Fonts stylesheet. Swap to e.g. Cormorant Garamond + DM Sans. */
      googleFontsUrl:
        'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Manrope:wght@400;500;600;700&display=swap',
    },
  },

  /** Feature toggles. Off = the feature, its page, nav link and homepage section are hidden. */
  features: {
    enable3D: true, // false = full 2D parallax fallback everywhere
    showPrices: true,
    showEMICalculator: true,
    showNRISection: true,
    showCompletedProjects: true,
    showPartnerBanks: true,
    showTestimonials: true,
  },

  currency: { symbol: '₹', locale: 'en-IN' },

  contact: {
    phoneDisplay: '+91 98200 00000', // DEMO number
    phone: '+919820000000',
    whatsapp: '919820000000', // international format, digits only (DEMO)
    email: 'sales@astra-estates.example', // DEMO
    address: {
      line1: 'Astra House, 4th Floor, Plot 21',
      line2: 'Sector 17, Vashi',
      city: 'Navi Mumbai, Maharashtra 400703',
    },
    hours: [
      { days: 'Monday – Saturday', time: '10:00 am – 7:00 pm' },
      { days: 'Sunday', time: '11:00 am – 5:00 pm (site visits by appointment)' },
    ],
    mapEmbedUrl: 'https://www.google.com/maps?q=Sector+17+Vashi+Navi+Mumbai&output=embed',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Sector+17+Vashi+Navi+Mumbai',
    socials: [
      { label: 'Instagram', url: 'https://instagram.com/' },
      { label: 'LinkedIn', url: 'https://linkedin.com/' },
      { label: 'YouTube', url: 'https://youtube.com/' },
      { label: 'Facebook', url: 'https://facebook.com/' },
    ],
  },

  /** WhatsApp message templates. Placeholders: {project} {bhk} {location} {name} {budget} {date} */
  whatsappTemplates: {
    general: 'Hello Astra Estates, I would like to know more about your projects.',
    project: 'Hello, I am interested in {project} at {location}. Please share details for {bhk}.',
    siteVisitGeneral: 'Hello Astra Estates, I would like to book a site visit. Please share the available slots.',
    siteVisit: 'Hello, I would like to book a site visit for {project} ({location}). Preferred configuration: {bhk}.',
    brochure: 'Hello, please share the brochure for {project} at {location}. Name: {name}.',
    price: 'Hello, please share the latest price and availability for {bhk} at {project}, {location}.',
    homeLoan: 'Hello, I would like assistance with a home loan for a property with Astra Estates.',
    nri: 'Hello, I am an NRI interested in investing with Astra Estates. Please arrange a video-call site tour.',
    enquiry:
      'Hello Astra Estates,\nName: {name}\nProject: {project}\nConfiguration: {bhk}\nBudget: {budget}\nPreferred visit date: {date}',
  },

  nav: {
    primary: [
      { label: 'Home', to: '/' },
      { label: isDeveloper ? 'Projects' : 'Listings', to: '/projects' },
      { label: 'About', to: '/about' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Contact', to: '/contact' },
    ],
    more: [
      { label: 'Amenities & Lifestyle', to: '/amenities' },
      { label: 'Home Loans & EMI', to: '/home-loans', feature: 'showEMICalculator' },
      { label: 'NRI Corner', to: '/nri', feature: 'showNRISection' },
      { label: 'Testimonials', to: '/testimonials', feature: 'showTestimonials' },
    ],
    moreLabel: 'More',
  },

  cta: {
    explore: isDeveloper ? 'Explore Projects' : 'Explore Listings',
    siteVisit: 'Book a Site Visit',
    whatsapp: 'WhatsApp',
    enquireWhatsApp: 'Enquire on WhatsApp',
    call: 'Call',
    callUs: 'Call us',
    viewDetails: 'View Details',
    brochure: 'Download Brochure',
    directions: 'Get Directions',
    skipIntro: 'Skip the 3D intro',
    priceOnRequest: 'Price on request',
  },

  /** Small interface strings (buttons, aria labels) */
  ui: {
    siteVisitShort: 'Site Visit',
    askPrice: 'Ask price & availability',
    loading3D: 'Preparing 3D view',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    close: 'Close',
    prev: 'Previous image',
    next: 'Next image',
    openFullscreen: 'open full screen',
    skipToContent: 'Skip to content',
    quickContact: 'Quick contact',
    viewAll: 'View all',
    scroll: 'Scroll',
    viewOnMap: 'View on map',
    mapTitle: 'Map showing the location',
    hotspotsList: 'Key areas of the site',
    filtersOpen: 'Filters',
    homeLink: 'home',
  },

  labels: {
    projectsWord: isDeveloper ? 'Projects' : 'Listings',
    ourProjects: isDeveloper ? 'Our Projects' : 'Our Listings',
    status: { ongoing: 'Under Construction', 'ready-to-move': 'Ready to Move', upcoming: 'Upcoming Launch', completed: 'Completed' },
    types: { apartment: 'Apartments', villa: 'Villas', plot: 'Plots', commercial: 'Commercial', office: 'Offices', shop: 'Shops' },
    rera: 'MahaRERA',
    reraSample: 'Sample number — demo only',
    possession: 'Possession',
    configuration: 'Configuration',
    carpetArea: 'Carpet area',
    price: 'Price',
    towersUnits: 'Towers / units',
    landArea: 'Land parcel',
    location: 'Location',
  },

  seo: {
    titleTemplate: '%s — Astra Estates',
    defaultTitle: 'Astra Estates — Premium homes across Mumbai, Navi Mumbai & Thane',
    description:
      'RERA-registered residences, villas, plots and commercial spaces across the Mumbai Metropolitan Region. Book a site visit or chat with us on WhatsApp.',
    ogImage: '/images/hero/hero-towers-dusk.webp',
    siteUrl: 'https://astra-realestate-demo.vercel.app',
  },

  /** Home page copy */
  home: {
    heroStages: [
      {
        eyebrow: 'Astra Estates · Since 1998',
        title: 'Homes shaped by light, landscape and the Mumbai skyline.',
        body: 'Twenty-seven years of RERA-registered, on-time developments across Mumbai, Navi Mumbai and Thane.',
      },
      {
        eyebrow: 'Architecture',
        title: 'Facades that age gracefully.',
        body: 'Stone, glass and deep balconies — designed for monsoon, shade and cross-ventilation.',
      },
      {
        eyebrow: 'Every floor considered',
        title: 'Plans without wasted corridors.',
        body: 'Efficient carpet areas, corner living rooms and balconies that open to the view.',
      },
      {
        eyebrow: 'Inside',
        title: 'Calm interiors, generous amenities.',
        body: 'Clubhouses, landscaped decks, pools and gyms — included, not upsold.',
      },
    ],
    heroImage: '/images/hero/hero-towers-dusk',
    heroImageAlt: 'Two residential towers lit at dusk above a line of trees',
    stats: [
      { value: 27, suffix: '+', label: 'Years building' },
      { value: 38, suffix: '', label: 'Projects delivered' },
      { value: 9.6, suffix: 'M', label: 'Sq ft constructed', decimals: 1 },
      { value: 7400, suffix: '+', label: 'Happy families' },
    ],
    statsNote: 'Demo figures for presentation.',
    featured: { eyebrow: 'Featured', title: 'Current addresses', body: 'A selection of launches and ready homes across the region.' },
    why: {
      eyebrow: 'Why Astra',
      title: 'Trust, built floor by floor.',
      items: [
        { title: 'RERA-registered', body: 'Every project carries a MahaRERA registration with quarterly progress updates.' },
        { title: 'On-time delivery', body: 'Possession dates written into agreements — and kept on 34 of 38 projects.' },
        { title: 'Transparent pricing', body: 'All-inclusive cost sheets. No hidden floor-rise or parking surprises.' },
        { title: 'Quality construction', body: 'Aluminium formwork, third-party audits and a 5-year structural warranty.' },
      ],
    },
    amenities: { eyebrow: 'Lifestyle', title: 'Room to breathe, built in.', link: 'See all amenities' },
    location: {
      eyebrow: 'Connectivity',
      title: 'Placed where the city is going.',
      body: 'Our projects sit close to the Metro, the Trans-Harbour Link, Navi Mumbai International Airport and the region’s business districts.',
      image: '/images/hero/hero-sealink',
      imageAlt: 'The Bandra–Worli Sea Link curving toward the Mumbai skyline',
      points: [
        { label: 'Navi Mumbai International Airport', value: 'from 15 min' },
        { label: 'Atal Setu (MTHL)', value: 'from 10 min' },
        { label: 'Metro & suburban rail', value: 'from 5 min' },
        { label: 'BKC & Lower Parel', value: 'from 35 min' },
      ],
    },
    testimonials: { eyebrow: 'Homeowners', title: 'In their words.' },
    banks: { eyebrow: 'Home loans', title: 'Approved by leading lenders.' },
    office: {
      eyebrow: 'Visit us',
      title: 'Talk to us over chai at our Vashi office.',
      body: 'Walk through models and sample finishes, compare floor plans, and plan a site visit at a time that suits your family.',
      image: '/images/office/model',
      imageAlt: 'White architectural model of a building on a table with drawings behind',
    },
  },

  projectsPage: {
    eyebrow: 'Portfolio',
    title: 'Projects across the Mumbai Metropolitan Region.',
    intro: 'Filter by status, type, location, configuration and budget.',
    filters: {
      title: 'Filters',
      status: 'Status',
      type: 'Type',
      location: 'Location',
      bhk: 'Configuration',
      budget: 'Budget',
      sort: 'Sort by',
      all: 'All',
      reset: 'Reset filters',
      apply: 'Show results',
      results: 'projects',
      empty: 'No projects match these filters. Try widening your budget or location.',
      budgets: [
        { label: 'Any budget', min: 0, max: Infinity },
        { label: 'Under ₹1 Cr', min: 0, max: 1e7 },
        { label: '₹1 – 2 Cr', min: 1e7, max: 2e7 },
        { label: '₹2 – 5 Cr', min: 2e7, max: 5e7 },
        { label: 'Above ₹5 Cr', min: 5e7, max: Infinity },
      ],
      sorts: [
        { label: 'Featured', value: 'featured' },
        { label: 'Price: low to high', value: 'price-asc' },
        { label: 'Price: high to low', value: 'price-desc' },
        { label: 'Possession: soonest', value: 'possession' },
      ],
    },
  },

  projectPage: {
    sections: {
      overview: 'Overview',
      model: 'Explore in 3D',
      highlights: 'Highlights',
      amenities: 'Amenities',
      floorPlans: 'Floor plans',
      location: 'Location & connectivity',
      specs: 'Specifications',
      emi: 'Estimate your EMI',
      similar: 'Similar projects',
    },
    modelHint: 'Scroll to orbit the site. Tap a label to jump to details.',
    modelFallback: 'The 3D view is unavailable on this device — here are the key areas of the site.',
    enquiryTitle: 'Interested in this project?',
    enquiryBody: 'Get the price sheet, availability and a site visit slot on WhatsApp.',
  },

  brochureGate: {
    title: 'Download brochure',
    body: 'Share your name and phone so our team can follow up with the latest price sheet. The PDF downloads right after.',
    name: 'Your name',
    phone: 'Mobile number',
    submitWhatsApp: 'Send on WhatsApp & download',
    submitDirect: 'Just download',
    note: 'We never share your details.',
  },

  about: {
    eyebrow: 'About',
    title: 'A Navi Mumbai developer, quietly at work since 1998.',
    story: [
      'Astra began with a single six-storey building in Vashi, financed by two engineers and a handful of families who trusted them. Every flat was handed over three months early.',
      'Twenty-seven years later we have delivered 38 projects across Mumbai, Navi Mumbai and Thane, but we still work the same way: fewer projects, built properly, sold with complete transparency.',
      'We design for the monsoon and for the long Mumbai summer — deep balconies, cross-ventilation, honest materials. We would rather spend on the structure you cannot see than on a lobby chandelier.',
    ],
    storyImage: '/images/office/section-drawing',
    storyImageAlt: 'Archival blueprint section drawing of a multi-storey building',
    leadershipTitle: 'Leadership',
    milestonesTitle: 'Milestones',
    valuesTitle: 'What we hold to',
    awardsTitle: 'Recognition',
    awardsNote: 'Sample awards for demo purposes — replace with verified recognitions.',
    completedTitle: 'Completed projects',
    values: [
      { title: 'Build it once, properly', body: 'Structural audits by independent consultants on every project.' },
      { title: 'Say it in writing', body: 'Specifications, timelines and cost sheets are attached to every agreement.' },
      { title: 'Design for the climate', body: 'Orientation, shading and ventilation come before ornament.' },
      { title: 'Stay after handover', body: 'A dedicated care team for five years after possession.' },
    ],
  },

  amenitiesPage: {
    eyebrow: 'Amenities & Lifestyle',
    title: 'Spaces for every hour of the day.',
    intro: 'Amenities vary by project — check each project page for its full list. Images are representative.',
  },

  homeLoans: {
    eyebrow: 'Home Loans & EMI',
    title: 'Financing, made straightforward.',
    intro: 'Our projects are pre-approved with leading banks and housing finance companies. Our loan desk helps with eligibility, documentation and disbursement at no cost.',
    banksTitle: 'Partner lenders',
    banksNote: 'Lender names shown as text for the demo. Approval status varies by project.',
    stepsTitle: 'How it works',
    steps: [
      { title: 'Check eligibility', body: 'Share income details; we compare offers across partner lenders.' },
      { title: 'Choose your home', body: 'Pick a unit — the project is already approved, so no fresh legal checks.' },
      { title: 'Submit documents', body: 'KYC, income proof and the allotment letter. We collect and verify.' },
      { title: 'Sanction & disbursal', body: 'Disbursement is linked to construction stages for under-construction homes.' },
    ],
    calculatorTitle: 'EMI calculator',
    disclaimer:
      'Figures are indicative only, calculated on a reducing-balance basis. Actual EMI depends on the lender’s rate, processing fees and your eligibility.',
    cta: 'Talk to our loan desk',
  },

  emi: {
    loanAmount: 'Loan amount',
    rate: 'Interest rate (% p.a.)',
    tenure: 'Tenure (years)',
    monthly: 'Monthly EMI',
    interest: 'Total interest',
    total: 'Total payable',
    principal: 'Principal',
    defaults: { amount: 8000000, rate: 8.6, tenure: 20 },
    limits: { amount: [500000, 100000000], rate: [6, 14], tenure: [1, 30] },
  },

  nri: {
    eyebrow: 'NRI Corner',
    title: 'Buy a home in Mumbai from anywhere in the world.',
    intro: 'Dedicated relationship managers across time zones, video-call site tours and end-to-end paperwork support.',
    whyTitle: 'Why invest with us',
    why: [
      { title: 'Stable, RERA-protected', body: 'Escrow-linked project accounts and quarterly progress reports.' },
      { title: 'Rental-ready', body: 'Locations near business districts with steady rental demand.' },
      { title: 'Managed for you', body: 'Leasing and maintenance support after possession.' },
    ],
    processTitle: 'The process',
    process: [
      { title: 'Video-call site tour', body: 'Walk the site, sample flat and neighbourhood live with our team.' },
      { title: 'Shortlist & reserve', body: 'Choose a unit; pay the booking amount from your NRE/NRO account.' },
      { title: 'Power of attorney', body: 'Register a PoA at the Indian consulate or execute documents on your visit.' },
      { title: 'Registration & loan', body: 'We coordinate stamp duty, registration and NRI home loan disbursement.' },
    ],
    docsTitle: 'Documentation checklist',
    docs: [
      'Passport and visa / OCI card',
      'PAN card',
      'Overseas address proof',
      'NRE / NRO bank account details',
      'Passport-size photographs',
      'Power of attorney (if registering remotely)',
      'Employment contract / salary slips (for home loans)',
    ],
    cta: 'Book a video-call tour',
    note: 'Information is general guidance, not legal or tax advice. Rules under FEMA may change.',
  },

  galleryPage: {
    eyebrow: 'Gallery',
    title: 'Exteriors, interiors, amenities and progress.',
    allProjects: 'All projects',
    general: 'Interiors & amenities',
    categories: { exterior: 'Exterior', interior: 'Interior', amenities: 'Amenities', construction: 'Construction progress' },
    allCategories: 'All',
  },

  testimonialsPage: {
    eyebrow: 'Testimonials',
    title: 'Families and businesses who chose Astra.',
    note: 'Sample testimonials for demo purposes.',
  },

  contactPage: {
    eyebrow: 'Contact / Visit us',
    title: 'Come and see for yourself.',
    intro: 'Visit our experience centre in Vashi, or ask us to arrange a site visit to any project.',
    hoursTitle: 'Office hours',
    faqTitle: 'Frequently asked',
    formTitle: 'Plan a site visit',
    form: {
      name: 'Full name',
      phone: 'Mobile number',
      project: 'Project',
      projectAny: 'Not sure yet',
      budget: 'Budget',
      bhk: 'Configuration',
      bhkAny: 'Any',
      bhkOptions: ['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Villa', 'Plot', 'Office', 'Shop'],
      date: 'Preferred visit date',
      sendWhatsApp: 'Send on WhatsApp',
      sendEmail: 'Send by email',
      note: 'This opens WhatsApp or your email app with your message pre-filled. Nothing is stored on this website.',
      required: 'Please add your name and a 10-digit mobile number.',
    },
  },

  footer: {
    blurb: 'Residential and commercial developments across Mumbai, Navi Mumbai and Thane since 1998.',
    reraDisclaimer:
      'All projects are registered with MahaRERA. Registration numbers shown on this demo site are samples and are not real registrations. Images, 3D views and floor plans are representative only and do not form part of any offer or contract. Prices are indicative and subject to change without notice. Details on this website are not a legal offer.',
    credits: 'Photography credits',
    rights: 'All rights reserved.',
    demoNote: 'Demo website — fictional brand.',
  },

  disclaimers: {
    images: 'Images and 3D views are representative and for illustration only.',
    prices: 'Prices are indicative, exclusive of stamp duty, registration and GST, and subject to change.',
  },

  credits: {
    intro: 'Photographs from Unsplash, used under the Unsplash License. Images are representative and do not show real Astra projects.',
    models: 'All 3D architecture on this site is generated procedurally in code — no third-party models are used.',
  },

  notFound: { title: 'This page has moved or never existed.', cta: 'Back to home' },
};

export type Site = typeof site;
export type FeatureKey = keyof typeof site.features;
