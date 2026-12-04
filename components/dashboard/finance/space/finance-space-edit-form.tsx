"use client";

import MainModal from "@/components/ui/main-modal";
import { useState, useEffect } from "react";
import { useRouter } from "@/i18n/navigation";
import { useMutation } from "@apollo/client/react";

import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { UPDATE_FINANCE_SPACE } from "@/graphql/queries/finance/mutations/updateSpace";
import { FinanceSpaceType } from "@/graphql/types/financeSpaces";

interface FinanceSpaceEditProps {
  slug: string;
}

interface UpdateFinanceSpaceResponse {
  updateFinanceSpace: FinanceSpaceType;
}

interface UpdateFinanceSpaceVariables {
  id: string;
  input: {
    name: string;
  };
}

export default function FinanceSpaceEditForm({ slug }: FinanceSpaceEditProps) {
  const router = useRouter();

  const { financeSpaces, setFinanceSpaces, selectedSpace, setSelectedSpace } =
    useFinanceSpace();

  const space = financeSpaces.find((item) => item.slug === slug);

  const [name, setName] = useState(space?.name ?? "");
  const [saving, setSaving] = useState(false);

  const [updateFinanceSpace] = useMutation<
    UpdateFinanceSpaceResponse,
    UpdateFinanceSpaceVariables
  >(UPDATE_FINANCE_SPACE);

  useEffect(() => {
    if (space) {
      setName(space.name);
    }
  }, [space]);

  const handleClose = () => {
    if (saving) return;
    router.back();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!space || !trimmedName || saving) return;

    setSaving(true);

    try {
      const { data } = await updateFinanceSpace({
        variables: {
          id: space.id,
          input: {
            name: trimmedName,
          },
        },
      });

      const updatedSpace = data?.updateFinanceSpace;

      if (!updatedSpace) return;

      // Обновляем список пространств в Context
      const updatedSpaces = financeSpaces.map((item) =>
        item.id === updatedSpace.id ? updatedSpace : item,
      );

      setFinanceSpaces(updatedSpaces);

      // Если редактируем активное пространство — обновляем и его
      if (selectedSpace?.id === updatedSpace.id) {
        setSelectedSpace(updatedSpace);
      }

      router.back();
    } catch (error) {
      console.error("Ошибка обновления пространства:", error);
    } finally {
      setSaving(false);
    }
  };

  if (!space) {
    return (
      <MainModal open={true} onClose={handleClose}>
        <p>Пространство не найдено.</p>

        <button type="button" onClick={handleClose}>
          Закрыть
        </button>
      </MainModal>
    );
  }

  return (
    <MainModal open={true} onClose={handleClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold">Редактировать пространство</h2>

          <p className="mt-1 text-sm text-gray-500">
            Измени название своего пространства.
          </p>
        </div>

        {/* Input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="space-name" className="text-sm font-medium">
            Название
          </label>

          <input
            id="space-name"
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Название пространства"
            maxLength={50}
            disabled={saving}
            className="w-full rounded-xl border border-light-gray bg-transparent px-4 py-3 outline-none transition focus:border-[#0f7a4f] dark:border-dark-gray"
          />

          <span className="text-xs text-gray-400">{name.length}/50</span>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={handleClose}
            disabled={saving}
            className="rounded-xl border border-light-gray px-4 py-2 transition hover:bg-gray-100 dark:border-dark-gray dark:hover:bg-white/10"
          >
            Отмена
          </button>

          <button
            type="submit"
            disabled={!name.trim() || saving || name.trim() === space.name}
            className="rounded-xl bg-[#0f7a4f] px-5 py-2 font-semibold text-white transition hover:bg-[#0c6843] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "Сохранение..." : "Сохранить"}
          </button>
        </div>
      </form>
    </MainModal>
  );
}
