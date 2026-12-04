"use client";

import { CATEGORIES } from "@/graphql/category/queries/category-items";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { useQuery } from "@apollo/client/react";
import CategoryItems from "./category-items";
import CreateCategoryButton from "./create-category-button";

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
      {data?.categories.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-muted-foreground">Категорий пока нет</p>

          <p className="text-sm text-muted-foreground">
            Создайте первую категорию, чтобы организовать свои расходы и доходы.
          </p>

          <CreateCategoryButton />
        </div>
      ) : (
        <div className="flex flex-col gap-y-2 w-full max-w-md">
          <CategoryItems categoryItems={data?.categories ?? []} />
          <CreateCategoryButton />
        </div>
      )}
    </div>
  );
}
