/**
 * =============================================================================
 * SITE CONFIG — THE SINGLE SOURCE OF TRUTH
 * =============================================================================
 * Everything a non-programmer would want to change lives in this file:
 * society name, tagline, images, social links, application link, contact
 * email, department copy, rules, FAQ, and timeline steps.
 *
 * To rebrand or update content, edit ONLY this file.
 * =============================================================================
 */

import type {
  Department,
  WhyJoinCard,
  TimelineStep,
  Rule,
  FAQItem,
  SocialLink,
} from "@/types";

export const siteConfig = {
  name: "G.R.I.D",
  fullName: "Group of Research and Innovative Development",
  tagline: "Build Beyond the Classroom.",
  subheading:
    "Join G.R.I.D and work on real projects, research, software, innovation, and technology alongside passionate students.",
  description:
    "G.R.I.D (Group of Research and Innovative Development) is a student-driven technology society where students collaborate, innovate, learn, and build practical projects that go beyond university coursework.",
  url: "https://grid-society.vercel.app",
  contactEmail: "hub.grid.innovation@gmail.com",
  location: "PNEC, National University of Sciences & Technology, Karachi",
  copyrightYear: new Date().getFullYear(),
};

/**
 * IMAGES
 * Replace any of these paths/URLs to swap imagery site-wide.
 * Local images should live in /public and be referenced as "/filename.ext".
 */
export const images = {
  logo: "/logo.svg",
  logoDark: "/logo.svg",
  favicon: "/favicon.ico",
  ogImage: "/og-image.svg",
  hero: "/hero-bg.svg",
  departments: {
    software: "/departments/software.svg",
    marketing: "/departments/marketing.svg",
    research: "/departments/research.svg",
    recruitment: "/departments/recruitment.svg",
  },
};

/**
 * APPLICATION LINK
 * The official G.R.I.D Google Form.
 */
export const applicationLink =
  "https://docs.google.com/forms/d/e/1FAIpQLSefQaAKgJsqX2DbgAxgLpJXbf08ulRoX6-W_OgdR7zJ8k1Zqg/viewform?usp=header";

/** Embed-friendly version of the same form (used for the responsive iframe). */
export const applicationEmbedLink =
  "https://docs.google.com/forms/d/e/1FAIpQLSefQaAKgJsqX2DbgAxgLpJXbf08ulRoX6-W_OgdR7zJ8k1Zqg/viewform?embedded=true";

/**
 * SOCIAL LINKS
 * Update URLs here — the footer and any other social icons read from this list.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    name: "Instagram",
    url: "https://instagram.com/hub.grid",
    icon: "Instagram",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://linkedin.com/company/grid-society",
    icon: "Linkedin",
  },
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/grid-society",
    icon: "Github",
  },
  {
    id: "email",
    name: "Email",
    url: `mailto:${siteConfig.contactEmail}`,
    icon: "Mail",
  },
];

/**
 * WHY JOIN GRID — interactive hover cards
 */
export const whyJoinCards: WhyJoinCard[] = [
  {
    id: "skills",
    title: "Learn Practical Skills",
    description:
      "Go beyond theory with hands-on experience in real tools, frameworks, and workflows used in the industry.",
    icon: "GraduationCap",
  },
  {
    id: "projects",
    title: "Build Real Projects",
    description:
      "Ship working software, not just assignments — apps, websites, and systems that actually get used.",
    icon: "Hammer",
  },
  {
    id: "research",
    title: "Research Emerging Technologies",
    description:
      "Explore AI, cybersecurity, robotics, and other frontier technologies through guided research.",
    icon: "FlaskConical",
  },
  {
    id: "collaborate",
    title: "Collaborate with Passionate Students",
    description:
      "Work alongside driven, curious peers who care about building things that matter.",
    icon: "Users",
  },
  {
    id: "leadership",
    title: "Leadership Opportunities",
    description:
      "Grow into team lead and board roles, mentor new members, and shape the society's direction.",
    icon: "Trophy",
  },
  {
    id: "networking",
    title: "Networking",
    description:
      "Connect with alumni, industry professionals, and like-minded builders across campus and beyond.",
    icon: "Network",
  },
];

