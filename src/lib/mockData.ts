// Centralized mock data for HospitalMind AI dashboard.
// Replace with API calls to FastAPI backend when integrating.

export const kpis = [
  { label: "Total Patients", value: 1284, delta: "+3.2%", trend: "up", accent: "primary" },
  { label: "Bed Occupancy", value: "87%", delta: "+1.4%", trend: "up", accent: "warning" },
  { label: "ICU Occupancy", value: "92%", delta: "+2.1%", trend: "up", accent: "destructive" },
  { label: "Emergency Queue", value: 24, delta: "-4", trend: "down", accent: "info" },
  { label: "Doctors On Duty", value: 86, delta: "+2", trend: "up", accent: "success" },
  { label: "Nurses On Duty", value: 214, delta: "+5", trend: "up", accent: "success" },
  { label: "Avg Waiting Time", value: "18m", delta: "-3m", trend: "down", accent: "primary" },
  { label: "Predicted Admissions", value: 142, delta: "next 24h", trend: "up", accent: "accent" },
] as const;

// Deterministic pseudo-random so SSR & client hydrate identically.
const seeded = (i: number, s = 1) => Math.abs(Math.sin(i * 9301 + s * 49297) * 233280) % 1;

export const arrivalTrend = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  arrivals: Math.round(30 + 25 * Math.sin(i / 3) + seeded(i, 1) * 15),
  predicted: Math.round(32 + 25 * Math.sin(i / 3) + seeded(i, 2) * 10),
}));

export const bedOccupancyTrend = Array.from({ length: 14 }, (_, i) => ({
  day: `D-${13 - i}`,
  general: 60 + Math.round(seeded(i, 3) * 20),
  icu: 75 + Math.round(seeded(i, 4) * 20),
  emergency: 50 + Math.round(seeded(i, 5) * 30),
}));

export const emergencyAdmissions = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  admissions: 200 + Math.round(seeded(i, 6) * 180),
}));

export const departmentUtilization = [
  { name: "Emergency", value: 92 },
  { name: "ICU", value: 88 },
  { name: "General", value: 74 },
  { name: "Surgery", value: 66 },
  { name: "Radiology", value: 58 },
  { name: "Pediatrics", value: 71 },
];

export const digitalTwinZones = [
  { name: "Emergency", current: 46, capacity: 50, status: "critical" },
  { name: "ICU", current: 23, capacity: 25, status: "critical" },
  { name: "General Ward", current: 178, capacity: 220, status: "healthy" },
  { name: "Operation Theater", current: 8, capacity: 12, status: "warning" },
  { name: "Laboratory", current: 34, capacity: 60, status: "healthy" },
  { name: "Pharmacy", current: 12, capacity: 30, status: "healthy" },
] as const;

export const aiRecommendations = [
  { title: "Open Ward 3", impact: "+40 beds", confidence: 94, priority: "high", rationale: "Projected surge in general admissions over next 8h." },
  { title: "Transfer 2 Nurses to ICU", impact: "-12min wait", confidence: 88, priority: "high", rationale: "ICU nurse-to-patient ratio breaching threshold." },
  { title: "Delay Elective Surgery", impact: "Free 3 OTs", confidence: 76, priority: "medium", rationale: "Emergency OT demand rising above capacity." },
  { title: "Reserve 5 ICU Beds", impact: "Risk mitigation", confidence: 82, priority: "medium", rationale: "Weather-related trauma spike expected." },
  { title: "Increase Emergency Staff", impact: "+2 physicians", confidence: 91, priority: "high", rationale: "Predicted arrivals +28% for evening shift." },
] as const;

export const notifications = [
  { id: 1, text: "ICU capacity approaching 95%", severity: "critical", time: "2m ago" },
  { id: 2, text: "Forecast model retrained", severity: "info", time: "18m ago" },
  { id: 3, text: "Emergency queue reduced by 4", severity: "success", time: "34m ago" },
];
