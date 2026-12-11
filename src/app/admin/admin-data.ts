import { packages } from "@/app/packages/package-data";
import {
  services,
  type ServiceCategory,
  type ServiceItem,
} from "@/app/services/service-data";
import { tests } from "@/app/tests/test-data";

export type AdminSection =
  | "overview"
  | "requests"
  | "homeCollection"
  | "testBookings"
  | "packageBookings"
  | "tests"
  | "packages"
  | "services"
  | "homePage";

export type RequestKind = "home" | "test" | "package";

export type RequestStatus =
  "New" | "Confirmed" | "In progress" | "Completed" | "Cancelled";

export type AdminTest = {
  id: string;
  name: string;
  code: string;
  category: string;
  sampleType: string;
  gender: string;
  price: string;
  time: string;
  showOnHome: boolean;
};

export type AdminPackage = {
  id: string;
  name: string;
  category: string;
  eyebrow: string;
  price: string;
  discountPrice: string;
  features: string[];
  showOnHome: boolean;
};

export type AdminService = ServiceItem;

export type AdminHomeSection = {
  id:
    | "hero"
    | "popularPackages"
    | "mostBookedTests"
    | "lifestyleScreening"
    | "patientTestimonials";
  eyebrow: string;
  title: string;
  description: string;
  active: boolean;
  order: number;
};

export type AdminRequest = {
  id: string;
  kind: RequestKind;
  customer: string;
  phone: string;
  email: string;
  item: string;
  submittedAt: string;
  preferredTime: string;
  status: RequestStatus;
  city: string;
  address: string;
  notes: string;
};

export type AdminData = {
  tests: AdminTest[];
  packages: AdminPackage[];
  services: AdminService[];
  homeSections: AdminHomeSection[];
  requests: AdminRequest[];
};

export const previewSessionKey = "jrl-admin-preview-session";
export const previewDataKey = "jrl-admin-preview-data-v1";

