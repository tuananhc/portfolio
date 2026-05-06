export type Project = {
  tag: string;
  name: string;
  desc: string;
  href: string;
  image?: string;
};

export const projects: Project[] = [
  {
    tag: "data engineering",
    name: "Project One",
    desc: "A short description of what this project does and the problem it solves.",
    href: "https://github.com",
  },
  {
    tag: "machine learning",
    name: "Project Two",
    desc: "A short description of what this project does and the problem it solves.",
    href: "https://github.com",
  },
  {
    tag: "software",
    name: "Project Three",
    desc: "A short description of what this project does and the problem it solves.",
    href: "https://github.com",
  },
];

export const stack = [
  "Python", "SQL", "dbt", "Airflow", "Spark",
  "Snowflake", "AWS", "Docker", "Git",
];
