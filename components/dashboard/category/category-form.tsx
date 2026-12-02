"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client/react";

import { useFinanceSpace } from "@/lib/contexts/finance-space-context";

import { X } from "lucide-react";
import { CREATE_CATEGORY } from "@/graphql/category/mutations/category-create";
import CategoryIconPicker from "./category-icon-picker";

export default function CategoryForm() {
  const router = useRouter();

  const { selectedSpace } = useFinanceSpace();

  const [name, setName] = useState("");
  const [type, setType] = useState<"INCOME" | "EXPENSE">("EXPENSE");
  const [icon, setIcon] = useState("ShoppingCart");

  const [
    createCategory,
    { loading: creatingCategory, error: createCategoryError },
  ] = useMutation(CREATE_CATEGORY);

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

      router.back();
      router.refresh();
    } catch (error) {
      console.error("Ошибка создания категории:", error);
    }
  };

  const handleClose = () => {
    if (creatingCategory) return;
    router.back();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Новая категория</h2>
          <p className="mt-1 text-sm text-gray-500">
            Создай категорию для управления финансами.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClose}
          disabled={creatingCategory}
          aria-label="Закрыть"
          className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 dark:hover:bg-white/10"
        >
          <X size={20} />
        </button>
      </div>

      {/* Name */}
      <div className="flex flex-col gap-2">
        <label htmlFor="category-name" className="text-sm font-medium">
          Название категории
        </label>

        <input
          id="category-name"
          autoFocus
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Например, Продукты"
          maxLength={50}
          disabled={creatingCategory}
          className="w-full rounded-xl border border-light-gray bg-transparent px-4 py-3 outline-none transition focus:border-[#0f7a4f] dark:border-dark-gray"
        />

        <span className="text-xs text-gray-400">{name.length}/50</span>
      </div>

      {/* Type */}
      <div className="flex flex-col gap-2">
        <label htmlFor="category-type" className="text-sm font-medium">
          Тип категории
        </label>

        <select
          id="category-type"
          value={type}
          onChange={(event) =>
            setType(event.target.value as "INCOME" | "EXPENSE")
          }
          disabled={creatingCategory}
          className="w-full rounded-xl border border-light-gray bg-transparent px-4 py-3 outline-none focus:border-[#0f7a4f] dark:border-dark-gray"
        >
          <option value="EXPENSE">Расход</option>
          <option value="INCOME">Доход</option>
        </select>
      </div>

      {/* Icon */}
      <CategoryIconPicker
        value={icon}
        type={type}
        onChange={setIcon}
        disabled={creatingCategory}
      />

      {/* Error */}
      {createCategoryError && (
        <p role="alert" className="text-sm text-red-500">
          {createCategoryError.message}
        </p>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={handleClose}
          disabled={creatingCategory}
          className="rounded-xl border border-light-gray px-4 py-2 text-sm font-medium transition hover:bg-gray-100 dark:border-dark-gray dark:hover:bg-white/10"
        >
          Отмена
        </button>

        <button
          type="submit"
          disabled={!name.trim() || !selectedSpace?.id || creatingCategory}
          className="rounded-xl bg-[#0f7a4f] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0c6843] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {creatingCategory ? "Создание..." : "Создать"}
        </button>
      </div>
    </form>
  );
}
