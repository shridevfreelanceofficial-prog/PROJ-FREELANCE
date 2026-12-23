import OfferingCategoryClient from "@/components/public/OfferingCategoryClient";

export default async function OfferingCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <link rel="stylesheet" href="/assets/css/offering.css?v=33" />
      <link rel="stylesheet" href="/assets/css/responsive.css?v=33" />
      <OfferingCategoryClient slug={slug} />
    </>
  );
}
