import CategoryItem from "./category-item";

interface CategoryItemsComponentProps {
  categoryItems: CategoryProps[];
}

export default function CategoryItems({
  categoryItems,
}: CategoryItemsComponentProps) {
  return (
    <>
      {categoryItems.map((item) => (
        <CategoryItem key={item.id} categoryItem={item} />
      ))}
    </>
  );
}
