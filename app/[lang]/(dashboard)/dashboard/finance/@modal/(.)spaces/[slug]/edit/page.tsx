import FinanceSpaceEditForm from "@/components/dashboard/finance/space/finance-space-edit-form";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <FinanceSpaceEditForm slug={slug} />;
}
