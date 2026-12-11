export interface Project {
  number: string;
  category: string;
  title: string;
  summary: string;
  outcomes: string[];
  tags: string[];
  tone: "rose" | "sand" | "lavender" | "mint";
  href?: string;
}

export interface Capability {
  title: string;
  detail: string;
}

export interface Experiment {
  number: string;
  title: string;
  description: string;
  status: "BUILT" | "IN PROGRESS" | "PLANNED";
  href: string;
}
