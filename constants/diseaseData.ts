// Single source of truth for all disease risk data across the site.
// TwinChart and Trajectory both import from here so values stay in sync.

export const DISEASES = [
  "Diabetes",
  "Hypertension",
  "CVD",
  "Sleep Apnea",
  "Kidney Disease",
  "Depression",
] as const;

export type Disease = (typeof DISEASES)[number];

// Current risk snapshot — used by TwinChart
export const currentRisk: { condition: Disease; risk: number }[] = [
  { condition: "Diabetes", risk: 5 },
  { condition: "Hypertension", risk: 11 },
  { condition: "CVD", risk: 0 },
  { condition: "Sleep Apnea", risk: 0 },
  { condition: "Kidney Disease", risk: 0 },
  { condition: "Depression", risk: 10 },
];

// Historical + projected trajectory — used by Trajectory chart
export const trajectoryData: Record<Disease, { year: string; you: number; similar: number }[]> = {
  Diabetes: [
    { year: "2020", you: 3, similar: 5 },
    { year: "2021", you: 3.5, similar: 5.5 },
    { year: "2022", you: 5, similar: 6 },
    { year: "2023", you: 6, similar: 6.5 },
    { year: "2024", you: 5, similar: 7 },
    { year: "2025", you: 5, similar: 7.5 },
    { year: "2026", you: 4.5, similar: 8 },
    { year: "2027", you: 4, similar: 8.5 },
    { year: "2028", you: 3.5, similar: 9 },
  ],
  Hypertension: [
    { year: "2020", you: 6, similar: 8 },
    { year: "2021", you: 7, similar: 9 },
    { year: "2022", you: 9, similar: 10 },
    { year: "2023", you: 11, similar: 11 },
    { year: "2024", you: 11, similar: 12 },
    { year: "2025", you: 11, similar: 13 },
    { year: "2026", you: 10, similar: 14 },
    { year: "2027", you: 9, similar: 15 },
    { year: "2028", you: 8, similar: 16 },
  ],
  CVD: [
    { year: "2020", you: 0, similar: 1 },
    { year: "2021", you: 0, similar: 1.2 },
    { year: "2022", you: 0, similar: 1.5 },
    { year: "2023", you: 0, similar: 1.8 },
    { year: "2024", you: 0, similar: 2 },
    { year: "2025", you: 0, similar: 2.3 },
    { year: "2026", you: 0, similar: 2.6 },
    { year: "2027", you: 0, similar: 3 },
    { year: "2028", you: 0, similar: 3.5 },
  ],
  "Sleep Apnea": [
    { year: "2020", you: 0, similar: 2 },
    { year: "2021", you: 0, similar: 2.2 },
    { year: "2022", you: 0, similar: 2.5 },
    { year: "2023", you: 0, similar: 3 },
    { year: "2024", you: 0, similar: 3.2 },
    { year: "2025", you: 0, similar: 3.5 },
    { year: "2026", you: 0, similar: 3.8 },
    { year: "2027", you: 0, similar: 4 },
    { year: "2028", you: 0, similar: 4.5 },
  ],
  "Kidney Disease": [
    { year: "2020", you: 0, similar: 1 },
    { year: "2021", you: 0, similar: 1 },
    { year: "2022", you: 0, similar: 1.2 },
    { year: "2023", you: 0, similar: 1.5 },
    { year: "2024", you: 0, similar: 1.5 },
    { year: "2025", you: 0, similar: 1.8 },
    { year: "2026", you: 0, similar: 2 },
    { year: "2027", you: 0, similar: 2.2 },
    { year: "2028", you: 0, similar: 2.5 },
  ],
  Depression: [
    { year: "2020", you: 8, similar: 10 },
    { year: "2021", you: 9, similar: 10.5 },
    { year: "2022", you: 10, similar: 11 },
    { year: "2023", you: 10, similar: 11.5 },
    { year: "2024", you: 10, similar: 12 },
    { year: "2025", you: 10, similar: 12.5 },
    { year: "2026", you: 9, similar: 13 },
    { year: "2027", you: 8, similar: 13.5 },
    { year: "2028", you: 7, similar: 14 },
  ],
};
