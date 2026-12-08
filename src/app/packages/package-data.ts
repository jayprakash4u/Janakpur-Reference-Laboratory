type HealthPackage = {
  id: string;
  name: string;
  category: string;
  eyebrow: string;
  price: string;
  discountPrice?: string;
  features: readonly string[];
};

export const packages: readonly HealthPackage[] = [
  { id: "full-body", name: "Full Body Checkup", category: "complete", eyebrow: "Complete screening", price: "4,500", discountPrice: "3,000", features: ["Complete blood count", "Lipid profile", "Liver & kidney function", "Thyroid panel", "Blood sugar"] },
  { id: "diabetes", name: "Diabetes Care", category: "diabetes", eyebrow: "Routine monitoring", price: "2,200", discountPrice: "1,500", features: ["Fasting blood sugar", "HbA1c", "Post-prandial glucose", "Kidney function"] },
  { id: "heart", name: "Heart Health", category: "heart", eyebrow: "Cardiac wellness", price: "3,800", features: ["Lipid profile", "Cardiac enzymes", "Blood pressure panel", "Electrolytes"] },
  { id: "women", name: "Women’s Wellness", category: "women", eyebrow: "Preventive care", price: "3,200", features: ["Hormonal panel", "Thyroid function", "Complete blood count", "Vitamin D & B12"] },
];
