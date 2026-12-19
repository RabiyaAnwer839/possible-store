import { Suspense } from "react";
import ShopAll from "../components/ShopAll";

async function ShopContent({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const pageNumber = Math.max(1, parseInt(page ?? "1", 10) || 1);

  return <ShopAll page={pageNumber} />;
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <ShopContent searchParams={searchParams} />
    </Suspense>
  );
}