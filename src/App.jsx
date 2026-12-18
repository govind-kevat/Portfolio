import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Sparkles,
  Code2,
  Database,
  Layers,
  Terminal,
  ExternalLink,
  CheckCircle2,
  Award,
  Calendar,
  Send,
  ChevronUp,
  Cpu,
  ShieldCheck,
  Leaf,
  BrainCircuit,
  ListTodo,
  Building2,
  FileText,
  Copy,
  Check,
  Globe,
} from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";

// ==========================================
// EDITABLE PERSONAL DATA & PLACEHOLDERS
// Update these values with your real links!
// ==========================================
const PROFILE = {
  name: "Govind Kevat",
  logo: "GK.dev",
  title: "Aspiring Software Developer | Java & Python Developer",
  location: "Bhopal, Madhya Pradesh, India",
  shortLocation: "Bhopal, India",
  education: "MCA",
  experience: "Fresher",
  availability: "Open to Internships & Entry-Level Opportunities",
  email: "your.email@example.com",
  linkedin: "https://linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
  resumeUrl: "#resume-placeholder",
};

const TYPING_ROLES = [
  "Java Developer",
  "Python Programmer",
  "Software Developer",
  "Tech Enthusiast",
];

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    icon: Code2,
    accent: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-300",
    glow: "group-hover:shadow-[0_0_30px_rgba(34,211,238,0.18)]",
    description: "Strong foundation in writing clean, structured, and maintainable code.",
    skills: [
      { name: "Java", tag: "Core & OOP" },
      { name: "Python", tag: "Scripting & AI" },
      { name: "SQL", tag: "Queries & RDBMS" },
    ],
  },
  {
    title: "Core Concepts",
    icon: Cpu,
    accent: "from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-300",
    glow: "group-hover:shadow-[0_0_30px_rgba(129,140,248,0.18)]",
    description: "Computer science fundamentals driving reliable software architecture.",
    skills: [
      { name: "Object-Oriented Programming", tag: "Design" },
      { name: "Data Structures", tag: "Problem Solving" },
      { name: "DBMS", tag: "Normalization" },
      { name: "Exception Handling", tag: "Resilience" },
    ],
  },
  {
    title: "Technologies",
    icon: Layers,
    accent: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-300",
    glow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.18)]",
    description: "Frameworks, persistence tools, and workflows used in real projects.",
    skills: [
      { name: "Java AWT and Swing", tag: "Desktop UI" },
      { name: "JDBC", tag: "Connectivity" },
      { name: "MySQL", tag: "Database" },
      { name: "Git and GitHub", tag: "Version Control" },
    ],
  },
];

const PROJECTS = [
  {
    id: "ecoscore",
    title: "EcoScore – Carbon Footprint Calculator",
    category: "Desktop Application",
    description:
        "A desktop application developed using Java, AWT, Swing, JDBC, and MySQL that helps users calculate and understand their carbon footprint while providing personalized suggestions for environmentally responsible habits.",
    tech: ["Java", "AWT & Swing", "JDBC", "MySQL"],
    github: "https://github.com/your-username/ecoscore",
    theme: "emerald",
    previewType: "ecoscore",
  },
  {
    id: "mindmate",
    title: "MindMate – Mental Wellness Companion",
    category: "Conversational AI",
    description:
        "A Python-based conversational AI application exploring Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and modern AI technologies to provide an interactive mental wellness companion experience.",
    tech: ["Python", "LLMs", "RAG", "AI"],
    github: "https://github.com/your-username/mindmate",
    theme: "indigo",
    previewType: "mindmate",
  },
  {
    id: "jobportal",
    title: "JobPortal",
    category: "Full-Stack Java App",
    description:
        "A structured job portal application built with Java, Maven, JDBC, and MySQL supporting both job seeker and recruiter workflows, including posting listings, browsing openings, and managing applications.",
    tech: ["Java", "Maven", "JDBC", "MySQL"],
    github: "https://github.com/your-username/jobportal",
    theme: "cyan",
    previewType: "jobportal",
  },
  {
    id: "todolist",
    title: "TodoList",
    category: "Productivity Tool",
    description:
        "A clean and intuitive task management application designed to organize daily activities, track pending and completed items, and improve personal workflow efficiency.",
    tech: ["Task Management", "UI/UX", "CRUD Logic"],
    github: "https://github.com/your-username/todolist",
    theme: "violet",
    previewType: "todolist",
  },
];

