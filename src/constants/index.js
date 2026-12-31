import Project from "../assets/projects/Project.jpg";
import grocery from "../assets/projects/grocery.jpg";
import pass from "../assets/projects/pass.jpg";

export const HERO_CONTENT = `Full-stack software engineer with experience building responsive web and mobile applications, RESTful APIs, cloud-ready systems, and enterprise workflows. Skilled in React, Next.js, React Native, Node.js, Express.js, MongoDB, and AWS, with a strong interest in DevOps and cybersecurity. I create reliable, user-focused solutions that turn complex requirements into simple, scalable experiences.`;

export const ABOUT_TEXT = `I am a dedicated and versatile full stack developer with a passion for creating efficient and user-friendly web applications. With 5 years of professional experience, I have worked with a variety of technologies, including React, Next.js, Node.js, MySQL, PostgreSQL, and MongoDB. My journey in web development began with a deep curiosity for how things work, and it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions. Outside of coding, I enjoy staying active, exploring new technologies, and contributing to open-source projects.`;

export const EXPERIENCES = [
  {
    year: "January 2026 - Present",
    role: "Junior Software Engineer",
    company: "Apra Labs",
    description: [
      `Developed and maintained application features, resolving UI and functional defects to improve application stability and user experience.`,
      `Designed dynamic frontend screens by integrating RESTful APIs to fetch, process, and display real-time application data.`,
      `Developed backend APIs and collaborated on API documentation, endpoint specifications, workflows, and project architecture.`,
      `Tested and validated APIs using Postman, troubleshooting integration issues and verifying response structures, status codes, and data consistency.`,
    ],
    technologies: [
      "REST APIs",
      "Postman",
      "JavaScript",
      "React.js",
      "Node.js",
      "API Documentation",
    ],
  },
  {
    year: "March 2025 - December 2025",
    role: "Founding Engineer",
    company: "PawKit",
    description: [
      `Architected PawKit from the ground up as an all-in-one pet care super-app using React Native, React/Vite, Node.js/Express, and MongoDB.`,
      `Built the mobile app with onboarding, pet profiles, vaccination tracking, appointment scheduling, push notifications, a product marketplace, and places discovery.`,
      `Integrated Google Reviews and city/category filters, and developed a React/Leaflet admin panel with Excel ingestion, image uploads, and bulk data preview.`,
    ],
    technologies: [
      "React Native",
      "Expo",
      "React",
      "Vite",
      "Leaflet",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    year: "May 2025 - June 2025",
    role: "Full-Stack Developer",
    company: "Reliance Industries Limited",
    description: [
      `Built a full-stack MOC (Management of Change) Tracking System for managing technical and procedural changes in compliance with industrial regulations.`,
      `Developed a responsive React.js and Tailwind CSS interface for Initiation, Verification, Approval, and Closure workflows with role-based permissions and dashboards.`,
      `Created RESTful Node.js APIs and integrated Skelta BPM APIs for role-based task routing, file uploads, and auto-generated audit trails.`,
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Skelta BPM",
    ],
  },
];

export const PROJECTS = [
  {
    title: "HashGuard",
    image: Project,
    description: [
      "This project is designed to provide a secure identity management system based on the Aadhaar number, using a Virtual ID (VID) for authentication.",
    ],
    technologies: ["Python", "Next.js", "Tailwind CSS"],
    link: "https://hashguard.vercel.app/",
  },
  {
    title: "Grocery Web App",
    image: grocery,
    description: [
      "Designed and developed a responsive and scalable cloud-based web application for managing tasks, including assigning tasks to other users.",
      " Implemented express-validator for HTML injection defense and XSS attack reduction, and used bcrypt.js for secure password storage.",
    ],
    technologies: [
      "MongoDB Atlas",
      "Express.js",
      "React.js",
      "Node.js",
      "Tailwind CSS",
    ],
    link: "https://github.com/Arya2422/Grocery_App",
  },
  {
    title: "CipherForge",
    image: pass,
    description: [
      "Build a Password Generate Web App in my learning days of Web Development.",
    ],
    technologies: ["Javascript"],
    link: "https://cipherforge.vercel.app/",
  },
];

export const CONTACT = {
  email: "saliarya24@gmail.com",
};
