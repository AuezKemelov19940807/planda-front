import { REMOVE_CATEGORY } from "@/graphql/category/mutations/remove-сategory";
import { CATEGORIES } from "@/graphql/category/queries/category-items";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { useMutation } from "@apollo/client/react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

interface RemoveCategoryButtonComponentProps {
  categoryItemID: string;
}

export default function RemoveCategoryButton({
  categoryItemID,
}: RemoveCategoryButtonComponentProps) {
  const { selectedSpace } = useFinanceSpace();
  const [removeCategory, { loading: removingCategory }] = useMutation(
    REMOVE_CATEGORY,
    {
      refetchQueries: [
        {
          query: CATEGORIES,
          variables: {
            financeSpaceId: selectedSpace?.id,
          },
        },
      ],
      awaitRefetchQueries: true,
    },
  );

  const handleRemove = async () => {
    if (!selectedSpace?.id || removingCategory) return;

    try {
      await removeCategory({
        variables: {
          categoryId: categoryItemID,
          financeSpaceId: selectedSpace.id,
        },
      });

      toast.success("Категория успешно удалена!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Не удалось удалить категорию",
      );
    }
  };

  const handleConfirmRemove = () => {
    toast.warning("Удалить категорию?", {
      description: "Это действие может повлиять на связанные транзакции.",
      action: {
        label: "Удалить",
        onClick: handleRemove,
      },
      cancel: {
        label: "Отмена",
        onClick: () => {},
      },
      duration: 5000,
    });
  };

  return (
    <button
      className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
      aria-label="Удалить категорию"
      onClick={handleConfirmRemove}
      disabled={removingCategory || !selectedSpace?.id}
    >
      <Trash2 size={16} />
    </button>
  );
}