const EXPERIENCE = [
  {
    role: "Digital Marketing Internship",
    organization: "Cybrom Technology",
    type: "Internship",
    description:
        "Gained hands-on exposure to digital marketing fundamentals, campaign coordination, and online audience engagement strategies while collaborating in a professional team environment.",
    highlights: ["Digital Strategy", "Team Collaboration", "Practical Exposure"],
  },
  {
    role: "AI Learning & Project Development",
    organization: "BidaTech",
    type: "Learning & Projects",
    description:
        "Engaged in AI-focused learning and hands-on project development, exploring modern artificial intelligence concepts, Python tooling, and practical application building.",
    highlights: ["AI Exploration", "Project Development", "Python"],
  },
];

const CERTIFICATIONS = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    icon: ShieldCheck,
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    title: "Certificate Program in Prompt Engineering and ChatGPT",
    issuer: "Professional Certification",
    icon: Sparkles,
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
];

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "LNCT College, Bhopal",
    status: "Postgraduate",
    description:
        "Focused on software engineering, object-oriented programming, database management systems, data structures, and practical application development.",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Rajiv Gandhi College, Bhopal",
    status: "Undergraduate",
    description:
        "Built a strong foundation in computer science fundamentals, programming logic, algorithms, and relational databases.",
  },
];

