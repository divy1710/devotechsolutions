export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  {
    label: "Products",
    path: "/#products",
    children: [
      {
        label: "VASTRON",
        subtitle: "Textile Manufacturing Management Software",
        path: "/products/vastron",
      },
      {
        label: "TWISTRA",
        subtitle: "TFO Job Work Management Software",
        path: "/products/twistra",
      },
    ],
  },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
];

export const contactDetails = {
  email: "devotechsolutions@gmail.com",
};

export const productsData = {
  vastron: {
    id: "vastron",
    name: "VASTRON",
    category: "Textile Manufacturing Management Software",
    headline: "Complete Control Over Textile Manufacturing.",
    description:
      "VASTRON is an industry-focused textile manufacturing management platform designed to digitise weaving operations and simplify factory management.",
    route: "/products/vastron",
    capabilities: [
      "Loom Production Management",
      "Machine Efficiency Monitoring",
      "Yarn Management",
      "Beam Management",
      "Quality Management",
      "Employee & Payroll Management",
      "Production Analytics",
    ],
    problemsSolved: [
      {
        title: "Fragmented Shift & Loom Tracking",
        description:
          "Replaces manual paper registers and delayed shift tallies with structured, shift-by-shift loom production and pick tracking.",
      },
      {
        title: "Hidden Machine Efficiency Losses",
        description:
          "Surfaces stoppage reasons, warp/weft breaks, and low-efficiency looms early so floor supervisors can act before output drops.",
      },
      {
        title: "Disconnected Yarn & Beam Inventory",
        description:
          "Connects yarn inward, sizing/warping, beam allocation, and loom consumption into one traceable material flow.",
      },
      {
        title: "Complex Weaver Payroll Calculations",
        description:
          "Automates meter-based, pick-based, and efficiency-linked wage calculations directly from verified production logs.",
      },
    ],
    featureDetails: [
      {
        title: "Loom Production Management",
        description:
          "Record and monitor shift-wise production across every loom shed, tracking meters woven, RPM, picks, and operator assignments.",
      },
      {
        title: "Machine Efficiency Monitoring",
        description:
          "Track real-time and historical loom efficiency percentages, stoppage durations, and maintenance alerts across machine groups.",
      },
      {
        title: "Yarn & Beam Management",
        description:
          "Manage yarn stock by count and lot, track beam gaiting and remaining length, and prevent unexpected material shortages.",
      },
      {
        title: "Quality Management",
        description:
          "Log fabric inspection points, defect classifications, and grading records per beam or piece to maintain consistent dispatch quality.",
      },
      {
        title: "Employee & Payroll Management",
        description:
          "Link attendance, shift allocations, and piece-rate or meter-rate production directly to accurate payroll summaries.",
      },
      {
        title: "Production Analytics",
        description:
          "View daily, weekly, and monthly output trends, shed-level comparisons, and actionable operational summaries.",
      },
    ],
    benefits: [
      "Unified visibility across weaving sheds, beams, and yarn stock",
      "Faster, error-free shift reporting and payroll preparation",
      "Clear accountability from yarn inward to finished fabric dispatch",
      "Designed specifically for practical textile floor workflows",
    ],
  },
  twistra: {
    id: "twistra",
    name: "TWISTRA",
    category: "TFO Job Work Management Software",
    headline: "Smarter Management for TFO Operations.",
    description:
      "TWISTRA is a specialised TFO job work management platform designed to simplify yarn inward tracking, twisting production, roll management, and job work operations.",
    route: "/products/twistra",
    capabilities: [
      "Yarn Inward Management",
      "Job Work Tracking",
      "Roll-wise Production Records",
      "Weight Management",
      "TPM & S/Z Tracking",
      "Production Reports",
    ],
    problemsSolved: [
      {
        title: "Untracked Party-Wise Yarn Lots",
        description:
          "Eliminates confusion across multiple client job work lots by logging every inward challan, yarn type, and lot reference cleanly.",
      },
      {
        title: "Weight Discrepancies & Wastage Blind Spots",
        description:
          "Tracks gross, tare, and net weights from inward receipt through twisting output to reconcile wastage accurately.",
      },
      {
        title: "Manual Roll & Doft Record Keeping",
        description:
          "Replaces scattered notebooks with structured roll-wise production logs tied to specific TFO machines and operators.",
      },
      {
        title: "TPM & Twist Direction Errors",
        description:
          "Enforces clear specification tracking for Twists Per Meter (TPM) and S/Z twist direction on every job work order.",
      },
    ],
    featureDetails: [
      {
        title: "Yarn Inward Management",
        description:
          "Capture party-wise yarn inward entries with lot numbers, denier/count, cone counts, and verified net weights.",
      },
      {
        title: "Job Work Tracking",
        description:
          "Monitor every client order from raw yarn receipt through twisting allocation, partial dispatches, and completion status.",
      },
      {
        title: "Roll-wise Production Records",
        description:
          "Maintain granular records for every produced roll or cheese, including machine number, shift, operator, and weight.",
      },
      {
        title: "Weight Management",
        description:
          "Reconcile inward yarn weight against twisted output weight, process loss, and balance stock in real time.",
      },
      {
        title: "TPM & S/Z Tracking",
        description:
          "Specify and verify exact TPM targets and S or Z twist directions per job order to prevent costly production mistakes.",
      },
      {
        title: "Production Reports",
        description:
          "Generate party-wise job work summaries, machine output logs, and dispatch-ready weight reports in seconds.",
      },
    ],
    benefits: [
      "Complete traceability for every party lot and job work challan",
      "Accurate net weight reconciliation and reduced process loss",
      "Error-free TPM and S/Z twist specification enforcement",
      "Faster billing and party-wise production reporting",
    ],
  },
};

