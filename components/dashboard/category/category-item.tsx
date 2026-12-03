import CategoryIcon from "@/components/common/CategoryIcon";
import UpdateCategoryButton from "./update-category-button";
import RemoveCategoryButton from "./remove-category-button";

interface CategoryItemComponentProps {
  categoryItem: CategoryProps;
}

export default function CategoryItem({
  categoryItem,
}: CategoryItemComponentProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-card p-3 transition-colors hover:bg-muted/40">
      <div className="flex items-center gap-3">
        <CategoryIcon name={categoryItem.icon} size={22} />
        <div className="flex flex-col">
          <div>
            <span className="text-gray-500">Название:</span>
            <span className="font-medium text-sm"> {categoryItem.name}</span>
          </div>
          <div>
            <span className="text-gray-500">Тип:</span>
            <span> {categoryItem.type} </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <UpdateCategoryButton categoryItem={categoryItem} />
        <RemoveCategoryButton categoryItemID={categoryItem.id} />
      </div>
    </div>
  );
}