/**
 * DEPARTMENTS
 */
export const departments: Department[] = [
  {
    id: "software",
    name: "Software Development",
    badge: "Mandatory",
    description:
      "Work on software projects, AI, web development, mobile applications, backend systems, automation, and technical innovation.",
    icon: "Code2",
    color: "indigo",
  },
  {
    id: "marketing",
    name: "Marketing & Communication",
    badge: "Optional",
    description:
      "Manage social media, branding, event promotion, photography, videography, design, outreach, and public relations.",
    icon: "Megaphone",
    color: "rose",
  },
  {
    id: "research",
    name: "Research & Development",
    badge: "Optional",
    description:
      "Explore emerging technologies, conduct technical research, write documentation, experiment with AI, cybersecurity, robotics, and innovative ideas.",
    icon: "Microscope",
    color: "emerald",
  },
  {
    id: "recruitment",
    name: "Recruitment & Training",
    badge: "Leadership",
    description:
      "Designed for senior members and team leads. Responsible for mentoring members, conducting interviews, organizing workshops, onboarding new recruits, and ensuring continuous growth.",
    icon: "UserCog",
    color: "amber",
  },
];

/**
 * HOW GRID WORKS — timeline
 */
export const timelineSteps: TimelineStep[] = [
  { id: "apply", title: "Apply", description: "Submit your application through the form." },
  { id: "interview", title: "Interview", description: "A short, friendly conversation with the team." },
  {
    id: "software",
    title: "Join Software Department",
    description: "Every member starts in the core Software Development team.",
  },
  {
    id: "optional",
    title: "Choose Optional Departments",
    description: "Add Marketing or Research & Development based on your interests.",
  },
  { id: "projects", title: "Work on Projects", description: "Contribute to real, ongoing society projects." },
  {
    id: "leadership",
    title: "Grow into Leadership",
    description: "Take on mentorship and leadership roles as you grow.",
  },
];

/**
 * SOCIETY RULES
 */
export const rules: Rule[] = [
  { id: "respectful", title: "Be respectful.", icon: "Heart" },
  { id: "active", title: "Stay active.", icon: "Zap" },
  { id: "professional", title: "Communicate professionally.", icon: "MessageCircle" },
  { id: "deadlines", title: "Meet deadlines.", icon: "Clock" },
  { id: "teammates", title: "Help your teammates.", icon: "HandHeart" },
  { id: "learn", title: "Be willing to learn.", icon: "BookOpen" },
  { id: "represent", title: "Represent GRID positively.", icon: "Sparkles" },
  { id: "honest", title: "Contribute to projects honestly.", icon: "ShieldCheck" },
];

/**
 * FAQ
 */
export const faqItems: FAQItem[] = [
  {
    id: "who",
    question: "Who can apply?",
    answer:
      "Any currently enrolled student who is curious, motivated, and willing to learn is welcome to apply — no matter your year or major.",
  },
  {
    id: "experience",
    question: "Do I need prior experience?",
    answer:
      "No. We value curiosity and willingness to learn over existing skills. Beginners are trained through onboarding and mentorship.",
  },
  {
    id: "mandatory",
    question: "Is Software mandatory?",
    answer:
      "Yes. Every member joins the Software Development department first, since it's the core of everything G.R.I.D builds.",
  },
  {
    id: "multiple",
    question: "Can I join multiple departments?",
    answer:
      "Absolutely. After joining Software, you can also opt into Marketing & Communication and/or Research & Development.",
  },
  {
    id: "time",
    question: "How much time is expected?",
    answer:
      "We ask for a few hours a week for meetings and project work. Time commitment scales with the projects and roles you take on.",
  },
];
