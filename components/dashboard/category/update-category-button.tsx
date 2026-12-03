"use client";
import MainModal from "@/components/ui/main-modal";
import { Pencil } from "lucide-react";
import { useState } from "react";
import CategoryForm from "./category-form";
import { useMutation } from "@apollo/client/react";
import { UPDATE_CATEGORY } from "@/graphql/category/mutations/category-update";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { CATEGORIES } from "@/graphql/category/queries/category-items";

interface UpdateCategoryComponentProps {
  categoryItem: CategoryProps;
}

export default function UpdateCategoryButton({
  categoryItem,
}: UpdateCategoryComponentProps) {
  const router = useRouter();
  const [openUpdateCategory, setOpenUpdateCategory] = useState<boolean>(false);

  const [name, setName] = useState<string>(categoryItem.name);
  const [icon, setIcon] = useState<string>(categoryItem.icon ?? "ShoppingCart");
  const { selectedSpace } = useFinanceSpace();

  const [
    updateCategory,
    { loading: updatingCategory, error: updateCategoryError },
  ] = useMutation(UPDATE_CATEGORY, {
    refetchQueries: () => {
      if (!selectedSpace?.id) return [];

      return [
        {
          query: CATEGORIES,
          variables: {
            financeSpaceId: selectedSpace.id,
          },
        },
      ];
    },
    awaitRefetchQueries: true,
  });

  const handleOpenUpdateCategryModal = () => {
    setName(categoryItem.name);
    setIcon(categoryItem.icon ?? "ShoppingCart");
    setOpenUpdateCategory(true);
  };

  const handleCloseUpdateCategoryModal = () => {
    if (updatingCategory) return;
    setOpenUpdateCategory(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName || updatingCategory || !selectedSpace?.id) {
      return;
    }

    try {
      await updateCategory({
        variables: {
          categoryId: categoryItem.id,
          financeSpaceId: selectedSpace.id,
          input: {
            name: trimmedName,
            icon,
          },
        },
      });

      toast.success("Категория успешно обновлена!");
      setOpenUpdateCategory(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Не удалось обновить категорию",
      );
    }
  };

  return (
    <>
      <button
        className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        aria-label="Изменить категорию"
        onClick={handleOpenUpdateCategryModal}
      >
        <Pencil size={16} />
      </button>
      <MainModal
        open={openUpdateCategory}
        onClose={handleCloseUpdateCategoryModal}
        maxWidth="max-w-lg"
      >
        <CategoryForm
          name={name}
          icon={icon}
          loading={updatingCategory}
          error={updateCategoryError?.message}
          submitText="Сохранить изменения"
          onNameChange={setName}
          onIconChange={setIcon}
          onSubmit={handleSubmit}
          onCancel={handleCloseUpdateCategoryModal}
        />
      </MainModal>
    </>
  );
}
