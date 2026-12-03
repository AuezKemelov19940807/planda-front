"use client";

import { toast } from "sonner";
import { CREATE_CATEGORY } from "@/graphql/category/mutations/category-create";
import { useMutation } from "@apollo/client/react";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import MainModal from "@/components/ui/main-modal";
import { useState } from "react";
import CategoryForm from "./category-form";
import { CATEGORIES } from "@/graphql/category/queries/category-items";

export default function CreateCategoryButton() {
  const [openModalCreateCategory, setOpenModalCreateCategory] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState<"INCOME" | "EXPENSE">("EXPENSE");
  const [icon, setIcon] = useState("ShoppingCart");

  const { selectedSpace } = useFinanceSpace();

  const [
    createCategory,
    { loading: creatingCategory, error: createCategoryError },
  ] = useMutation(CREATE_CATEGORY, {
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

  const handleOpenModalCreateCategory = () => {
    setOpenModalCreateCategory(true);
  };

  const handleCloseModalCreateCategory = () => {
    if (creatingCategory) return;
    setOpenModalCreateCategory(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName || !selectedSpace?.id || creatingCategory) return;

    try {
      await createCategory({
        variables: {
          financeSpaceId: selectedSpace.id,
          input: {
            name: trimmedName,
            type,
            icon,
          },
        },
      });

      toast.success("Категория успешно создана!");

      setName("");
      setType("EXPENSE");
      setIcon("ShoppingCart");

      setOpenModalCreateCategory(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Не удалось создать категорию",
      );
    }
  };

  return (
    <>
      <button
        type="button"
        className="mx-auto mt-5 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#3A926F] px-10 py-2.5 font-bold text-white"
        onClick={handleOpenModalCreateCategory}
      >
        Create
      </button>

      <MainModal
        open={openModalCreateCategory}
        onClose={handleCloseModalCreateCategory}
        maxWidth="max-w-lg"
      >
        <CategoryForm
          name={name}
          type={type}
          icon={icon}
          loading={creatingCategory}
          error={createCategoryError?.message}
          submitText="Создать"
          onNameChange={setName}
          onTypeChange={setType}
          onIconChange={setIcon}
          onSubmit={handleSubmit}
          onCancel={handleCloseModalCreateCategory}
        />
      </MainModal>
    </>
  );
}
