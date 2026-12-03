"use client";

import { X } from "lucide-react";
import CategoryIconPicker from "./category-icon-picker";

interface CategoryFormProps {
  name: string;
  type?: "INCOME" | "EXPENSE";
  icon: string;
  loading?: boolean;
  error?: string;
  submitText: string;

  onNameChange: (value: string) => void;
  onTypeChange?: (value: "INCOME" | "EXPENSE") => void;
  onIconChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

export default function CategoryForm({
  name,
  type,
  icon,
  loading = false,
  error,
  submitText,
  onNameChange,
  onTypeChange,
  onIconChange,
  onSubmit,
  onCancel,
}: CategoryFormProps) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Категория</h2>
          <p className="mt-1 text-sm text-gray-500">
            Управление категорией финансов.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          aria-label="Закрыть"
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="category-name" className="text-sm font-medium">
          Название категории
        </label>

        <input
          id="category-name"
          autoFocus
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Например, Продукты"
          maxLength={50}
          disabled={loading}
          className="w-full rounded-xl border border-light-gray bg-transparent px-4 py-3 outline-none focus:border-[#0f7a4f] dark:border-dark-gray"
        />

        <span className="text-xs text-gray-400">{name.length}/50</span>
      </div>

      {type !== undefined && onTypeChange && (
        <div className="flex flex-col gap-2">
          <label htmlFor="category-type" className="text-sm font-medium">
            Тип категории
          </label>

          <select
            id="category-type"
            value={type}
            onChange={(e) =>
              onTypeChange(e.target.value as "INCOME" | "EXPENSE")
            }
            disabled={loading}
            className="w-full rounded-xl border border-light-gray bg-transparent px-4 py-3 outline-none dark:border-dark-gray"
          >
            <option value="EXPENSE">Расход</option>
            <option value="INCOME">Доход</option>
          </select>
        </div>
      )}

      <CategoryIconPicker
        value={icon}
        type={type ?? "EXPENSE"}
        onChange={onIconChange}
        disabled={loading}
      />

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-xl border border-light-gray px-4 py-2 text-sm dark:border-dark-gray"
        >
          Отмена
        </button>

        <button
          type="submit"
          disabled={!name.trim() || loading}
          className="rounded-xl bg-[#0f7a4f] px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Сохранение..." : submitText}
        </button>
      </div>
    </form>
  );
}
