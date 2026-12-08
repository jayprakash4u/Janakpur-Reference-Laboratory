import { HomeCollectionModal } from "@/app/home-collection/home-collection-modal";

type HomeCollectionModalPageProps = {
  searchParams: Promise<{ test?: string | string[]; package?: string | string[] }>;
};

export default async function HomeCollectionModalPage({ searchParams }: HomeCollectionModalPageProps) {
  const query = await searchParams;
  const selection = [query.test, query.package]
    .flatMap((value) => Array.isArray(value) ? value : value ? [value] : [])
    .join(", ");

  return <HomeCollectionModal initialSelection={selection} />;
}
