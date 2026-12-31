
export interface Industry {
  number: string;
  slug: string;
  name: string;
  description: string;
  solutions: string[];
}

export const industries: Industry[] = [
  {
    number: "01",
    slug: "education",
    name: "Education",
    description:
      "Supporting educational institutions and learning providers with digital platforms that improve teaching, learning and academic operations.",
    solutions: [
      "Learning Management Systems",
      "Virtual Learning Environments",
      "Moodle Development & Customization",
      "Student Information Systems",
      "Academic Portals",
      "AI-Powered Learning Tools"
    ]
  },
  {
    number: "02",
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    description:
      "Helping retailers create better digital shopping experiences, manage operations and connect with customers through modern technology.",
    solutions: [
      "E-commerce Websites",
      "Online Product Catalogs",
      "Inventory Management Systems",
      "Order Management Solutions",
      "Customer Experience Platforms",
      "Business Analytics Dashboards"
    ]
  },
  {
    number: "03",
    slug: "technology",
    name: "Technology",
    description:
      "Working with technology-focused organizations to develop software products, improve workflows and build scalable digital systems.",
    solutions: [
      "Custom Software Development",
      "Web & Application Development",
      "AI Integration",
      "Workflow Automation",
      "API Development & Integration",
      "Cloud-Ready Application Architecture"
    ]
  },
  {
    number: "04",
    slug: "hospitality",
    name: "Hospitality",
    description:
      "Exploring digital solutions that help hospitality businesses improve customer experiences and manage everyday operations.",
    solutions: [
      "Business Websites",
      "Online Booking Experiences",
      "Customer Relationship Systems",
      "Reservation Management",
      "Operational Dashboards",
      "Customer Support Automation"
    ]
  },
  {
    number: "05",
    slug: "investment-financial-services",
    name: "Investment & Financial Services",
    description:
      "Supporting information-driven financial and investment operations with digital platforms, automation and data-focused tools.",
    solutions: [
      "Business Intelligence Dashboards",
      "Data Management Platforms",
      "Workflow Automation",
      "Reporting Systems",
      "Client Portals",
      "AI-Assisted Information Analysis"
    ]
  },
  {
    number: "06",
    slug: "government-public-sector",
    name: "Government & Public Sector",
    description:
      "Identifying opportunities for digital systems that improve access to information, service delivery and administrative workflows.",
    solutions: [
      "Information Portals",
      "Administrative Applications",
      "Digital Document Workflows",
      "Data Management Systems",
      "Public-Facing Websites",
      "Process Automation"
    ]
  }
];