// ==========================================
// CUSTOM PROJECT UI MOCKUPS (No broken URLs)
// ==========================================
const ProjectPreview = ({ type }) => {
  if (type === "ecoscore") {
    return (
        <div className="relative h-52 w-full overflow-hidden rounded-xl border border-emerald-500/20 bg-gradient-to-br from-[#071a14] via-[#091512] to-[#050508] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="font-mono text-[10px] text-emerald-300/80 flex items-center gap-1">
            <Leaf className="h-3 w-3" /> EcoScore.jar
          </span>
          </div>
          <div className="grid grid-cols-3 gap-3 my-auto">
            <div className="col-span-1 flex flex-col items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3">
              <div className="h-12 w-12 rounded-full border-4 border-emerald-400/30 border-t-emerald-400 flex items-center justify-center">
                <Leaf className="h-5 w-5 text-emerald-300" />
              </div>
              <span className="mt-2 font-mono text-[10px] text-emerald-200">Eco Index</span>
            </div>
            <div className="col-span-2 flex flex-col justify-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] p-3">
              <div className="h-2 w-24 rounded bg-emerald-400/40" />
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-white/10 overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-emerald-500 to-teal-400" />
                </div>
                <div className="h-2 w-full rounded bg-white/10 overflow-hidden">
                  <div className="h-full w-1/2 bg-gradient-to-r from-cyan-500 to-emerald-400" />
                </div>
                <div className="h-2 w-full rounded bg-white/10 overflow-hidden">
                  <div className="h-full w-2/3 bg-gradient-to-r from-emerald-400 to-lime-400" />
                </div>
              </div>
              <span className="font-mono text-[9px] text-zinc-400">Personalized eco tips generated</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span>Java Swing UI</span>
            <span className="text-emerald-400">MySQL Connected</span>
          </div>
        </div>
    );
  }

  if (type === "mindmate") {
    return (
        <div className="relative h-52 w-full overflow-hidden rounded-xl border border-indigo-500/20 bg-gradient-to-br from-[#0e0c24] via-[#090916] to-[#050508] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-4 w-4 text-indigo-400" />
              <span className="font-mono text-[11px] text-indigo-200">MindMate AI</span>
            </div>
            <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 font-mono text-[9px] text-indigo-300 border border-indigo-500/30">
            RAG + LLM
          </span>
          </div>
          <div className="space-y-2.5 my-auto py-1">
            <div className="ml-auto max-w-[78%] rounded-xl rounded-tr-sm bg-indigo-500/20 border border-indigo-400/20 px-3 py-2 text-[11px] text-indigo-100">
              Feeling a bit overwhelmed before exams...
            </div>
            <div className="mr-auto max-w-[85%] rounded-xl rounded-tl-sm bg-white/[0.06] border border-white/10 px-3 py-2 text-[11px] text-zinc-200 flex items-start gap-2">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <span>Take a slow breath. Let's break your study plan into calm, manageable steps.</span>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            <span className="font-mono text-[10px] text-zinc-500">Type your thoughts to MindMate...</span>
          </div>
        </div>
    );
  }

  if (type === "jobportal") {
    return (
        <div className="relative h-52 w-full overflow-hidden rounded-xl border border-cyan-500/20 bg-gradient-to-br from-[#07161e] via-[#070f15] to-[#050508] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-cyan-400" />
              <span className="font-mono text-[11px] text-cyan-200">JobPortal Dashboard</span>
            </div>
            <span className="font-mono text-[9px] text-zinc-400">Maven • JDBC</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto">
            <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 p-2.5">
              <div className="font-mono text-[9px] uppercase tracking-wider text-cyan-300">Job Seeker</div>
              <div className="mt-1.5 space-y-1.5">
                <div className="h-2 w-3/4 rounded bg-white/20" />
                <div className="h-1.5 w-full rounded bg-white/10" />
                <div className="mt-2 inline-block rounded bg-cyan-500/30 px-1.5 py-0.5 font-mono text-[8px] text-cyan-100">
                  Apply Role
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
              <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-300">Recruiter</div>
              <div className="mt-1.5 space-y-1.5">
                <div className="h-2 w-2/3 rounded bg-white/20" />
                <div className="h-1.5 w-full rounded bg-white/10" />
                <div className="mt-2 inline-block rounded bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-zinc-200">
                  Post Opening
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span>Dual-Role Workflow</span>
            <span className="text-cyan-400">MySQL Persistence</span>
          </div>
        </div>
    );
  }

  return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-violet-500/20 bg-gradient-to-br from-[#140e24] via-[#0c0916] to-[#050508] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <ListTodo className="h-4 w-4 text-violet-400" />
            <span className="font-mono text-[11px] text-violet-200">TodoList App</span>
          </div>
          <span className="font-mono text-[9px] text-violet-300/80">Daily Planner</span>
        </div>
        <div className="space-y-2 my-auto">
          {[
            { text: "Review Java OOP concepts", done: true },
            { text: "Practice SQL joins & queries", done: true },
            { text: "Update portfolio project README", done: false },
          ].map((item, idx) => (
              <div
                  key={idx}
                  className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2"
              >
                <div
                    className={`h-4 w-4 rounded flex items-center justify-center border ${
                        item.done
                            ? "bg-violet-500/30 border-violet-400 text-violet-200"
                            : "border-zinc-600"
                    }`}
                >
                  {item.done && <Check className="h-2.5 w-2.5" />}
                </div>
                <span
                    className={`text-[11px] ${
                        item.done ? "text-zinc-500 line-through" : "text-zinc-200"
                    }`}
                >
              {item.text}
            </span>
              </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
          <span>Clean Task Organization</span>
          <span className="text-violet-400">Active View</span>
        </div>
      </div>
  );
};

// ==========================================
// ANIMATED TYPING COMPONENT
// ==========================================
const TypingRole = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = TYPING_ROLES[roleIndex];
    const timeout = setTimeout(
        () => {
          if (!isDeleting) {
            setDisplayText(currentRole.substring(0, displayText.length + 1));
            if (displayText.length + 1 === currentRole.length) {
              setTimeout(() => setIsDeleting(true), 1500);
            }
          } else {
            setDisplayText(currentRole.substring(0, displayText.length - 1));
            if (displayText.length === 0) {
              setIsDeleting(false);
              setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
            }
          }
        },
        isDeleting ? 45 : 85
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
      <span className="font-mono text-cyan-400 inline-flex items-center">
      <span>{displayText}</span>
      <span className="ml-0.5 inline-block h-5 w-[2px] bg-cyan-400 animate-pulse" />
    </span>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      errors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) errors.subject = "Please enter a subject.";
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = "Please enter a message (at least 10 characters).";
    }
    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    setFormSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const sectionFade = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  return (
      <div className="min-h-screen bg-[#050508] text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200 scroll-smooth relative overflow-x-clip">
        {/* Subtle Ambient Background Gradients & Dot Matrix */}
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-indigo-600/15 blur-[130px]" />
          <div className="absolute top-1/3 -right-32 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="absolute bottom-0 left-10 h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-[120px]" />
          <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
          />
        </div>

        {/* ==========================================
          1. NAVBAR
      ========================================== */}
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-[#09090b]/80 backdrop-blur-xl border-b border-white/10 py-3"
                    : "bg-transparent py-5"
            }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
            <a
                href="#hero"
                className="font-mono text-lg font-bold tracking-tight text-white flex items-center gap-1.5 group"
            >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-extrabold text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              GK
            </span>
              <span>
              GK<span className="text-cyan-400">.dev</span>
            </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 backdrop-blur-md">
              {NAV_LINKS.map((link) => (
                  <a
                      key={link.href}
                      href={link.href}
                      className="rounded-full px-3.5 py-1.5 text-sm text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    {link.label}
                  </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <button
                  onClick={() => setResumeModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-200 hover:bg-indigo-500/20 hover:border-indigo-400 transition-all"
              >
                <FileText className="h-4 w-4" />
                Resume
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className="md:hidden inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-200 hover:bg-white/10"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile Drawer Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden overflow-hidden border-b border-white/10 bg-[#09090b]/95 backdrop-blur-2xl"
                >
                  <div className="flex flex-col space-y-1 px-6 py-4">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                        >
                          {link.label}
                        </a>
                    ))}
                    <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setResumeModalOpen(true);
                        }}
                        className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume
                    </button>
                  </div>
                </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="relative z-10">
          {/* ==========================================
            2. HERO SECTION
        ========================================== */}
          <section
              id="hero"
              className="relative flex min-h-screen items-center pt-28 pb-16 px-6"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Content */}
              <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="lg:col-span-7 space-y-6"
              >
                {/* Status Badge */}
                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                  Available for Internships &amp; Entry-Level Roles
                </div>

                <div className="space-y-3">
                  <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                    Hi, I'm{" "}
                    <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                    Govind Kevat.
                  </span>
                  </h1>
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-200 sm:text-3xl lg:text-4xl">
                    Building Digital Experiences Through Code.
                  </h2>
                </div>

                {/* Animated Typing Text */}
                <div className="flex items-center gap-2 text-lg sm:text-xl text-zinc-400">
                  <Terminal className="h-5 w-5 text-cyan-400 shrink-0" />
                  <span>I am a</span>
                  <TypingRole />
                </div>

                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-400">
                  Aspiring Software Developer passionate about Java, Python, and
                  creating practical technology solutions. Currently pursuing MCA
                  at LNCT College, Bhopal.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                      href="#projects"
                      className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-400 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:shadow-cyan-500/25 transition-all hover:-translate-y-0.5"
                  >
                    Explore My Work
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <button
                      onClick={() => setResumeModalOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/10 hover:border-white/25 transition-all hover:-translate-y-0.5"
                  >
                    <Download className="h-4 w-4 text-cyan-400" />
                    Download Resume
                  </button>
                </div>
              </motion.div>

              {/* Right Visual: 3D-style Floating Code Terminal & Orbital Badges */}
              <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
                  className="lg:col-span-5 relative flex items-center justify-center"
              >
                {/* Orbital Rings */}
                <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                  <div className="absolute inset-4 rounded-full border border-indigo-500/20 animate-[spin_28s_linear_infinite]" />
                  <div className="absolute inset-10 rounded-full border border-dashed border-cyan-500/20 animate-[spin_22s_linear_infinite_reverse]" />

                  {/* Floating Stack Pills */}
                  <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -top-1 left-10 z-20 rounded-xl border border-cyan-500/30 bg-[#09090b]/90 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-300 shadow-lg backdrop-blur-md"
                  >
                    ☕ Java
                  </motion.div>
                  <motion.div
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="absolute top-12 -right-2 z-20 rounded-xl border border-indigo-500/30 bg-[#09090b]/90 px-3 py-1.5 font-mono text-xs font-semibold text-indigo-300 shadow-lg backdrop-blur-md"
                  >
                    🐍 Python
                  </motion.div>
                  <motion.div
                      animate={{ y: [0, -7, 0] }}
                      transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                      className="absolute bottom-10 -left-2 z-20 rounded-xl border border-emerald-500/30 bg-[#09090b]/90 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-300 shadow-lg backdrop-blur-md"
                  >
                    🗄️ SQL
                  </motion.div>
                  <motion.div
                      animate={{ y: [0, 7, 0] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                      className="absolute -bottom-1 right-10 z-20 rounded-xl border border-white/20 bg-[#09090b]/90 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-200 shadow-lg backdrop-blur-md"
                  >
                    ⚡ Git
                  </motion.div>

                  {/* Glassmorphic Code Terminal Card */}
                  <div className="relative z-10 w-full rounded-2xl border border-white/15 bg-[#09090b]/85 p-5 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl">
                    <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                        <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                        <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="font-mono text-xs text-zinc-400">Developer.java</span>
                    </div>
                    <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-zinc-300 overflow-x-auto">
                    <code>
                      <span className="text-indigo-400">public class</span>{" "}
                      <span className="text-cyan-300">Developer</span> {"{\n"}
                      {"  "}String name ={" "}
                      <span className="text-emerald-300">"Govind Kevat"</span>;{"\n"}
                      {"  "}String degree ={" "}
                      <span className="text-emerald-300">"MCA @ LNCT Bhopal"</span>;{"\n"}
                      {"  "}String[] stack = {"{"}
                      <span className="text-emerald-300">"Java"</span>,{" "}
                      <span className="text-emerald-300">"Python"</span>,{" "}
                      <span className="text-emerald-300">"SQL"</span>
                      {"};\n\n"}
                      {"  "}
                      <span className="text-indigo-400">boolean</span> openToWork ={" "}
                      <span className="text-cyan-300">true</span>;{"\n"}
                      {"}"}
                    </code>
                  </pre>
                    <div className="mt-4 flex items-center justify-between rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 font-mono text-[11px] text-emerald-300">
                      <span>● Ready to build real-world apps</span>
                      <span className="text-zinc-400">v1.0</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ==========================================
            3. ABOUT ME SECTION
        ========================================== */}
          <section id="about" className="py-24 px-6">
            <motion.div {...sectionFade} className="mx-auto max-w-7xl">
              <div className="mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                01 / About Me
              </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Turning curiosity into practical software.
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
                {/* Narrative */}
                <div className="lg:col-span-7 space-y-5 text-zinc-400 text-base sm:text-lg leading-relaxed rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm">
                  <p>
                    I am an enthusiastic <strong className="text-white font-semibold">MCA student</strong> at{" "}
                    <strong className="text-zinc-200 font-medium">LNCT College, Bhopal</strong> and a{" "}
                    <strong className="text-zinc-200 font-medium">B.Sc. Computer Science</strong> graduate,
                    passionate about programming, problem-solving, and building practical software applications.
                  </p>
                  <p>
                    I have hands-on experience working with <span className="text-cyan-300">Java</span>,{" "}
                    <span className="text-indigo-300">Python</span>,{" "}
                    <span className="text-emerald-300">SQL</span>, and object-oriented programming. I enjoy
                    breaking down complex requirements, writing clean code, and transforming ideas into useful
                    desktop and AI-assisted applications.
                  </p>
                  <p>
                    As a fresher, I am continuously learning modern technologies, strengthening my core
                    computer science fundamentals, and preparing to contribute meaningfully to real-world
                    software development teams.
                  </p>
                </div>

                {/* Interactive Profile Card */}
                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] p-6 sm:p-8 backdrop-blur-md shadow-xl">
                  <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-xl font-bold text-white shadow-lg">
                      GK
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{PROFILE.name}</h3>
                      <p className="text-xs font-mono text-cyan-400">Aspiring Software Developer</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    {[
                      { icon: MapPin, label: "Location", value: PROFILE.shortLocation },
                      { icon: GraduationCap, label: "Education", value: PROFILE.education },
                      { icon: Briefcase, label: "Experience", value: PROFILE.experience },
                      { icon: Sparkles, label: "Availability", value: PROFILE.availability, highlight: true },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="flex items-start gap-3.5 rounded-xl border border-white/5 bg-white/[0.02] p-3 hover:border-white/15 transition-colors"
                        >
                          <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-300 border border-indigo-500/20">
                            <item.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-xs font-mono text-zinc-500">{item.label}</p>
                            <p
                                className={`text-sm font-medium ${
                                    item.highlight ? "text-emerald-300" : "text-zinc-200"
                                }`}
                            >
                              {item.value}
                            </p>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ==========================================
            4. TECHNICAL SKILLS
        ========================================== */}
          <section id="skills" className="py-24 px-6">
            <motion.div {...sectionFade} className="mx-auto max-w-7xl">
              <div className="mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                02 / Technical Skills
              </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Tools &amp; fundamentals I work with.
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {SKILL_CATEGORIES.map((category, idx) => {
                  const Icon = category.icon;
                  return (
                      <motion.div
                          key={category.title}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: idx * 0.1 }}
                          className={`group rounded-2xl border border-white/10 bg-[#09090b]/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:-translate-y-1 ${category.glow}`}
                      >
                        <div
                            className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br ${category.accent}`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="mt-5 text-xl font-bold text-white">{category.title}</h3>
                        <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                          {category.description}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2.5">
                          {category.skills.map((skill) => (
                              <div
                                  key={skill.name}
                                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-200 hover:border-white/25 hover:bg-white/[0.07] transition-all"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                                <span className="font-medium">{skill.name}</span>
                              </div>
                          ))}
                        </div>
                      </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </section>

          {/* ==========================================
            5. FEATURED PROJECTS
        ========================================== */}
          <section id="projects" className="py-24 px-6">
            <motion.div {...sectionFade} className="mx-auto max-w-7xl">
              <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                  03 / Featured Projects
                </span>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Selected software I have built.
                  </h2>
                </div>
                <p className="font-mono text-xs text-zinc-500">
                  * Placeholder GitHub links — update inside App.jsx
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {PROJECTS.map((project, idx) => (
                    <motion.article
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.08 }}
                        className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#09090b]/80 p-5 sm:p-6 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-white/[0.03]"
                    >
                      <div>
                        <ProjectPreview type={project.previewType} />

                        <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                        {project.category}
                      </span>
                        </div>

                        <h3 className="mt-2 text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                              <span
                                  key={t}
                                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                              >
                          {t}
                        </span>
                          ))}
                        </div>

                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15 hover:border-white/30 transition-all"
                        >
                          <Github className="h-3.5 w-3.5" />
                          View Source
                          <ExternalLink className="h-3 w-3 opacity-70" />
                        </a>
                      </div>
                    </motion.article>
                ))}
              </div>
            </motion.div>
          </section>

          {/* ==========================================
            6. EXPERIENCE & CERTIFICATIONS
        ========================================== */}
          <section id="experience" className="py-24 px-6">
            <motion.div {...sectionFade} className="mx-auto max-w-7xl">
              <div className="mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                04 / Experience &amp; Certifications
              </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Hands-on learning &amp; credentials.
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Experience Timeline */}
                <div className="lg:col-span-7">
                  <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
                    <Briefcase className="h-5 w-5 text-indigo-400" />
                    Experience
                  </h3>
                  <div className="relative space-y-6 border-l border-white/10 pl-6 ml-2">
                    {EXPERIENCE.map((exp, idx) => (
                        <div
                            key={idx}
                            className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 hover:border-white/20 transition-all"
                        >
                          <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#050508] bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.8)]" />
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                            <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                          {exp.type}
                        </span>
                          </div>
                          <p className="mt-1 text-sm font-medium text-cyan-400">{exp.organization}</p>
                          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{exp.description}</p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {exp.highlights.map((h) => (
                                <span
                                    key={h}
                                    className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-zinc-300 border border-white/5"
                                >
                            {h}
                          </span>
                            ))}
                          </div>
                        </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="lg:col-span-5">
                  <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
                    <Award className="h-5 w-5 text-emerald-400" />
                    Certifications
                  </h3>
                  <div className="space-y-4">
                    {CERTIFICATIONS.map((cert, idx) => {
                      const Icon = cert.icon;
                      return (
                          <div
                              key={idx}
                              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-all"
                          >
                            <div className={`rounded-xl border p-3 shrink-0 ${cert.accent}`}>
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white leading-snug">{cert.title}</h4>
                              <p className="mt-1 text-xs font-mono text-zinc-400">{cert.issuer}</p>
                            </div>
                          </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ==========================================
            7. EDUCATION
        ========================================== */}
          <section id="education" className="py-24 px-6">
            <motion.div {...sectionFade} className="mx-auto max-w-7xl">
              <div className="mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                05 / Education
              </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Academic journey.
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {EDUCATION.map((edu, idx) => (
                    <div
                        key={idx}
                        className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6 sm:p-8 hover:border-cyan-500/30 transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-300">
                      {edu.status}
                    </span>
                      </div>
                      <h3 className="mt-5 text-xl font-bold text-white">{edu.degree}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-cyan-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.institution}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{edu.description}</p>
                    </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* ==========================================
            8. CONTACT SECTION
        ========================================== */}
          <section id="contact" className="py-24 px-6">
            <motion.div {...sectionFade} className="mx-auto max-w-7xl">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Left Info */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                    06 / Contact
                  </span>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      Let's Build Something Great Together.
                    </h2>
                    <p className="mt-4 text-zinc-400 leading-relaxed">
                      I am open to internships, fresher opportunities, collaborations, and exciting
                      software development projects. Feel free to reach out!
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    {/* Email Card */}
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-white/20 transition-colors">
                      <div className="flex items-center gap-3.5">
                        <div className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400 border border-cyan-500/20">
                          <Mail className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-mono text-zinc-500">Email</p>
                          <a
                              href={`mailto:${PROFILE.email}`}
                              className="text-sm font-medium text-white hover:text-cyan-300"
                          >
                            {PROFILE.email}
                          </a>
                        </div>
                      </div>
                      <button
                          onClick={handleCopyEmail}
                          aria-label="Copy Email"
                          className="rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        {copiedEmail ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                        ) : (
                            <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    {/* LinkedIn Card */}
                    <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-indigo-500/40 transition-colors group"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="rounded-lg bg-indigo-500/10 p-2.5 text-indigo-400 border border-indigo-500/20">
                          <Linkedin className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-mono text-zinc-500">LinkedIn</p>
                          <p className="text-sm font-medium text-white group-hover:text-indigo-300">
                            linkedin.com/in/your-profile
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-zinc-500 group-hover:text-indigo-300" />
                    </a>

                    {/* GitHub Card */}
                    <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-emerald-500/40 transition-colors group"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="rounded-lg bg-emerald-500/10 p-2.5 text-emerald-400 border border-emerald-500/20">
                          <Github className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-mono text-zinc-500">GitHub</p>
                          <p className="text-sm font-medium text-white group-hover:text-emerald-300">
                            github.com/your-username
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-zinc-500 group-hover:text-emerald-300" />
                    </a>
                  </div>
                </div>

                {/* Right Form */}
                <div className="lg:col-span-7">
                  <div className="rounded-2xl border border-white/10 bg-[#09090b]/85 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
                    <AnimatePresence mode="wait">
                      {formSubmitted ? (
                          <motion.div
                              key="success"
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex flex-col items-center justify-center py-12 text-center"
                          >
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 mb-4">
                              <CheckCircle2 className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                            <p className="mt-2 max-w-md text-sm text-zinc-400">
                              Thank you for reaching out. This is a client-side demo confirmation—feel
                              free to email me directly at{" "}
                              <span className="text-cyan-300">{PROFILE.email}</span>.
                            </p>
                            <button
                                onClick={() => setFormSubmitted(false)}
                                className="mt-6 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                            >
                              Send Another Message
                            </button>
                          </motion.div>
                      ) : (
                          <motion.form
                              key="form"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              onSubmit={handleFormSubmit}
                              className="space-y-5"
                              noValidate
                          >
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                              <div>
                                <label className="mb-1.5 block text-xs font-mono text-zinc-400">
                                  Your Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-cyan-500/60 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
                                />
                                {formErrors.name && (
                                    <p className="mt-1 text-xs text-rose-400">{formErrors.name}</p>
                                )}
                              </div>
                              <div>
                                <label className="mb-1.5 block text-xs font-mono text-zinc-400">
                                  Email Address
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-cyan-500/60 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
                                />
                                {formErrors.email && (
                                    <p className="mt-1 text-xs text-rose-400">{formErrors.email}</p>
                                )}
                              </div>
                            </div>

                            <div>
                              <label className="mb-1.5 block text-xs font-mono text-zinc-400">
                                Subject
                              </label>
                              <input
                                  type="text"
                                  value={formData.subject}
                                  onChange={(e) =>
                                      setFormData({ ...formData, subject: e.target.value })
                                  }
                                  placeholder="Internship opportunity / Project collaboration"
                                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-cyan-500/60 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
                              />
                              {formErrors.subject && (
                                  <p className="mt-1 text-xs text-rose-400">{formErrors.subject}</p>
                              )}
                            </div>

                            <div>
                              <label className="mb-1.5 block text-xs font-mono text-zinc-400">
                                Message
                              </label>
                              <textarea
                                  rows={4}
                                  value={formData.message}
                                  onChange={(e) =>
                                      setFormData({ ...formData, message: e.target.value })
                                  }
                                  placeholder="Write your message here..."
                                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-cyan-500/60 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
                              />
                              {formErrors.message && (
                                  <p className="mt-1 text-xs text-rose-400">{formErrors.message}</p>
                              )}
                            </div>

                            <button
                                type="submit"
                                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all"
                            >
                              <Send className="h-4 w-4" />
                              Send Message
                            </button>
                          </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        {/* ==========================================
          9. FOOTER
      ========================================== */}
        <footer className="relative z-10 border-t border-white/10 bg-[#050508]/90 py-10 px-6">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-sm font-semibold text-white">
                Govind Kevat <span className="text-zinc-600">|</span>{" "}
                <span className="text-cyan-400">Aspiring Software Developer</span>
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                "Designed with passion and built with code."
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-400">
              {NAV_LINKS.slice(0, 4).map((link) => (
                  <a
                      key={link.href}
                      href={link.href}
                      className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-zinc-400 hover:text-white hover:border-white/25 transition-all"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-zinc-400 hover:text-white hover:border-white/25 transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-zinc-400 hover:text-white hover:border-white/25 transition-all"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                  href="#hero"
                  aria-label="Back to top"
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
              >
                <ChevronUp className="h-4 w-4" />
              </a>
            </div>
          </div>
        </footer>

        {/* ==========================================
          RESUME PREVIEW MODAL
      ========================================== */}
        <AnimatePresence>
          {resumeModalOpen && (
              <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setResumeModalOpen(false)}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              >
                <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.94, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#09090b] p-6 sm:p-7 shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">Resume Preview</h3>
                      <p className="text-xs font-mono text-zinc-400 mt-0.5">
                        Govind_Kevat_Resume.pdf (Placeholder)
                      </p>
                    </div>
                    <button
                        onClick={() => setResumeModalOpen(false)}
                        className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-400 hover:text-white"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-zinc-300">
                    <p>
                      <strong className="text-white">Name:</strong> {PROFILE.name}
                    </p>
                    <p>
                      <strong className="text-white">Location:</strong> {PROFILE.location}
                    </p>
                    <p>
                      <strong className="text-white">Education:</strong> MCA (LNCT College, Bhopal) &amp;
                      B.Sc. CS (Rajiv Gandhi College, Bhopal)
                    </p>
                    <p>
                      <strong className="text-white">Core Stack:</strong> Java, Python, SQL, OOP, Data
                      Structures, DBMS, Swing, JDBC, MySQL, Git
                    </p>
                    <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-xs text-amber-200">
                      Tip: Replace <code className="font-mono">resumeUrl</code> in{" "}
                      <code className="font-mono">App.jsx</code> with your hosted PDF resume link to
                      enable instant downloading.
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-end gap-3">
                    <button
                        onClick={() => setResumeModalOpen(false)}
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-white/10"
                    >
                      Close
                    </button>
                    <a
                        href={PROFILE.resumeUrl}
                        onClick={(e) => {
                          if (PROFILE.resumeUrl === "#resume-placeholder") {
                            e.preventDefault();
                            setResumeModalOpen(false);
                          }
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
                    >
                      <Download className="h-4 w-4" />
                      Okay, Got It
                    </a>
                  </div>
                </motion.div>
              </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
}
