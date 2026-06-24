import { 
  BrainCircuit, // Generative AI
  Globe,        // Web Dev
  Palette,      // UI/UX
  Bot,          // AI Agents
  Layers,       // SaaS
  CloudLightning, // API/Cloud
  Rocket,       // MVP
  BarChart3,     // Analytics
  Code,
  PenTool,
  Search
} from 'lucide-react';

export const SITE_DATA = {
  navbar: {
    namePart1: "Syntrivo",   // This will be BLUE
    namePart2: "Systems",     // This will be BLACK
    email: "contact@syntrivosystems.dev",
    //phone: "+92 300 1234567",
    //address: "Lahore, Pakistan",
  },
  // ... keep the rest the same

  hero: {
    title: "Intelligent Software & AI Solutions",
    subtitle: "We design AI agents, LLM applications, automation systems, and help organizations move faster and operate smarter.",
    stats: [
      { label: "Projects Delivered", value: "20+" },
      { label: "Happy Clients", value: "100%" },
      { label: "Years Experience", value: "3+" },
    ],
  },
 techStack : [
  // Core AI & ML
  "Python", "OpenAI", "LangChain", "Hugging Face", "TensorFlow", "PyTorch", "OpenCV",
  
  // Modern Web & Design
  "Next.js", "React", "TypeScript", "Figma",
  
  // Backend & Database
  "Flask", "FastAPI", "PostgreSQL",  "Pinecone",
  
  // DevOps & Cloud
  "Docker", "AWS", "Vercel"
],
  process: [
    {
      title: "Discovery & Strategy",
      description: "We analyze your requirements and define a clear roadmap for success.",
      icon: Search,
    },
    {
      title: "Architecture & Design",
      description: "We design scalable systems and intuitive user interfaces.",
      icon: PenTool,
    },
    {
      title: "Agile Development",
      description: "We build your product using clean, efficient, and maintainable code.",
      icon: Code,
    },
    {
      title: "Deployment & Support",
      description: "We launch your product to the cloud and provide ongoing maintenance.",
      icon: Rocket,
    },
  ],
  services: [
    {
      title: "Generative AI & LLMs",
      description: "Leveraging advanced language models to build custom chatbots, content generators, and smart assistants.",
      icon: BrainCircuit
    },
    {
      title: "Modern Web Engineering",
      description: "Building lightning-fast, scalable web applications using cutting-edge technologies like Next.js and React.",
      icon: Globe
    },
    {
      title: "Intelligent Automation",
      description: "Deploying autonomous AI agents to automate complex workflows and increase operational efficiency.",
      icon: Bot
    },
    {
      title: "SaaS Product Dev",
      description: "End-to-end engineering of subscription-based software platforms, from secure backends to polished frontends.",
      icon: Layers
    },
    {
      title: "API & Cloud Integration",
      description: "Developing robust Flask-based APIs to ensure seamless communication between your data and software.",
      icon: CloudLightning
    },
    {
      title: "Experience Design (UX/UI)",
      description: "Crafting intuitive, user-centric interfaces that drive engagement and convert visitors into customers.",
      icon: Palette
    },
    {
      title: "Custom MVP Development",
      description: "Rapidly turning startup ideas into working prototypes (Minimum Viable Products) to validate markets fast.",
      icon: Rocket
    },
    {
      title: "Data Analytics & Insights",
      description: "Transforming raw business data into visual dashboards and actionable predictions using predictive models.",
      icon: BarChart3
    }
  ],
 // Inside src/lib/data.ts inside the 'projects' array:
projects: [
  {
    title: "AI Chatbot Assistant",
    tags: ["Python", "NLP", "Flask"],
    description: "An intelligent conversational agent designed to automate customer support.",
    color: "from-blue-500 to-cyan-400", // <--- ADD THIS
  },
  {
    title: "Vision Control System",
    tags: ["OpenCV", "Python", "AI"],
    description: "A gesture-recognition system that allows users to control system settings.",
    color: "from-purple-500 to-pink-500", // <--- ADD THIS
  },
  {
    title: "Smart Dashboard",
    tags: ["Next.js", "Tailwind", "React"],
    description: "A real-time analytics dashboard with dynamic data visualization.",
    color: "from-emerald-500 to-teal-400", // <--- ADD THIS
  },
],
};