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
  overview: "Business Statistics student at the University of Economics Ho Chi Minh City (UEH), cohort K50, with a career interest in Data Analytics.",
  education: [
    {
      title: "Business Statistics",
      organization: "University of Economics Ho Chi Minh City (UEH)",
      date: "Sep 2024 – Expected graduation: Mar 2028",
      description: "Academic cohort K50 · GPA 3.41/4",
    },
  ],
  experience: [
    {
      title: "Census Enumerator (Investigator)",
      organization: "Ward-level Statistics Office, Sai Gon · Ho Chi Minh City",
      date: "Mar 2026 – May 2026",
      description: "Reviewed and classified declared information before entering it into the official reporting system, maintaining accuracy across records and meeting deadlines for repetitive verification tasks.",
    },
  ],
  skills: [
    "Attention to detail",
    "Information analysis and synthesis",
    "Microsoft Office Specialist (MOS)",
    "Excel",
    "SQL",
    "Power BI",
  ],
  achievements: [
    {
      title: "Quantitative Portfolio Optimization & Monte Carlo Stress-Testing",
      organization: "Academic project · Quantitative Researcher / Data Analyst",
      date: "May 2026 – Jul 2026",
      description: "Built a Python portfolio optimization project for 23 VN30 stocks using Modern Portfolio Theory and KKT conditions; simulated 10,000 price trajectories with Geometric Brownian Motion and compared portfolio resilience using 95% non-parametric Value at Risk.",
    },
    {
      title: "Microsoft Office Specialist (MOS)",
      organization: "Microsoft",
      date: "2026",
    },
    {
      title: "UEH Admission Scholarship",
      organization: "University of Economics Ho Chi Minh City (UEH)",
      date: "2024",
    },
  ],
};
