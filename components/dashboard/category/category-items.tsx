import CategoryItem from "./category-item";
import CreateCategoryButton from "./create-category-button";

interface CategoryItemsComponentProps {
  categoryItems: CategoryProps[];
}

export default function CategoryItems({
  categoryItems,
}: CategoryItemsComponentProps) {
  return categoryItems.length === 0 ? (
    <div className="py-10 text-center">
      <p className="text-muted-foreground">Категорий пока нет</p>
      <p className="text-sm text-muted-foreground">
        Создайте первую категорию, чтобы организовать свои расходы и доходы.
      </p>
      <CreateCategoryButton />
    </div>
  ) : (
    <>
      <div className="flex flex-col gap-y-2 w-full max-w-md">
        {categoryItems.map((item) => (
          <CategoryItem key={item.id} categoryItem={item} />
        ))}
        <CreateCategoryButton />
      </div>
    </>
  );
}
