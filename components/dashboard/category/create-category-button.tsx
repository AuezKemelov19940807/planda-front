"use client";

import { CREATE_CATEGORY } from "@/graphql/category/mutations/category-create";
import { useMutation } from "@apollo/client/react";

import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import MainModal from "@/components/ui/main-modal";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CategoryForm from "./category-form";

export default function CreateCategoryButton() {
  const [openModalCreateCategory, setOpenModalCreateCategory] =
    useState<boolean>(false);

  const handleOpenModalCreateCategory = () => {
    setOpenModalCreateCategory(true);
  };

  const handleCloseModalCreateCategory = () => {
    setOpenModalCreateCategory(false);
  };

  const [createCategory, { loading, error }] = useMutation(CREATE_CATEGORY);
  const { selectedSpace } = useFinanceSpace();
  const router = useRouter();
  const handleCreateCategory = async () => {
    try {
      const { data } = await createCategory({
        variables: {
          financeSpaceId: selectedSpace?.id,
          input: {
            name: "Books",
            type: "EXPENSE",
            icon: "ShoppingCart",
          },
        },
      });
    } catch (error) {}
  };

  return (
    <>
      <button
        className="cursor-pointer mx-auto px-10 mt-5 py-2.5 bg-[#3A926F] font-bold text-white rounded-full inline-flex items-center justify-center"
        onClick={handleOpenModalCreateCategory}
      >
        Create
      </button>
      <MainModal
        open={openModalCreateCategory}
        onClose={handleCloseModalCreateCategory}
        maxWidth="max-w-lg"
      >
        <CategoryForm />
      </MainModal>
    </>
  );
}
