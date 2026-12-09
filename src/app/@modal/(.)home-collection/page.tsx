import { HomeCollectionModal } from "@/app/home-collection/home-collection-modal";
import { getBookingSelection } from "@/lib/booking-selection";

type HomeCollectionModalPageProps = {
  searchParams: Promise<{ test?: string | string[]; package?: string | string[] }>;
};

export default async function HomeCollectionModalPage({ searchParams }: HomeCollectionModalPageProps) {
  const query = await searchParams;
  const selection = getBookingSelection(query);

  return <HomeCollectionModal initialSelection={selection} />;
}
