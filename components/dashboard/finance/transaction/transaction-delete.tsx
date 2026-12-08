"use client";

import { Trash2 } from "lucide-react";
import { useMutation } from "@apollo/client/react";
import { toast } from "sonner";

import { DELETE_TRANSACTION } from "@/graphql/transaction/mutations/delete-transaction";
import { TRANSACTIONS } from "@/graphql/transaction/queries/transactions";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";

interface TransactionDeleteComponentProps {
  transactionID: string;
}

export default function TransactionDelete({
  transactionID,
}: TransactionDeleteComponentProps) {
  const { selectedSpace } = useFinanceSpace();

  const [deleteTransaction, { loading }] = useMutation(DELETE_TRANSACTION, {
    refetchQueries: [
      {
        query: TRANSACTIONS,
        variables: {
          financeSpaceId: selectedSpace?.id,
        },
      },
    ],
    awaitRefetchQueries: true,

    onCompleted: () => {
      toast.success("Транзакция удалена");
    },
    onError: (error) => {
      toast.error(error.message || "Ошибка удаления");
    },
  });

  const handleDelete = () => {
    toast("Удалить транзакцию?", {
      description: "Это действие нельзя отменить.",
      action: {
        label: "Удалить",
        onClick: () => {
          deleteTransaction({
            variables: {
              id: transactionID,
            },
          });
        },
      },
      cancel: {
        label: "Отмена",
        onClick: () => {},
      },
    });
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="flex h-5 w-5 items-center justify-center cursor-pointer disabled:opacity-50"
      aria-label="Удалить транзакцию"
    >
      <Trash2 size={16} color="white" />
    </button>
  );
}
