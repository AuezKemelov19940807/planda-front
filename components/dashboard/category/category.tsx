"use client";

import { CATEGORIES } from "@/graphql/category/queries/category-items";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { useQuery } from "@apollo/client/react";
import CategoryItems from "./category-items";

interface CategoryComponentProps {
  slug: string;
}

export default function Category({ slug }: CategoryComponentProps) {
  const { financeSpaces, loading: spacesLoading } = useFinanceSpace();

  const space = financeSpaces.find((item) => item.slug === slug);

  const { data, loading, error } = useQuery<CategoryResponseProps>(CATEGORIES, {
    variables: {
      financeSpaceId: space?.id,
    },
    skip: spacesLoading || !space?.id,
    fetchPolicy: "network-only",
  });

  if (spacesLoading) {
    return <p>Загрузка пространства...</p>;
  }

  if (!space) {
    return <p>Пространство не найдено</p>;
  }

  if (loading) {
    return <p>Загрузка категорий...</p>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-5">Категории</h2>
      <CategoryItems categoryItems={data?.categories ?? []} />
    </div>
  );
}
