import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string; // URL
  contact?: string;
  social?: string;
}

export interface Testimonial {
  text: string;
  author: string;
  type: string;
}

export interface Project {
  title: string;
  category: string;
  image: string;
}