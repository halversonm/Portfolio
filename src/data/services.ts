/** The 3-step process and the pricing packages shown on the Services page. */
export type Service = {
  name: string;
  blurb: string;
  includes: string[];
};

export const services: Service[] = [
  {
    name: "Consult & Design",
    blurb:
      "This is where I'll learn about your company and we'll figure out what your site needs and how it will look.",
    includes: [
      "Company questionnaire and optional call or virtual meet",
      "Decision on your site's look and direction",
      "Service plan discussion",
    ],
  },
  {
    name: "Build & Refine",
    blurb:
      "I'll build a draft of your site and share it with you. From there, we'll refine it together — up to 2 rounds of revisions are included, with more available if needed — until it's ready to go live.",
    includes: [
      "First website draft is created",
      "Up to 2 rounds of revisions (more available for purchase)",
      "Final review before launch",
    ],
  },
  {
    name: "Launch",
    blurb:
      "Your site is published and made live — ready to bring in calls and new customers. You'll also get a Launch & SEO report showing how your site is set up to be found on Google.",
    includes: [
      "Site published and made live",
      "Domain and hosting connected",
      "Final quality check",
      "Launch & SEO report (included with every package)",
    ],
  },
];

export const packages = [
  {
    name: "Website Only",
    price: "$2,500",
    fit: "For owners who want to host and maintain the site themselves.",
    points: ["Fully custom website, built for your business", "Deployment and handoff: I assist with getting your site live on your hosting account and connecting your domain.", "Launch & SEO report"],
    note: "Heads up: there's no editor for making changes after launch. Updates mean hiring a developer, or I can quote changes separately.",
  },
  {
    name: "Full Service (recommended)",
    price: "$1,000 creation fee + $150 a month",
    fit: "For owners who want the site handled for them: hosting, support, and updates included.",
    points: ["Fully custom website, built for your business", "I host your website for you", "Uptime monitoring — your site is checked every 5 minutes", "Launch & SEO report", "Monthly Analytics and Performance Report — visitors, Google search, speed, and uptime", "Ongoing monthly support — I handle all maintenance and fixes if something breaks", "Up to 3 simple updates per month (each typically under 30 minutes); larger requests quoted separately", "Every request answered within 24 hours", "No commitment, cancel anytime"],
    featured: true,
  },
  {
    name: "Need Something Bigger?",
    price: "Custom Quote",
    fit: "Does your website require more than what the standard packages offer? Reach out and we'll talk through what you need and put together a custom quote.",
    examples: ["An online store or online payments", "Customer accounts or logins", "Calculators or multi-step booking", "A blog or regularly updated content", "A way to edit your own content", "More than 10 pages (example: large product catalogs)"],
    points: ["Scoped around your specific needs", "Fixed price before any work starts", "No obligation — just a conversation"],
    contactCta: true,
  },
];

/**
 * Scope note shown alongside Website Only / Full Service — what's covered
 * under those two packages, and what routes to a custom quote instead.
 */
export const packageScope = {
  note: "The Website Only and Full Service packages cover sites up to 10 pages with straightforward functionality, including features like:",
  includes: [
    "Photo galleries",
    "Contact / quote request forms",
    "Google Maps embed for your location or service area",
    "Mobile-responsive design",
    "Basic SEO setup — meta tags, sitemap, alt text",
    "A simple embedded scheduling tool (Calendly-style), if wanted",
  ],
  excludes: [
    "E-commerce or online payments beyond a simple quote request",
    "Customer accounts or logins",
    "Custom interactive tools — calculators, multi-step booking flows",
    "A blog or regularly updated content section",
  ],
};
