export interface Department {
  id: string;
  name: string;
  badge: "Mandatory" | "Optional" | "Leadership";
  description: string;
  icon: string; // lucide icon name
  color: string;
}

export interface WhyJoinCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TimelineStep {
  id: string;
  title: string;
  description: string;
}

export interface Rule {
  id: string;
  title: string;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}
