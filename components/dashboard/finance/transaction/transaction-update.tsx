"use client";

import "react-datepicker/dist/react-datepicker.css";

import { useEffect, useState } from "react";
import { useMutation } from "@apollo/client/react";
import { CalendarDays, MessageCircle, Pencil, Wallet } from "lucide-react";
import DatePicker from "react-datepicker";
import { toast } from "sonner";

import MainModal from "@/components/ui/main-modal";
import TransactionFormCategory from "./transaction-form-category";
import { transactionCategoryConfig } from "./transaction-category-config";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";

import { TransactionType } from "@/graphql/transaction/types/get-transactions";
import { UPDATE_TRANSACTION } from "@/graphql/transaction/mutations/update-transaction";
import { TRANSACTIONS } from "@/graphql/transaction/queries/transactions";

interface UpdateTransactionComponentProps {
  transactionID: string;
  amount: number;
  comment?: string | null;
  categoryID?: string | null;
  date: string;
  type: TransactionType;
}

export default function UpdateTransaction({
  transactionID,
  amount,
  comment,
  categoryID,
  date,
  type,
}: UpdateTransactionComponentProps) {
  const { selectedSpace } = useFinanceSpace();

  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState({
    amount: String(amount),
    comment: comment ?? "",
    categoryId: categoryID ?? "",
  });

  const [selectedDate, setSelectedDate] = useState<Date | null>(
    date ? new Date(date) : new Date(),
  );

  const [updateTransaction, { loading }] = useMutation(UPDATE_TRANSACTION, {
    refetchQueries: [
      {
        query: TRANSACTIONS,
        variables: {
          financeSpaceId: selectedSpace?.id,
        },
      },
    ],
    awaitRefetchQueries: true,
  });

  const config = transactionCategoryConfig[type];
  const color = config.color;

  // Синхронизация данных при открытии модального окна
  useEffect(() => {
    if (!isOpen) return;

    setForm({
      amount: String(amount),
      comment: comment ?? "",
      categoryId: categoryID ?? "",
    });

    setSelectedDate(date ? new Date(date) : new Date());
  }, [isOpen, amount, comment, categoryID, date]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.amount || Number(form.amount) <= 0) {
      toast.error("Введите корректную сумму");
      return;
    }

    if (!form.categoryId) {
      toast.error("Выберите категорию");
      return;
    }

    if (!selectedDate) {
      toast.error("Выберите дату");
      return;
    }

    try {
      await updateTransaction({
        variables: {
          id: transactionID,
          input: {
            amount: Number(form.amount),
            comment: form.comment,
            categoryId: form.categoryId,
            type,
            date: selectedDate.toISOString(),
          },
        },
      });

      toast.success("Транзакция обновлена");
      setIsOpen(false);
    } catch (error) {
      console.error(error);
      toast.error("Не удалось обновить транзакцию");
    }
  };

  return (
    <>
      <button
        type="button"
        className="flex h-5 w-5 cursor-pointer items-center justify-center"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
      >
        <Pencil size={16} color="white" />
      </button>

      <MainModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        maxWidth="max-w-lg"
      >
        <form className="flex flex-col gap-y-5" onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold">Редактировать транзакцию</h2>

          {/* Сумма */}
          <label>
            <span className="mb-2 block text-sm font-semibold">Сумма</span>

            <span
              className={`${color.border} flex items-center gap-x-4 rounded-lg border border-gray-400 p-5`}
            >
              <Wallet className={color.text} />

              <input
                name="amount"
                type="number"
                min="0"
                step="any"
                required
                value={form.amount}
                onChange={handleChange}
                placeholder="Введите сумму"
                className="w-full bg-transparent outline-none"
              />
            </span>
          </label>

          {/* Категория */}
          <TransactionFormCategory
            color={color}
            transactionType={type}
            initialCategoryId={categoryID}
            onChange={(category) =>
              setForm((prev) => ({
                ...prev,
                categoryId: category?.id ?? "",
              }))
            }
          />

          {/* Комментарий */}
          <label>
            <span className="mb-2 block text-sm font-semibold">
              Комментарий (необязательно)
            </span>

            <span
              className={`${color.border} flex gap-x-4 rounded-lg border border-gray-400 p-5`}
            >
              <MessageCircle className={color.text} />

              <textarea
                name="comment"
                value={form.comment}
                onChange={handleChange}
                placeholder="Комментарий"
                className="w-full resize-none bg-transparent outline-none"
              />
            </span>
          </label>

          {/* Дата */}
          <label>
            <span className="mb-2 block text-sm font-semibold">Дата</span>

            <span
              className={`${color.border} relative flex items-center gap-x-4 rounded-lg border border-gray-400 p-5`}
            >
              <CalendarDays className={color.text} />

              <DatePicker
                selected={selectedDate}
                onChange={(date: Date | null) => setSelectedDate(date)}
                dateFormat="dd.MM.yyyy"
                className="w-full bg-transparent outline-none"
              />
            </span>
          </label>

          {/* Кнопки */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-full rounded-lg border border-gray-400 py-4"
            >
              Отмена
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#0f7a4f] py-4 font-bold text-white disabled:opacity-50"
            >
              {loading ? "Сохранение..." : "Сохранить"}
            </button>
          </div>
        </form>
      </MainModal>
    </>
  );
}
