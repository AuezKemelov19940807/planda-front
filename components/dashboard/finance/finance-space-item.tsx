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

interface SpaceItemProps {
  spaceItem: FinanceSpaceType;
}

export default function FinanceSpaceItem({ spaceItem }: SpaceItemProps) {
  const { selectedSpace, setSelectedSpace } = useFinanceSpace();
  const activeSpaceID = selectedSpace?.id === spaceItem.id;
  const router = useRouter();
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
        key={spaceItem.id}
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
            onClick={() =>
              router.push(`/dashboard/finance/spaces/${spaceItem.slug}/edit`)
            }
          >
            <Pencil className="mr-2 h-4 w-4" />
            Редактировать
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={() => console.log("Удаление:", spaceItem.id)}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Удалить
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
