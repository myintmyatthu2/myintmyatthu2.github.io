/**
 * Personal details and contact links.
 *
 * TODO before publishing — replace the remaining placeholders:
 *  - canonical / Open Graph URLs in index.html
 *  - public/resume.pdf with the real resume
 *  - project repository / demo URLs in src/data/portfolio.ts
 *  - certificate URLs and achievement years in src/data/portfolio.ts
 */

const base = import.meta.env.BASE_URL;

export const site = {
  name: "Myint Myat Thu",
  firstName: "Myint",
  initials: "MMT",
  title: "Aspiring DevOps & Systems Engineer",
  subtitle: "Computer Science Graduate",
  headline: "Building reliable systems through DevOps & systems engineering.",
  intro:
    "I'm a Computer Science graduate and aspiring DevOps & Systems Engineer with a completed 100-day DevOps internship at Yoma Bank Head Office, where I independently handled an end-to-end project from development to production with Kubernetes as the main focus. I enjoy learning Linux, system administration, containerization, Kubernetes, and automation while building practical projects.",
  location: "Myanmar",
  timezone: "UTC+6:30",
  email: "myintmyatthuoxygen200373mk@gmail.com",
  phone: "+959988485929",
  phoneDisplay: "+95 9 988 485 929",
  github: "https://github.com/myintmyatthu2",
  linkedin: "https://www.linkedin.com/in/myint-myat-thu-384b0225b",
  resumeUrl: `${base}resume.pdf`,
} as const;

export const education = {
  school: "Polytechnic University (Mawlamyine)",
  field: "Computer Science",
  status: "Graduate",
  description:
    "A Computer Science graduate with foundations in systems, software, and applied machine learning — complemented by self-directed DevOps and systems labs.",
} as const;

export const internship = {
  role: "DevOps Intern",
  organization: "Yoma Bank Head Office",
  duration: "100 days",
  status: "Successfully completed",
  summary:
    "Completed a 100-day internship inside a professional banking IT environment, independently handling an end-to-end project from development through production deployment, with Kubernetes as the main focus. Worked to the standards expected of engineers on critical systems.",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export const targetRoles = [
  "Junior DevOps Engineer",
  "Junior Systems Engineer",
  "Entry-level DevOps Engineer",
  "Infrastructure & Operations Engineer",
] as const;