export const whatWeBuild = [
  {
    number: "01",
    title: "Custom Manufacturing Software",
    description:
      "Bespoke production, inventory, and floor-management systems engineered around your exact factory workflows and machinery.",
  },
  {
    number: "02",
    title: "Industry-Specific ERP Solutions",
    description:
      "Cohesive resource planning platforms connecting raw material inward, production scheduling, quality control, and dispatch.",
  },
  {
    number: "03",
    title: "Business Process Digitisation",
    description:
      "Structured transition from paper registers and fragmented spreadsheets into reliable, searchable digital systems.",
  },
  {
    number: "04",
    title: "Web Application Development",
    description:
      "Fast, secure, browser-based operational portals and management consoles accessible across offices and factory floors.",
  },
  {
    number: "05",
    title: "Business Automation",
    description:
      "Automated calculations, shift summaries, payroll prep, and report generation that eliminate repetitive manual entry.",
  },
  {
    number: "06",
    title: "Custom Software Integration",
    description:
      "Seamless bridges between existing accounting tools, weighing scales, machine data, and modern cloud applications.",
  },
];

export const whyDevoTech = [
  {
    code: "01",
    title: "Industry-Focused Approach",
    description:
      "We study real factory floor operations—from weaving sheds to TFO twisting units—so the software speaks your industry's language.",
  },
  {
    code: "02",
    title: "Practical Business Solutions",
    description:
      "Every screen and workflow is designed to solve day-to-day operational bottlenecks rather than adding unnecessary complexity.",
  },
  {
    code: "03",
    title: "Modern Technology",
    description:
      "Built on reliable, contemporary web and cloud architectures that deliver speed, data integrity, and long-term maintainability.",
  },
  {
    code: "04",
    title: "Scalable Architecture",
    description:
      "Systems structured to grow smoothly as you add more machines, shifts, units, or business locations.",
  },
  {
    code: "05",
    title: "User-Friendly Experiences",
    description:
      "Clean, intuitive interfaces that floor supervisors, operators, and management teams can adopt with minimal training.",
  },
  {
    code: "06",
    title: "Continuous Improvement",
    description:
      "We partner with businesses beyond launch—refining features and workflows as operational needs evolve.",
  },
];

