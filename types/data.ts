export type MyDetails = {
  name: string;
  email: string;
  description: string;
  profession: string;
  linkedInUrl: string;
  skills: string[];
};

export type Experiences = {
  title: string;
  company: string;
  yearRange: string;
  description: string | string[];
  technologies?: string[];
  logo?: string;
};

export type Projects = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link: string;
};

export type SkillCategory = {
  category: string;
  skills: { name: string; level: string }[];
};

export const myDetails: MyDetails = {
  name: "Karmilan Mahendrarasa",
  email: "delftkarmilan@gmail.com",
  description:
    "Full-Stack Software Engineer with 3+ years of experience building production-grade web applications using React, Next.js, Node.js, and AWS serverless architecture. Proven track record of owning projects end-to-end, from Figma designs through deployed cloud infrastructure, while reducing hosting costs and mentoring junior engineers. Seeking a full-stack role that combines technical depth with delivery speed.",
  profession: "Software Engineer",
  linkedInUrl: "https://www.linkedin.com/in/mahendrarasa-karmilan-0552b119b/",
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Node.js",
    "Express",
    "Python",
    "FastAPI",
    "MongoDB",
    "DynamoDB",
    "AWS",
    "Figma",
  ],
};

export const experiences: Experiences[] = [
  {
    title: "Software Engineer",
    company: "Ceylon Dazzling Dev Holding (Pvt) Ltd",
    yearRange: "Sep 2025 – Jan 2026",
    description: [
      "Built and shipped production frontend for Physician, a healthcare web application, using Next.js with fully responsive, accessible UI components.",
      "Designed and integrated an AI-powered doctor chatbot enabling real-time medical query support, basic diagnosis guidance, and automated consultation summaries.",
      "Owned end-to-end API integration across conversation history, patient records, and medical summary endpoints, reducing frontend data-fetch errors through structured error handling.",
    ],
    technologies: ["Next.js", "TypeScript", "REST APIs", "Figma"],
    logo: "/images/code.png",
  },
  {
    title: "Freelance Software Engineer",
    company: "Self-Employed",
    yearRange: "Nov 2024 – Aug 2025",
    description: [
      "Sole developer for Shop Master, a full-stack multi-shop retail platform, delivered end-to-end from requirements to production for a paying client.",
      "Architected 6 core business modules, including shop management, daily sales, expense tracking, dealer credit/loan management, and role-based access, using React (Vite), MUI, Node.js, Express, and MongoDB.",
      "Enforced complex business logic at the API layer, including per-customer credit limits and dealer loan workflows, ensuring data integrity across concurrent users.",
    ],
    technologies: ["React (Vite)", "TypeScript", "Node.js", "Express", "MongoDB", "MUI", "REST APIs", "JWT", "Docker"],
    logo: "/images/profile.png",
  },
  {
    title: "Associate Software Engineer",
    company: "eBuilder Technology Center",
    yearRange: "Nov 2023 – Oct 2024",
    description: [
      "Led full-stack development of the CAAS Project, architecting and deploying a serverless system on AWS (Lambda, S3, DynamoDB) that cut hosting costs by 40%.",
      "Took on code review ownership and mentored incoming interns, improving team onboarding time and development consistency.",
      "Translated pixel-perfect Adobe XD designs into fully responsive React interfaces, maintaining design fidelity across all breakpoints.",
    ],
    technologies: ["React", "Node.js", "JavaScript", "AWS Lambda", "Cognito", "S3", "DynamoDB", "AppSync", "Amplify", "Adobe XD", "GraphQL"],
    logo: "/images/eBuilder-logo.jpg",
  },
  {
    title: "Apprentice Software Engineer",
    company: "eBuilder Technology Center",
    yearRange: "Sep 2022 – Aug 2023",
    description: [
      "Built React frontend components and Node.js API integrations as part of a cross-functional product team, shipping features on a regular release cycle.",
      "Gained hands-on AWS serverless experience, implementing Lambda functions and DynamoDB data models in a live production environment.",
      "Collaborated closely with UI/UX designers in Figma and Adobe XD, bridging the gap between design specifications and production code.",
    ],
    technologies: ["React", "Node.js", "JavaScript", "AWS Lambda", "Cognito", "DynamoDB", "Figma", "Adobe XD", "GraphQL"],
    logo: "/images/eBuilder-logo.jpg",
  },
  {
    title: "Software Engineer",
    company: "HCL Technologies Lanka",
    yearRange: "Sep 2021 – Aug 2022",
    description: [
      "Supported back-end development for the Boeing Project, focusing on SAP ABAP enhancements.",
      "Improved application performance by optimizing legacy SAP modules.",
    ],
    technologies: ["SAP ABAP", "SAP ERP", "Back-End Development"],
    logo: "/images/hcltech-new-logo.svg",
  },
];

export const Educations: Experiences[] = [
  {
    title: "Bachelor of Engineering in Software Engineering — First Class Honours",
    company: "London Metropolitan University",
    yearRange: "Feb 2020 – Jan 2021",
    description: "Graduated with First Class Honours.",
  },
  {
    title: "Higher National Diploma in Computing and System Development",
    company: "Esoft Metro Campus",
    yearRange: "Aug 2017 – Dec 2019",
    description: "Specialized in Software Development.",
  },
];

