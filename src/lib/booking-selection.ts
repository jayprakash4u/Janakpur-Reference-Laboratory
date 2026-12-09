import { packages } from "@/app/packages/package-data";
import { tests } from "@/app/tests/test-data";

type BookingQuery = { test?: string | string[]; package?: string | string[] };

function values(value?: string | string[]) {
  return Array.isArray(value) ? value : value ? [value] : [];
}

export function getBookingSelection(query: BookingQuery) {
  const selectedTests = values(query.test).map((id) => {
    const test = tests.find((item) => item.code.toLowerCase() === id.toLowerCase());
    return test ? `${test.name} (${test.code})` : id;
  });
  const selectedPackages = values(query.package).map((id) => {
    const healthPackage = packages.find((item) => item.id === id);
    return healthPackage ? `${healthPackage.name} package` : id;
  });
  return [...selectedTests, ...selectedPackages].join(", ");
}