export const ourApproach = [
  {
    step: "01",
    title: "Understand",
    description: "Understand business operations and challenges.",
  },
  {
    step: "02",
    title: "Analyse",
    description: "Identify opportunities for digital transformation.",
  },
  {
    step: "03",
    title: "Develop",
    description: "Build customised software solutions.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Deploy reliable solutions and continuously improve them.",
  },
];

export const inquiryOptions = [
  "VASTRON – Textile Manufacturing Software",
  "TWISTRA – TFO Job Work Software",
  "Custom Manufacturing Software",
  "Industry-Specific ERP Solution",
  "Process Digitisation / Automation",
  "General Inquiry",
];

export const industriesWeServe = [
  {
    number: "01",
    title: "Textile & Weaving",
    description:
      "Digital solutions for textile manufacturing, loom production, fabric management, machine monitoring, and factory operations.",
    featured: true,
    productTag: "VASTRON",
  },
  {
    number: "02",
    title: "Yarn Twisting & TFO",
    description:
      "Smart management solutions for yarn inward, twisting production, roll tracking, weight management, and job work operations.",
    featured: true,
    productTag: "TWISTRA",
  },
  {
    number: "03",
    title: "Manufacturing Industries",
    description:
      "Custom software solutions to digitise production processes, manage operations, and improve business visibility.",
    featured: false,
  },
  {
    number: "04",
    title: "Industrial Operations",
    description:
      "Technology-driven solutions for operational management, workflow digitisation, and business process automation.",
    featured: false,
  },
  {
    number: "05",
    title: "Business Management",
    description:
      "Custom applications designed to streamline business data, reporting, administration, and daily operations.",
    featured: false,
  },
  {
    number: "06",
    title: "Custom Industry Solutions",
    description:
      "Tailor-made software developed around specific business requirements, workflows, and operational challenges.",
    featured: false,
  },
];

export const faqItems = [
  {
    id: "q1",
    question: "What does DevoTech Solutions do?",
    answer:
      "DevoTech Solutions develops customised software solutions focused on manufacturing industries. We build technology that simplifies industrial operations, digitises workflows, and helps businesses operate more efficiently.",
  },
  {
    id: "q2",
    question: "What are the main products of DevoTech Solutions?",
    answer:
      "We currently offer two major products: VASTRON – Textile Manufacturing Management Software, and TWISTRA – TFO Job Work Management Software. Both products are designed to address specific operational challenges within their respective industries.",
  },
  {
    id: "q3",
    question: "What is VASTRON?",
    answer:
      "VASTRON is a textile manufacturing management platform designed for weaving businesses. It helps manage loom production, machine efficiency, yarn, beams, quality, employees, payroll, and production reporting.",
  },
  {
    id: "q4",
    question: "What is TWISTRA?",
    answer:
      "TWISTRA is a TFO job work management platform designed to simplify yarn inward management, twisting production, roll-wise records, weight tracking, TPM, and S/Z management.",
  },
  {
    id: "q5",
    question: "Does DevoTech Solutions develop customised software?",
    answer:
      "Yes. We develop customised software applications based on individual business requirements, operational workflows, and industry-specific challenges.",
  },
  {
    id: "q6",
    question: "Can I request a demonstration of VASTRON or TWISTRA?",
    answer:
      "Absolutely. You can contact our team to discuss your requirements and request a product demonstration.",
  },
  {
    id: "q7",
    question:
      "Does DevoTech provide software for industries other than textiles?",
    answer:
      "Yes. Although our flagship products focus on textile manufacturing and TFO operations, we also develop customised software solutions for other industries.",
  },
  {
    id: "q8",
    question: "How can I get started with DevoTech Solutions?",
    answer:
      "Simply contact us through our website. Share your business requirements, and our team will connect with you to discuss the right software solution.",
  },
];
