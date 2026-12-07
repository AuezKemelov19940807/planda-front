"use client";

import "react-datepicker/dist/react-datepicker.css";
import { Wallet, MessageCircle, CalendarDays } from "lucide-react";
import { useState } from "react";
import DatePicker from "react-datepicker";

import TransactionFormCategory from "./transaction-form-category";
import { ColorStyles } from "./types/color-type";
import { toast } from "sonner";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { useMutation } from "@apollo/client/react";
import { CREATE_TRANSACTION } from "@/graphql/transaction/mutations/create-transaction";
import { transactionCategoryConfig } from "./transaction-category-config";
import { TRANSACTIONS } from "@/graphql/transaction/queries/transactions";

interface TransactionFormProps {
  transactionType: "INCOME" | "EXPENSE";
}

export default function TransactionForm({
  transactionType,
}: TransactionFormProps) {
  const { selectedSpace } = useFinanceSpace();
  const [createTransaction, { loading }] = useMutation(CREATE_TRANSACTION, {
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
  const [date, setDate] = useState<Date | null>(new Date());
  const [amount, setAmount] = useState("");
  const [comment, setComment] = useState<string>("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryProps | null>(null);

  const config = transactionCategoryConfig[transactionType];
  const color = config.color;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedSpace?.id) {
      toast.error("Пространство не выбрано");
      return;
    }

    if (!selectedCategory) {
      toast.error("Выберите категорию");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      toast.error("Введите корректную сумму");
      return;
    }

    try {
      await createTransaction({
        variables: {
          input: {
            amount: Number(amount),
            comment: comment,
            categoryId: selectedCategory.id,
            financeSpaceId: selectedSpace.id,
            type: transactionType === "INCOME" ? "INCOME" : "EXPENSE",
            date: new Date().toISOString(),
          },
        },
      });

      toast.success("Транзакция создана");

      setAmount("");
      setSelectedCategory(null);
    } catch (error) {
      toast.error("Не удалось создать транзакцию");
      console.error(error);
    }
  };

  return (
    <div className="mt-6">
      <form className="flex flex-col gap-y-5" onSubmit={handleSubmit}>
        <label htmlFor="">
          <span className="text-sm font-semibold ">Сумма</span>
          <span
            className={`${color.border} flex border p-5 border-gray-400  rounded-lg items-center gap-x-4`}
          >
            <Wallet className={color.text} />
            <input
              className="w-full outline-none bg-transparent"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Введите сумму"
            />
          </span>
        </label>
        {/* Transaction Form Category */}
        <TransactionFormCategory
          color={color}
          transactionType={transactionType}
          onChange={setSelectedCategory}
        />
        <label htmlFor="">
          <span className="text-sm font-semibold ">
            Комментарий (необязательно)
          </span>
          <span
            className={`flex border p-5 border-gray-400 ${color.border} rounded-lg gap-x-4`}
          >
            <MessageCircle className={color.text} />
            <textarea
              className="w-full outline-none bg-transparent resize-none"
              placeholder="Комментарий"
              onChange={(e) => setComment(e.target.value)}
            />
          </span>
        </label>
        <label htmlFor="">
          <span className="text-sm font-semibold "> Дата </span>
          <span
            className={`flex border relative p-5 border-gray-400 ${color.border} rounded-lg items-center gap-x-4`}
          >
            <CalendarDays className={color.text} />

            <DatePicker
              selected={date}
              onChange={(date: Date | null) => setDate(date)}
              dateFormat="dd.MM.yyyy"
              className="w-full outline-none bg-transparent"
            />
          </span>
        </label>

        <button
          className="bg-[#0f7a4f] text-white w-full font-bold py-4  rounded-lg"
          disabled={loading}
          type="submit"
        >
          {loading ? "Сохранение..." : "Добавить транзакцию"}
        </button>
      </form>
    </div>
  );
}