export const projects: Projects[] = [
  {
    title: "AI Customer Support Automation Platform",
    description:
      "Developed a full-stack AI-powered customer support platform using React, FastAPI, and PostgreSQL to automate ticket analysis and assist support agents. Integrated Groq LLM APIs to classify support tickets, detect sentiment and urgency, recommend priorities and departments, and generate contextual ticket summaries. Implemented structured LLM outputs with Pydantic validation to ensure reliable AI-generated analysis and response generation.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "SQLAlchemy", "Alembic", "Groq API", "Pydantic", "Tailwind CSS"],
    image: "/images/projects/AI Customer Support Automation Platform.jpeg",
    link: "https://ai-customer-support-kohl.vercel.app",
  },
  {
    title: "AI Knowledge Base Assistant (RAG-based)",
    description:
      "Developed a Retrieval-Augmented Generation (RAG) application for intelligent document question answering using FastAPI, React, LangChain, LangGraph, ChromaDB, and Groq Llama 3.1. Implemented document ingestion by parsing PDF files, chunking content with recursive character text splitting, generating semantic embeddings using HuggingFace all-MiniLM-L6-v2, and indexing documents in ChromaDB for similarity search.",
    technologies: ["FastAPI", "React", "LangChain", "LangGraph", "ChromaDB", "HuggingFace Embeddings", "Groq Llama 3.1", "Python"],
    image: "/images/projects/rag.png",
    link: "https://github.com/karmilan/ai-knowledge-base",
  },
  {
    title: "FitTrackr",
    description:
      "Built a full-stack fitness platform where users create personalized workout and nutrition plans powered by Gemini 3 Flash AI, generating tailored training programs and meal guidance based on individual goals. Containerized the application with Docker for consistent local and production environments.",
    technologies: ["Next.js", "Node.js", "Express", "MongoDB", "Docker", "AI Integration"],
    image: "/images/projects/fittrackr.png",
    link: "https://fittrackr-web.vercel.app/login",
  },
  {
    title: "Shop Management System",
    description:
      "MERN stack project for managing inventory, sales, and customer relationships.",
    technologies: ['React', 'MUI', 'Node.js', 'MongoDB', 'Express'],
    image: "/images/projects/shopmngt.jpeg",
    link: "https://shop-master-webapp-git-dev-karmilans-projects.vercel.app/login",
  },
  {
    title: "Serverless To-Do App",
    description:
      "Built a cloud-native task management app on a fully serverless AWS stack with a React frontend, Lambda-powered API layer and DynamoDBstorage, demonstrating near-zero infrastructure overhead and automatic scaling",
    technologies: ['React', 'Node.js', 'AWS', 'Lambda', 'DynamoDB'],
    image: "/images/projects/fittrackr.png",
    link: "https://dev.d3cu12cr5c033l.amplifyapp.com/",
  },
  {
    title: "Bookly",
    description:
      "Built a full-stack book management app with a Python/FastAPI backend and Next.js frontend, featuring JWT-secured authentication, full CRUD operations, and a relational MySQL schema.",
    technologies: ["Python", "FastAPI", "Next.js", "MySQL"],
    image: "/images/projects/bookly.png",
    link: "https://github.com/karmilan/bookly",
  },
  {
    title: "Hotel App",
    description:
      "Web UI to streamline hotel reservations, utilizing AWS amplify for hosting.",
    technologies: ["React", "Bootsrtap"],
    image: "/images/projects/hotel-app.jpeg",
    link: "https://dev.d3owd033zyg3b0.amplifyapp.com/",
  },
  {
    title: "Portfolio Website",
    description:
      "Built a personal portfolio showcasing my projects and skills, using React for the front end and hosted in AWS amplify.",
    technologies: ["Next.js", "TypeScript", "Tailwindcss"],
    image: "images/projects/port.jpeg",
    link: "https://karmilan-portfolio-next.vercel.app/",
  },
  {
    title: "Goal App",
    description:
      "Mobile app focused tracking personal goals. interactivity on both iOS and Android platforms.",
    technologies: ["React Native"],
    image: "images/projects/goal-app2.jpg",
    link: "https://github.com/karmilan/goal-mobile-app",
  },
  {
    title: "Number Guessing Game",
    description:
      "Mobile game where the user inputs a number between 1 and 100, and the app attempts to guess the number.",
    technologies: ["React Native"],
    image: "images/projects/sma2.jpg",
    link: "https://github.com/karmilan/guess-my-number",
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Front-End",
    skills: [
      { name: "React", level: "85%" },
      { name: "Next.js", level: "80%" },
      { name: "TypeScript", level: "80%" },
      { name: "JavaScript (ES6+)", level: "90%" },
      { name: "HTML", level: "95%" },
      { name: "CSS", level: "90%" },
      { name: "MUI", level: "80%" },
      { name: "Tailwind CSS", level: "85%" },
    ],
  },
  {
    category: "Back-End",
    skills: [
      { name: "Node.js", level: "80%" },
      { name: "Express", level: "80%" },
      { name: "Python", level: "70%" },
      { name: "FastAPI", level: "75%" },
      { name: "REST APIs", level: "90%" },
      { name: "GraphQL", level: "75%" },
    ],
  },
  {
    category: "Mobile Development",
    skills: [
      { name: "React Native", level: "75%" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MongoDB", level: "80%" },
      { name: "DynamoDB", level: "75%" },
      { name: "MySQL", level: "70%" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS (Lambda, S3, DynamoDB, AppSync)", level: "75%" },
      { name: "Serverless Architecture", level: "80%" },
      { name: "Docker", level: "70%" },
    ],
  },
  {
    category: "UI/UX Tools",
    skills: [
      { name: "Figma", level: "85%" },
      { name: "Adobe XD", level: "80%" },
    ],
  },
];
