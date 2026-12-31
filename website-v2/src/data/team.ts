export interface TeamMember {
  name: string;
  designation: string;
  image: string;
  introduction: string;
  education: string[];
  experience: string[];
  skills: string[];
}

export const team: TeamMember[] = [
  {
    name: "Reeha Kashif",
    designation:
      "Chief Operating Officer & Director of Research and Development",

    image: "/images/team/Reeha.png",

    introduction:
      "Technology professional, AI specialist, and researcher combining technical expertise, strategic leadership, and innovation to develop scalable digital solutions.",

    education: [
      "Degree in Computer Science — Lahore University of Management Sciences (LUMS)",
      "Minor in Economics"
    ],

    experience: [
      "Leads operational strategy, research, development, and technology innovation at AlphaSync 360 Solutions.",
      "Contributes to digital transformation of higher education through VLE, SIS, academic automation, and digital assessment systems.",
      "Presented research on AI-driven smog severity forecasting using satellite and atmospheric data at IEEE AGERS 2026."
    ],

    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Natural Language Processing",
      "Computer Vision",
      "Educational Technology",
      "Geospatial Intelligence",
      "Environmental Research",
      "Agricultural Technology",
      "Software Engineering",
      "Cloud Infrastructure",
      "Strategic Leadership",
      "Project Management"
    ]
  }
];