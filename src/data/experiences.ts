export type Experience = {
  date: string;
  title: string;
  org: string;
  logo?: string;
  achievements: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    date: "APR 2022 - NOV 2022",
    title: "Software Engineer",
    org: "Sensand",
    logo: "/assets/Sensand.jpeg",
    achievements: [
      "Add your key achievement here",
      "Add another achievement or responsibility",
      "Describe a project or impact you had",
    ],
    tags: ["Python", "Software Engineering"],
  },
  {
    date: "NOV 2022",
    title: "Bachelor's Degree",
    org: "University of Melbourne",
    logo: "/assets/Unimelb.svg",
    achievements: [
      "Add your degree name here",
      "Relevant coursework or thesis topic",
      "Any academic achievements or awards",
    ],
    tags: ["Computer Science"],
  },
  {
    date: "JUL 2023 - NOV 2023",
    title: "Software Engineering Intern",
    org: "Applied Artificial Intelligence Institute - A²I²",
    logo: "/assets/a2i2.png",
    achievements: [
      "Add your key achievement here",
      "Describe a project or research contribution",
      "Tools or technologies used",
    ],
    tags: ["AI", "Research", "Python"],
  },
  {
    date: "JUL 2023 - NOV 2024",
    title: "Tutor",
    org: "University of Melbourne",
    logo: "/assets/Unimelb.svg",
    achievements: [
      "Tutor for COMP10002 - Foundations of Algorithms",
      "Supported 200+ students collectively across assignments, 1-on-1 consultations, and exam preparation sessions. Stayed actively engaged on the subject's Q&A forum to provide timely help outside of scheduled hours. Graded assignments with detailed feedback to help students understand and improve their work.",
      "Teaching methods or outcomes",
    ],
    tags: ["Teaching", "Computer Science"],
  },
  {
    date: "NOV 2023 - JUN 2024",
    title: "Software Engineering Intern",
    org: "Atlassian",
    logo: "/assets/Atlassian.svg",
    achievements: [
      "Add your key achievement here",
      "Describe a feature or project shipped",
      "Team or product area you worked in",
    ],
    tags: ["Software Engineering", "Agile"],
  },
  {
    date: "JUN 2024",
    title: "Master's Degree",
    org: "Swinburne University of Technology",
    logo: "/assets/Swinburne.svg",
    achievements: [
      "Add your degree name here",
      "Thesis or specialisation topic",
      "Any academic achievements or awards",
    ],
    tags: ["Postgraduate"],
  },
  {
    date: "APR 2025 - PRESENT",
    title: "Data Engineer",
    org: "Buildmat",
    logo: "/assets/Buildmat.jpg",
    achievements: [
      "Add your key achievement here",
      "Describe a pipeline or system you built",
      "Tools, scale, or business impact",
    ],
    tags: ["Data Engineering", "Python", "SQL"],
  },
];
