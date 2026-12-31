
export interface SubService {
  title: string;
  description: string;
}

export interface Service {
  number: string;
  slug: string;
  title: string;
  description: string;
  subServices: SubService[];
}

export const services: Service[] = [
  {
    number: "01",
    slug: "ai-generative-ai",
    title: "AI & Generative AI",
    description:
      "Intelligent solutions that help organizations explore new capabilities, improve decision-making and build more effective digital experiences.",
    subServices: [
      {
        title: "LLM Integration",
        description:
          "Integrating large language models into applications and business workflows."
      },
      {
        title: "Generative AI Applications",
        description:
          "Building AI-powered applications for content generation, information processing and productivity."
      },
      {
        title: "AI Chatbots",
        description:
          "Conversational assistants that help users access information and interact with digital services."
      },
      {
        title: "Retrieval-Augmented Generation",
        description:
          "Connecting AI systems with relevant knowledge sources to provide context-aware responses."
      },
      {
        title: "Predictive Analytics",
        description:
          "Using data-driven techniques to identify patterns and support informed decisions."
      },
      {
        title: "AI-Powered Business Intelligence",
        description:
          "Applying AI to business information to support analysis and operational insights."
      }
    ]
  },
  {
    number: "02",
    slug: "ai-automation",
    title: "AI Automation",
    description:
      "Intelligent workflows and automation solutions designed to reduce repetitive work and improve operational efficiency.",
    subServices: [
      {
        title: "Autonomous AI Agents",
        description:
          "AI agents designed to perform defined tasks, interact with information and support business workflows."
      },
      {
        title: "Business Workflow Automation",
        description:
          "Automating repetitive processes and connecting business operations."
      },
      {
        title: "Customer Support Automation",
        description:
          "AI-assisted systems for handling common customer questions and support workflows."
      },
      {
        title: "Research Assistants",
        description:
          "AI assistants that help organize information, research topics and summarize relevant material."
      },
      {
        title: "Data Processing Automation",
        description:
          "Streamlining information extraction, classification and processing tasks."
      },
      {
        title: "Multi-Agent Workflows",
        description:
          "Coordinating specialized AI agents to complete structured, multi-step tasks."
      }
    ]
  },
  {
    number: "03",
    slug: "software-development",
    title: "Software Development",
    description:
      "Purpose-built software experiences designed around business requirements, usability, reliability and long-term scalability.",
    subServices: [
      {
        title: "Custom Software Development",
        description:
          "Software solutions developed around specific organizational requirements and workflows."
      },
      {
        title: "Enterprise Applications",
        description:
          "Business applications that support organizational processes and operational needs."
      },
      {
        title: "Backend Development",
        description:
          "Server-side systems, application logic and APIs that power digital products."
      },
      {
        title: "Database Design",
        description:
          "Structured data solutions designed for reliable storage, retrieval and management."
      },
      {
        title: "API Development & Integration",
        description:
          "Connecting applications and services through reliable interfaces."
      },
      {
        title: "Software Maintenance",
        description:
          "Improving, maintaining and optimizing existing software systems."
      }
    ]
  },
  {
    number: "04",
    slug: "digital-learning",
    title: "Digital Learning",
    description:
      "Digital learning environments and educational technology designed to support online education, training and institutional operations.",
    subServices: [
      {
        title: "Moodle Development & Customization",
        description:
          "Customizing Moodle-based learning environments to meet institutional requirements."
      },
      {
        title: "Learning Management Systems",
        description:
          "Developing and configuring platforms for managing courses, learners and educational activities."
      },
      {
        title: "Virtual Learning Environments",
        description:
          "Building integrated digital environments for online teaching and learning."
      },
      {
        title: "Academic Portals",
        description:
          "Digital portals that provide access to academic information and institutional services."
      },
      {
        title: "Student Information Systems",
        description:
          "Systems for organizing student records and supporting academic administration."
      },
      {
        title: "Learning Analytics",
        description:
          "Using educational data to understand engagement and support learning decisions."
      }
    ]
  },
  {
    number: "05",
    slug: "web-app-development",
    title: "Web & App Development",
    description:
      "Modern web and application experiences focused on performance, accessibility, usability and business goals.",
    subServices: [
      {
        title: "Business Website Development",
        description:
          "Professional websites that communicate an organization's services and digital presence."
      },
      {
        title: "E-commerce Development",
        description:
          "Online shopping experiences with product catalogs and customer-focused functionality."
      },
      {
        title: "Web Application Development",
        description:
          "Interactive web applications tailored to specific business and user requirements."
      },
      {
        title: "Mobile Application Development",
        description:
          "Application experiences designed for mobile devices and user needs."
      },
      {
        title: "UI/UX Design",
        description:
          "User-centered interface design focused on clarity, accessibility and usability."
      },
      {
        title: "Dashboards & SaaS Platforms",
        description:
          "Digital platforms and dashboards for managing information, users and business operations."
      },
      {
        title: "Progressive Web Applications",
        description:
          "Web experiences that incorporate selected app-like capabilities."
      }
    ]
  },
  {
    number: "06",
    slug: "technology-consulting",
    title: "Technology Consulting",
    description:
      "Technology guidance that helps organizations evaluate opportunities, plan digital initiatives and make informed technical decisions.",
    subServices: [
      {
        title: "Digital Transformation Strategy",
        description:
          "Planning how technology can support organizational improvement and business objectives."
      },
      {
        title: "Software Architecture Consulting",
        description:
          "Evaluating and planning the structure of software systems and applications."
      },
      {
        title: "Technology Assessment",
        description:
          "Reviewing technology choices and identifying opportunities for improvement."
      },
      {
        title: "AI Adoption Strategy",
        description:
          "Identifying practical opportunities to incorporate AI into business processes."
      },
      {
        title: "System Modernization",
        description:
          "Planning improvements to existing software, platforms and technical infrastructure."
      },
      {
        title: "Technical Planning",
        description:
          "Helping organizations evaluate technical requirements and plan implementation."
      }
    ]
  }
];
