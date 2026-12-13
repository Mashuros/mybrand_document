export type ResumeItem = {
  title: string;
  organization?: string;
  date?: string;
  description?: string;
};

export type ResumeProfile = {
  overview: string | null;
  education: ResumeItem[];
  experience: ResumeItem[];
  skills: string[];
  achievements: ResumeItem[];
};

export const resumeProfile: ResumeProfile = {
  overview: null,
  education: [],
  experience: [],
  skills: [],
  achievements: [],
};
