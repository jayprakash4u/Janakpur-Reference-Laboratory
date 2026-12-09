import { tests } from "@/app/tests/test-data";

export type ServiceCategory =
  "laboratory" | "collection" | "packages" | "reports";

export type ServiceItem = {
  id: string;
  category: ServiceCategory;
  title: string;
  label: string;
  description: string;
  image: string;
  imageFit: "contain" | "cover";
  href: string;
  action: string;
  details?: string;
};

const testDetails = {
  blood: {
    label: "Blood testing",
    description: "Complete blood count test.",
    image: "/images/screening/blood-count.png",
  },
  diabetes: {
    label: "Diabetes testing",
    description: "Fasting test to measure blood glucose.",
    image: "/images/screening/diabetes.png",
  },
  thyroid: {
    label: "Thyroid testing",
    description: "Thyroid profile for evaluating thyroid function.",
    image: "/images/screening/thyroid.png",
  },
  heart: {
    label: "Heart health",
    description: "Lipid panel related to heart health.",
    image: "/images/screening/heart.png",
  },
  organ: {
    label: "Kidney testing",
    description: "Kidney function blood test.",
    image: "/images/screening/kidney.png",
  },
  vitamin: {
    label: "Vitamin testing",
    description: "Blood test to measure vitamin D levels.",
    image: "/images/screening/vitamin-d.png",
  },
} satisfies Record<
  (typeof tests)[number]["category"],
  { label: string; description: string; image: string }
>;

const laboratoryServices: ServiceItem[] = tests.map((test) => {
  const details = testDetails[test.category];
  return {
    id: test.code,
    category: "laboratory",
    title: test.name,
    label: details.label,
    description: details.description,
    image: details.image,
    imageFit: "contain",
    details: `${test.sampleType} · ${test.time}`,
    href: "/tests",
    action: "Browse tests",
  };
});

const otherServices: ServiceItem[] = [
  {
    id: "home-collection",
    category: "collection",
    title: "Home sample collection",
    label: "Home collection",
    description:
      "Arrange a convenient at-home sample collection with our team.",
    image: "/images/jrl-hero-home-collection.png",
    imageFit: "cover",
    href: "/home-collection",
    action: "Request collection",
  },
  {
    id: "health-packages",
    category: "packages",
    title: "Health packages",
    label: "Preventive screening",
    description: "Compare JRL packages designed around common health needs.",
    image: "/images/screening/health-package.png",
    imageFit: "contain",
    href: "/packages",
    action: "View packages",
  },
  {
    id: "report-support",
    category: "reports",
    title: "Digital report support",
    label: "Patient support",
    description: "Contact our team for help accessing an available report.",
    image: "/images/jrl-hero-digital-reports.png",
    imageFit: "cover",
    href: "/contact",
    action: "Get report help",
  },
];

export const services: ServiceItem[] = [
  ...laboratoryServices,
  ...otherServices,
];
