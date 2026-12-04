"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { FinanceSpaceType } from "@/graphql/types/financeSpaces";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { EllipsisVertical, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { useMutation } from "@apollo/client/react";
import { DELETE_FINANCE_SPACE } from "@/graphql/queries/finance/mutations/deleteSpace";

interface SpaceItemProps {
  spaceItem: FinanceSpaceType;
}

interface DeleteFinanceSpaceResponse {
  deleteFinanceSpace: boolean;
}

interface DeleteFinanceSpaceVariables {
  id: string;
}

export default function FinanceSpaceItem({ spaceItem }: SpaceItemProps) {
  const { selectedSpace, setSelectedSpace, financeSpaces, setFinanceSpaces } =
    useFinanceSpace();
  const activeSpaceID = selectedSpace?.id === spaceItem.id;
  const router = useRouter();

  const [deleteFinanceSpace, { loading: deleting }] = useMutation<
    DeleteFinanceSpaceResponse,
    DeleteFinanceSpaceVariables
  >(DELETE_FINANCE_SPACE);

  const handleDelete = async () => {
    if (deleting) return;

    if (spaceItem.isDefault) {
      window.alert('Пространство "Personal" нельзя удалить.');
      return;
    }

    const confirmed = window.confirm(
      `Удалить пространство "${spaceItem.name}"?`,
    );

    if (!confirmed) return;

    try {
      const { data } = await deleteFinanceSpace({
        variables: {
          id: spaceItem.id,
        },
      });

      if (data?.deleteFinanceSpace !== true) return;

      const updatedSpaces = financeSpaces.filter(
        (space) => space.id !== spaceItem.id,
      );

      setFinanceSpaces(updatedSpaces);

      if (activeSpaceID) {
        setSelectedSpace(updatedSpaces[0] ?? null);
      }
    } catch (error) {
      console.error("Ошибка удаления пространства:", error);
    }
  };
  return (
    <div
      className={`
    group cursor-pointer inline-flex items-center 
    rounded-lg 
    transition-all duration-200
    ${
      activeSpaceID
        ? "bg-[#0F7A4F] text-white shadow-sm"
        : "bg-white text-gray-700 hover:bg-[#EAF3EE]"
    }
  `}
    >
      <button
        type="button"
        className="cursor-pointer py-2.5 pl-4 pr-2.5"
        onClick={() => setSelectedSpace(spaceItem)}
      >
        <span>{spaceItem.name}</span>
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md outline-none transition-colors "
          onClick={(e) => e.stopPropagation()}
        >
          <EllipsisVertical className="" size={18} />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem
            disabled={spaceItem.isDefault}
            onClick={() =>
              router.push(`/dashboard/finance/spaces/${spaceItem.slug}/edit`)
            }
          >
            <Pencil className="mr-2 h-4 w-4" />
            {spaceItem.isDefault
              ? "Нельзя редактировать Personal"
              : "Редактировать"}
          </DropdownMenuItem>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={handleDelete}
            disabled={deleting || spaceItem.isDefault}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            {spaceItem.isDefault
              ? "Нельзя удалить Personal"
              : deleting
                ? "Удаление..."
                : "Удалить"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
