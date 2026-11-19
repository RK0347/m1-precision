export const company = {
  name: "M1 Precisions",
  location: "Hyderabad, Telangana, India",
  phone: "[PLACEHOLDER: phone number]",
  email: "[PLACEHOLDER: business email]",
  address: "[PLACEHOLDER: street address, Hyderabad, Telangana, India]",
  hours: "[PLACEHOLDER: business hours]",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "CNC Capabilities", href: "/capabilities" },
  { label: "Machinery & Quality", href: "/machinery-quality" },
  { label: "Industries & Applications", href: "/industries-applications" },
  { label: "Contact", href: "/contact" },
] as const;

export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Quality", href: "/machinery-quality" },
  { label: "Industries", href: "/industries-applications" },
  { label: "Get a Quote", href: "/contact" },
] as const;

export const services = [
  {
    number: "01",
    title: "CNC turning",
    description: "Turned components made to your drawing and application requirements.",
  },
  {
    number: "02",
    title: "CNC milling",
    description: "Milled features and forms for custom precision components.",
  },
  {
    number: "03",
    title: "Precision components",
    description: "Precision component manufacturing for industrial requirements.",
  },
  {
    number: "04",
    title: "Custom machined components",
    description: "Components developed around your part geometry and specifications.",
  },
  {
    number: "05",
    title: "Engineering solutions",
    description: "Engineering and manufacturing solutions shaped around your project.",
  },
] as const;

export const targetIndustries = [
  "Industrial procurement",
  "OEM manufacturing",
  "Automotive",
  "Engineering",
  "Industrial equipment",
] as const;

export const processSteps = [
  "Enquiry",
  "Quote",
  "Production",
  "Inspection",
  "Dispatch",
] as const;

export const siteCopy = {
  quoteCta: "Request a Quote",
  footerIntro: "Precision machining for industrial requirements.",
  footerExplore: "Explore",
  footerContact: "Contact",
  interiorCtaTitle: "Have a part to manufacture?",
  interiorCtaDescription: "Contact M1 Precisions to discuss your requirement.",
  interiorEnquiryLink: "Start an enquiry",
  visualOnlyNotice: "Preview only. This form does not send enquiries.",
} as const;

