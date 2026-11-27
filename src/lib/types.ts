export interface NavItem {
  label: string;
  href: string;
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accent: string;
  capabilities: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  summary: string;
  category: "AI & Technology" | "Student Development" | "Problem Solving & Innovation" | "HR & Workplace" | "Projects & Events";
  author: string;
  role: string;
  publishedDate: string;
  readTime: string;
  featured?: boolean;
  content: string[];
  keyTakeaways: string[];
}

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone?: string;
  organization?: string;
  enquiryType: "AI Solutions" | "Student Training" | "HR Consulting" | "Partnership" | "Other";
  message: string;
  botField?: string; // Honeypot
}
