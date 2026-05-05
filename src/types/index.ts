export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  span?: "col" | "row" | "feature";
  link?: string;
  year: string;
  status: "live" | "wip" | "archived";
}

export interface Job {
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
  current?: boolean;
}

export interface Technology {
  name: string;
  category: "core" | "tooling" | "backend" | "design";
  proficiency: number;
}