export const initialAdminData: AdminData = {
  tests: tests.map((test) => ({
    id: test.code.toLowerCase(),
    ...test,
    showOnHome: true,
  })),
  packages: packages.map((healthPackage) => ({
    ...healthPackage,
    features: [...healthPackage.features],
    discountPrice: healthPackage.discountPrice ?? "",
    showOnHome: ["full-body", "diabetes", "heart", "women"].includes(
      healthPackage.id,
    ),
  })),
  services: services.map((service) => ({ ...service })),
  homeSections: [
    {
      id: "hero",
      eyebrow: "JRL diagnostic care",
      title: "Clear answers for better health decisions.",
      description:
        "Reliable diagnostic services, home sample collection and secure report access from Janaki Reference Laboratory in Janakpur.",
      active: true,
      order: 0,
    },
    {
      id: "popularPackages",
      eyebrow: "JRL health packages",
      title: "Why choose a health package?",
      description:
        "Packages group related tests together, so you can review what is included, compare prices and choose screening that fits your needs.",
      active: true,
      order: 1,
    },
    {
      id: "mostBookedTests",
      eyebrow: "Trending tests",
      title: "Laboratory tests at a glance.",
      description:
        "Explore test details, sample types, report times and current prices.",
      active: true,
      order: 2,
    },
    {
      id: "lifestyleScreening",
      eyebrow: "Screening by health need",
      title: "Complete lifestyle disease screening tests",
      description:
        "Explore common screening areas and check the catalogue for current availability.",
      active: true,
      order: 3,
    },
    {
      id: "patientTestimonials",
      eyebrow: "Patient testimonials",
      title: "What people say about JRL",
      description: "Patient feedback and approved testimonials.",
      active: true,
      order: 4,
    },
  ],
  requests: [
    {
      id: "HC-DEMO-1042",
      kind: "home",
      customer: "Demo Patient 01",
      phone: "+977 98XXXXXX01",
      email: "patient01@example.test",
      item: "Full Body Checkup",
      submittedAt: "Today, 9:40 AM",
      preferredTime: "Morning · 7–11 AM",
      status: "New",
      city: "Janakpur",
      address: "Sample address, Janakpur",
      notes: "Sample request for the admin preview.",
    },
    {
      id: "TB-DEMO-1041",
      kind: "test",
      customer: "Demo Patient 02",
      phone: "+977 98XXXXXX02",
      email: "patient02@example.test",
      item: "Complete Blood Count",
      submittedAt: "Today, 9:05 AM",
      preferredTime: "To be confirmed",
      status: "In progress",
      city: "Janakpur",
      address: "Laboratory visit",
      notes: "Sample request for the admin preview.",
    },
    {
      id: "PB-DEMO-1040",
      kind: "package",
      customer: "Demo Patient 03",
      phone: "+977 98XXXXXX03",
      email: "patient03@example.test",
      item: "Diabetes Care",
      submittedAt: "Yesterday, 4:25 PM",
      preferredTime: "Afternoon · 12–4 PM",
      status: "Confirmed",
      city: "Janakpur",
      address: "Sample address, Janakpur",
      notes: "Sample request for the admin preview.",
    },
    {
      id: "HC-DEMO-1039",
      kind: "home",
      customer: "Demo Patient 04",
      phone: "+977 98XXXXXX04",
      email: "patient04@example.test",
      item: "Thyroid Profile",
      submittedAt: "Yesterday, 1:15 PM",
      preferredTime: "Morning · 7–11 AM",
      status: "Completed",
      city: "Janakpur",
      address: "Sample address, Janakpur",
      notes: "Sample request for the admin preview.",
    },
    {
      id: "TB-DEMO-1038",
      kind: "test",
      customer: "Demo Patient 05",
      phone: "+977 98XXXXXX05",
      email: "patient05@example.test",
      item: "Fasting Blood Sugar",
      submittedAt: "08 Dec, 3:10 PM",
      preferredTime: "To be confirmed",
      status: "New",
      city: "Janakpur",
      address: "Laboratory visit",
      notes: "Sample request for the admin preview.",
    },
  ],
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRequestStatus(value: unknown): value is RequestStatus {
  return (
    value === "New" ||
    value === "Confirmed" ||
    value === "In progress" ||
    value === "Completed" ||
    value === "Cancelled"
  );
}

function isRequestKind(value: unknown): value is RequestKind {
  return value === "home" || value === "test" || value === "package";
}

function isAdminTest(value: unknown): value is AdminTest {
  return (
    isObject(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.code === "string" &&
    typeof value.category === "string" &&
    typeof value.sampleType === "string" &&
    typeof value.gender === "string" &&
    typeof value.price === "string" &&
    typeof value.time === "string" &&
    (value.showOnHome === undefined || typeof value.showOnHome === "boolean")
  );
}

function isAdminPackage(value: unknown): value is AdminPackage {
  return (
    isObject(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.category === "string" &&
    typeof value.eyebrow === "string" &&
    typeof value.price === "string" &&
    typeof value.discountPrice === "string" &&
    Array.isArray(value.features) &&
    value.features.every((feature) => typeof feature === "string") &&
    (value.showOnHome === undefined || typeof value.showOnHome === "boolean")
  );
}

function isServiceCategory(value: unknown): value is ServiceCategory {
  return (
    value === "laboratory" ||
    value === "collection" ||
    value === "packages" ||
    value === "reports"
  );
}

function isAdminService(value: unknown): value is AdminService {
  return (
    isObject(value) &&
    typeof value.id === "string" &&
    isServiceCategory(value.category) &&
    typeof value.title === "string" &&
    typeof value.label === "string" &&
    typeof value.description === "string" &&
    typeof value.image === "string" &&
    (value.imageFit === "contain" || value.imageFit === "cover") &&
    typeof value.href === "string" &&
    typeof value.action === "string" &&
    (value.details === undefined || typeof value.details === "string")
  );
}

function isAdminHomeSection(value: unknown): value is AdminHomeSection {
  return (
    isObject(value) &&
    (value.id === "hero" ||
      value.id === "popularPackages" ||
      value.id === "mostBookedTests" ||
      value.id === "lifestyleScreening" ||
      value.id === "patientTestimonials") &&
    typeof value.eyebrow === "string" &&
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.active === "boolean" &&
    typeof value.order === "number" &&
    Number.isFinite(value.order)
  );
}

function isAdminRequest(value: unknown): value is AdminRequest {
  return (
    isObject(value) &&
    typeof value.id === "string" &&
    isRequestKind(value.kind) &&
    typeof value.customer === "string" &&
    typeof value.phone === "string" &&
    typeof value.email === "string" &&
    typeof value.item === "string" &&
    typeof value.submittedAt === "string" &&
    typeof value.preferredTime === "string" &&
    isRequestStatus(value.status) &&
    typeof value.city === "string" &&
    typeof value.address === "string" &&
    typeof value.notes === "string"
  );
}

function isAdminDataCore(
  value: unknown,
): value is Record<string, unknown> &
  Pick<AdminData, "tests" | "packages" | "requests"> {
  return (
    isObject(value) &&
    Array.isArray(value.tests) &&
    value.tests.every(isAdminTest) &&
    Array.isArray(value.packages) &&
    value.packages.every(isAdminPackage) &&
    Array.isArray(value.requests) &&
    value.requests.every(isAdminRequest)
  );
}

export function isAdminData(value: unknown): value is AdminData {
  return (
    isAdminDataCore(value) &&
    Array.isArray(value.services) &&
    value.services.every(isAdminService) &&
    Array.isArray(value.homeSections) &&
    value.homeSections.every(isAdminHomeSection)
  );
}

export function normalizeAdminData(value: unknown): AdminData | null {
  if (!isAdminDataCore(value)) return null;
  const normalized = {
    ...value,
    tests: value.tests.map((test) => ({
      ...test,
      showOnHome:
        test.showOnHome ??
        tests.some((homepageTest) =>
          homepageTest.code.toLowerCase() === test.id,
        ),
    })),
    packages: value.packages.map((healthPackage) => ({
      ...healthPackage,
      showOnHome:
        healthPackage.showOnHome ??
        ["full-body", "diabetes", "heart", "women"].includes(
          healthPackage.id,
        ),
    })),
    services: value.services ?? initialAdminData.services,
    homeSections: value.homeSections ?? initialAdminData.homeSections,
  };
  return isAdminData(normalized) ? normalized : null;
}
