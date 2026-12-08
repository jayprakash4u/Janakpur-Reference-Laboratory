export const tests = [
  { name: "Complete Blood Count", code: "CBC", category: "blood", sampleType: "Whole blood", gender: "Both", price: "600", time: "6 hrs" },
  { name: "Fasting Blood Sugar", code: "FBS", category: "diabetes", sampleType: "Blood", gender: "Both", price: "300", time: "4 hrs" },
  { name: "Thyroid Profile", code: "TFT", category: "thyroid", sampleType: "Blood", gender: "Both", price: "1,800", time: "24 hrs" },
  { name: "Lipid Panel", code: "LIPID", category: "heart", sampleType: "Blood", gender: "Both", price: "1,200", time: "6 hrs" },
  { name: "Kidney Function", code: "KFT", category: "organ", sampleType: "Blood", gender: "Both", price: "1,500", time: "6 hrs" },
  { name: "Vitamin D Test", code: "VIT-D", category: "vitamin", sampleType: "Blood", gender: "Both", price: "2,000", time: "24 hrs" },
] as const;