export const pageCopy = {
  home: {
    title: "Precision machining for your next part.",
    description:
      "M1 Precisions is a CNC precision machining company in Hyderabad, Telangana, India. We manufacture custom machined components for industrial and OEM requirements.",
    eyebrow: "CNC precision machining · Hyderabad, India",
    exploreCapabilities: "Explore capabilities",
    introTitle: "Your drawing, translated into a machined component.",
    introEyebrow: "About M1 Precisions",
    aboutLink: "About Us",
    intro:
      "M1 Precisions provides CNC turning, CNC milling, precision component manufacturing, custom machined components, and engineering and manufacturing solutions.",
    capabilitiesTitle: "Manufacturing capabilities",
    capabilitiesEyebrow: "What we do",
    capabilitiesDescription: "CNC machining and component manufacturing for your next industrial requirement.",
    capabilitiesLink: "All capabilities",
    industriesTitle: "Made for industrial requirements",
    industriesEyebrow: "Industries & applications",
    industriesLink: "View industries",
    industriesDescription:
      "M1 Precisions is positioned to support industrial buyers, OEM manufacturers, automotive companies, engineering companies, and industrial equipment manufacturers.",
    machineryTitle: "Machinery & quality",
    machineryEyebrow: "Machinery & quality",
    machineryLink: "Machinery & Quality",
    machineryDescription:
      "Equipment and inspection information will be added when M1 Precisions provides verified details.",
    processTitle: "From enquiry to dispatch",
    processEyebrow: "Working together",
    processDescription: "A clear sequence from first enquiry through production and dispatch.",
    certificationEyebrow: "Quality & certifications",
    certificationPlaceholder: "[PLACEHOLDER: verified quality standards and certifications to be supplied by M1 Precisions.]",
    ctaEyebrow: "M1 Precisions · Hyderabad",
    ctaTitle: "Have a component requirement?",
    ctaDescription: "Share your enquiry with M1 Precisions to discuss the next step.",
  },
  about: {
    title: "About M1 Precisions",
    description:
      "Learn about M1 Precisions, a CNC precision machining company based in Hyderabad, Telangana, India.",
    eyebrow: "About us",
    heading: "Precision manufacturing, centred on your requirements.",
    body:
      "M1 Precisions is a CNC precision machining company in Hyderabad, Telangana, India. The company offers CNC turning, CNC milling, custom machined components, precision component manufacturing, and engineering and manufacturing solutions.",
    detailHeading: "Company profile",
    detail:
      "[PLACEHOLDER: company history, team, facility details, and operating approach to be supplied by M1 Precisions.]",
    detailLead: "More about the team and facility",
  },
  capabilities: {
    title: "CNC Capabilities | M1 Precisions",
    description:
      "Explore CNC turning, CNC milling, custom machined components, precision component manufacturing, and engineering solutions from M1 Precisions.",
    eyebrow: "CNC capabilities",
    heading: "The machining services your component calls for.",
    body:
      "M1 Precisions offers CNC turning, CNC milling, precision component manufacturing, custom machined components, and engineering and manufacturing solutions.",
    customTitle: "Built around your drawing and application.",
    customEyebrow: "Custom components",
    customLink: "Discuss a component",
  },
  machinery: {
    title: "Machinery & Quality | M1 Precisions",
    description:
      "Machinery and quality information for M1 Precisions. Specific equipment and certifications will be added when verified by the company.",
    eyebrow: "Machinery & quality",
    heading: "Clear information. Verified details.",
    body:
      "M1 Precisions can share equipment and inspection information in response to your project requirements. Verified facility details will be added when provided.",
    machinePlaceholder:
      "[PLACEHOLDER: machine types, makes, models, quantities, and work envelopes.]",
    qualityPlaceholder:
      "[PLACEHOLDER: inspection equipment, quality process, and verified certifications.]",
    machineTitle: "Equipment information for your requirement.",
    qualityTitle: "Inspection details, stated clearly.",
    qualityNote: "[PLACEHOLDER: add verified certification and tolerance details when supplied.]",
  },
  industries: {
    title: "Industries & Applications | M1 Precisions",
    description:
      "Industries and applications M1 Precisions is positioned to support, including automotive, OEM, engineering, and industrial equipment manufacturing.",
    eyebrow: "Industries & applications",
    heading: "Precision parts for industrial applications.",
    body:
      "M1 Precisions is positioned to serve the industrial buyers and manufacturing teams identified for the business. Specific applications and customer examples can be added when verified.",
    applicationPlaceholder:
      "[PLACEHOLDER: component examples and applications confirmed by M1 Precisions.]",
    contactPrompt: "Discuss your application with M1 Precisions.",
    contactLink: "Contact the team",
  },
  contact: {
    title: "Contact & Request a Quote | M1 Precisions",
    description:
      "Contact M1 Precisions in Hyderabad, Telangana, India about CNC turning, CNC milling, and custom machined component requirements.",
    eyebrow: "Contact / request a quote",
    heading: "Start a conversation about your component.",
    body:
      "Contact details and the request form below are placeholders until M1 Precisions supplies its official information. The form is a visual preview and does not send enquiries.",
    detailsLabel: "Contact details",
    locationLabel: "Location",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Business hours",
    contactPlaceholderNote: "[PLACEHOLDER: replace with official M1 Precisions contact details.]",
    formEyebrow: "Request for quote",
    formTitle: "Share your component requirement.",
    nameLabel: "Full name",
    namePlaceholder: "Your name",
    businessLabel: "Company",
    businessPlaceholder: "Company name",
    emailPlaceholder: "you@company.com",
    phonePlaceholder: "[PLACEHOLDER: phone number]",
    enquiryLabel: "Part / drawing details",
    enquiryPlaceholder: "[PLACEHOLDER: add enquiry fields after company review]",
  },
} as const;