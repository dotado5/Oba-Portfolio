export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface OtherProject {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface AboutItem {
  label: string;
  content: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectDetail {
  id: string;
  title: string;
  category: string;
  heroImage: string;
  heroAccent: string;
  client: string;
  duration: string;
  roles: string[];
  introduction: string;
  challenges: string;
  process: string;
  outcome: string;
  keyTakeaway?: {
    intro?: string;
    bullets?: string[];
    conclusion?: string;
  };
  hifiImages: string[][];
  relatedProjects: string[];
}
