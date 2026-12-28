import leukemiaImg from "./assets/projects/leukemia.jpg";
import verticalImg from "./assets/projects/vertical-farming.jpg";
import ninjaVideo from "./assets/videos/ninja.mp4";
import voiceAgentImage from "./assets/projects/ai-voice-customer-support.jpg";

export interface Skill {
  name: string;
  category: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  question: string;
  longDescription: string;
  image: string;
  video?: string;
  technologies: string[];
  github?: string;
  live?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  achievements: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export const skills: Skill[] = [
  // Languages
  { name: "Python", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "SQL", category: "Languages" },

  // Frontend
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "HTML5/CSS3", category: "Frontend" },
  { name: "Framer Motion", category: "Frontend" },

  // Backend
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "Flask", category: "Backend" },
  { name: "REST APIs", category: "Backend" },

  // AI/ML
  { name: "Machine Learning", category: "AI/ML" },
  { name: "Deep Learning", category: "AI/ML" },
  { name: "Computer Vision", category: "AI/ML" },
  { name: "OpenCV", category: "AI/ML" },
  { name: "TensorFlow", category: "AI/ML" },
  { name: "PyTorch", category: "AI/ML" },
  { name: "NLP", category: "AI/ML" },
  { name: "Generative AI", category: "AI/ML" },

  // Databases
  { name: "MongoDB", category: "Databases" },
  { name: "PostgreSQL", category: "Databases" },
  { name: "MySQL", category: "Databases" },
  { name: "SQLite", category: "Databases" },

  // Tools
  { name: "Git/GitHub", category: "Tools" },
  { name: "Docker", category: "Tools" },
  { name: "Linux", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Postman", category: "Tools" },
  { name: "Figma", category: "Tools" },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "Leukemia Detection Using Vision Transformers",
    description:
      "Medical image classification system using Vision Transformers",
    question: "Can a transformer classify blood smear images?",
    longDescription:
      "Advanced medical imaging AI that detects leukemia from blood smear images using Vision Transformer (ViT) architecture. Evaluates performance using Accuracy, Precision, Recall, and F1-score metrics.",
    image: leukemiaImg,
    technologies: [
      "Python",
      "TensorFlow",
      "Vision Transformers",
      "Computer Vision",
    ],
    featured: true,
  },
  {
    id: "3",
    title: "AI Voice Customer Support Agent",
    description:
      "Real-time AI voice customer support agent with RAG, ticket creation, human handoff, and workflow automation.",
    question: "How can a caller get help when an automated answer falls short?",
    longDescription:
      "Real-time AI voice customer support agent with RAG, ticket creation, human handoff, and workflow automation.",
    image: voiceAgentImage,
    technologies: ["LiveKit", "Groq", "Deepgram", "FastAPI", "RAG", "n8n"],
    featured: true,
  },
  {
    id: "4",
    title: "House Price Prediction",
    description: "Machine learning regression model comparison",
    question:
      "How do linear regression and random forests compare on house prices?",
    longDescription:
      "Comprehensive machine learning project comparing multiple regression models with data preprocessing, feature engineering, and performance evaluation using Random Forest and Linear Regression.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=300&fit=crop",
    technologies: ["Python", "Scikit-learn", "Data Analysis", "Pandas"],
    featured: false,
  },
  {
    id: "5",
    title: "Library Management System",
    description: "Desktop application with OOP principles",
    question: "How can a library keep loans and fines in sync?",
    longDescription:
      "Desktop application demonstrating OOP principles with book issue/return functionality, member management, and automated fine calculation.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    technologies: ["Java", "OOP", "Swing"],
    featured: false,
  },
  {
    id: "6",
    title: "Thrift Shoe App",
    description: "Mobile marketplace application",
    question: "How can shoppers also sell their own shoes?",
    longDescription:
      "Full-featured mobile marketplace application with product search, user authentication, and complete buying/selling workflow for thrift shoes.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=300&fit=crop",
    technologies: ["React Native", "Firebase", "Authentication"],
    featured: false,
  },
  {
    id: "7",
    title: "AI Ninja Fruit Game",
    description:
      "Gesture-controlled Fruit Ninja-style game with real-time hand tracking",
    question: "Can a webcam take the place of a game controller?",
    longDescription:
      "Built a gesture-controlled Fruit Ninja-style game where players slice virtual fruits using hand movements captured through a webcam. Implemented real-time collision detection, score tracking, animations, and gesture recognition for an engaging touchless gaming experience.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    video: ninjaVideo,
    technologies: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Computer Vision",
      "Real-time Processing",
    ],
    featured: true,
  },
  {
    id: "8",
    title: "Vertical Farming IoT System",
    description:
      "Smart agriculture system with automated irrigation and sensor monitoring",
    question: "When should a vertical farm water its plants?",
    longDescription:
      "Designed a smart vertical farming system that monitors environmental conditions and automates irrigation based on sensor readings. The system continuously measures soil moisture, temperature, and humidity to optimize plant growth while reducing water consumption.",
    image: verticalImg,
    technologies: [
      "Arduino",
      "ESP32",
      "IoT",
      "Smart Agriculture",
      "Sensor Integration",
    ],
    featured: false,
  },
  {
    id: "9",
    title: "AI Chatbot",
    description: "Real-time chatbot powered by OpenAI API",
    question: "How can a React interface respond to questions in real time?",
    longDescription:
      "Designed and built an interactive AI chatbot application using React. Developed a modern, intuitive chat UI and integrated the OpenAI API to generate real-time responses to user queries.",
    image:
      "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?w=500&h=300&fit=crop",
    technologies: ["React", "OpenAI API", "Tailwind CSS", "TypeScript"],
    featured: true,
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Carrefour (Giga Mall, Islamabad)",
    role: "IT Intern",
    duration: "",
    description:
      "Assisted with enterprise IT operations and infrastructure maintenance. Resolved hardware and software issues for staff and worked with real-world corporate IT systems.",
    achievements: [
      "Maintained enterprise IT infrastructure and systems",
      "Resolved hardware and software issues for 50+ staff members",
      "Documented IT procedures and best practices",
      "Learned workplace troubleshooting and technical support",
    ],
  },
  {
    id: "2",
    company: "Fincon Services",
    role: "Remote IT Intern",
    duration: "June 18, 2025 - August 13, 2025",
    description:
      "Worked remotely on IT-related tasks with virtual collaboration. Delivered assignments independently and gained exposure to professional software workflows.",
    achievements: [
      "Complete remote IT projects independently",
      "Collaborated with distributed team members virtually",
      "Learned professional development practices",
      "Delivered high-quality work in remote environment",
    ],
  },
];

export const certifications: Certification[] = [
  {
    id: "1",
    title: "HackerRank Frontend Developer (React)",
    issuer: "HackerRank",
    date: "2024",
  },
  {
    id: "2",
    title: "Google Play Academy — App Store Listing",
    issuer: "Google",
    date: "2024",
  },
  {
    id: "3",
    title: "BS Artificial Intelligence",
    issuer: "COMSATS University Islamabad",
    date: "2023-2027",
  },
];

export const socialLinks = [
  { label: "GitHub", url: "https://github.com/Maybeayan07", icon: "github" },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/ayan-aleem-4380932a9",
    icon: "linkedin",
  },
  { label: "Email", url: "mailto:ayanaleem1992@gmail.com", icon: "email" },
  { label: "WhatsApp", url: "https://wa.me/923035720848", icon: "whatsapp" },
];

export const techStack = [
  "Python",
  "React",
  "TypeScript",
  "TensorFlow",
  "PyTorch",
  "Node.js",
  "MongoDB",
  "Docker",
  "OpenCV",
  "FastAPI",
  "Tailwind CSS",
  "Git",
];
