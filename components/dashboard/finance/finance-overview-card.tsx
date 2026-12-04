"use client";

import { TransactionType } from "@/graphql/queries/finance/types/transaction";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { useFinanceTransactions } from "@/lib/hooks/use-finance-transactions";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

type ModalMode = "select" | "direct";

interface FinanceOverviewCardProps {
  selectedDate: Date;
  handleOpenModal: (type: TransactionType, mode: ModalMode) => any;
}

export default function FinanceOverviewCard({
  selectedDate,
  handleOpenModal,
}: FinanceOverviewCardProps) {
  const { selectedSpace, loading: spacesLoading } = useFinanceSpace();

  const {
    data: transactionsData,
    loading: transactionsLoading,
    error: transactionsError,
  } = useFinanceTransactions();

  const transactions = transactionsData?.transactions ?? [];

  const income = transactions.reduce(
    (total, transaction) =>
      transaction.type === "INCOME" ? total + transaction.amount : total,
    0,
  );

  const expense = transactions.reduce(
    (total, transaction) =>
      transaction.type === "EXPENSE" ? total + transaction.amount : total,
    0,
  );

  const balance = income - expense;

  const expensePercentage =
    income > 0 ? Math.min((expense / income) * 100, 100) : 0;

  const remainingPercentage = 100 - expensePercentage;

  const getDateKey = (date: Date | string) => {
    if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return date;
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    const year = parsedDate.getFullYear();
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const day = String(parsedDate.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const selectedDateKey = getDateKey(selectedDate);
  const dailyTransactions = transactions.filter(
    (transaction) => getDateKey(transaction.date) === selectedDateKey,
  );

  const dailyOperationCount = dailyTransactions.length;

  // Доходы выбранного дня
  const dailyIncomes = dailyTransactions.filter(
    (transaction) => transaction.type === "INCOME",
  );

  const dailyExpenses = dailyTransactions.filter(
    (transaction) => transaction.type === "EXPENSE",
  );
  const dailyIncome = dailyIncomes.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  const dailyExpense = dailyExpenses.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  return (
    <div className="bg-[#0f7a4f] z-10 overflow-hidden  relative mb-6 rounded-lg p-7.5 text-white">
      <div className="absolute w-90 h-90 -z-10 -top-30.5 -right-28.5 ">
        <img src={"/card-finance.png"} />
      </div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-x-2.5 items-center">
          <span className="text-lg font-semibold">Каржы есебы:</span>
          <span className="py-1.5 px-4 bg-[#3A926F] rounded-full">
            {selectedSpace?.name}
          </span>
        </div>
        <button
          type="button"
          className="bg-white cursor-pointer py-2 px-4 rounded-full text-black"
          onClick={() => handleOpenModal("income", "select")}
        >
          + Косу
        </button>
      </div>
      <div className="flex items-center gap-x-8 justify-between">
        <div className="flex  w-full max-w-84.5 flex-col gap-y-4.5">
          <div className="flex flex-col gap-y-1">
            <span className="text-sm opacity-80">Ағымдағы баланс</span>
            <span className="font-extrabold text-6xl">{balance} тг</span>
          </div>
          <div className="flex flex-col gap-y-2">
            <span className="w-full flex gap-x-1 items-center">
              <span
                className="rounded-l-full h-2 bg-white"
                style={{ flex: remainingPercentage }}
              />

              <span
                className="rounded-r-full h-2 bg-red-200"
                style={{ flex: expensePercentage }}
              />
            </span>

            <span className="text-sm opacity-80">
              Табыстың {Math.round(expensePercentage)}%-ы жұмсалды
            </span>
          </div>
        </div>
        <div className="flex  flex-col w-full max-w-80 gap-y-2.5">
          <div className="bg-[#3A926F] relative -z-20 w-full flex items-center gap-x-3 p-4 rounded-lg">
            <span className="flex items-center justify-center bg-white rounded-full w-10 h-10">
              <ArrowUpRight color="#0f7a4f" />
            </span>
            <span className="flex flex-col gap-y-0.5">
              <span className="text-sm">Табыс</span>
              <span className="text-2xl font-bold">
                {dailyIncome.toLocaleString("ru-RU")} тг
              </span>
            </span>
          </div>
          <div className="bg-[#3A926F] w-full relative -z-20 flex items-center gap-x-3 p-4 rounded-lg">
            <span className="flex items-center justify-center bg-white rounded-full w-10 h-10">
              <ArrowDownRight color="#932B12" />
            </span>
            <span className="flex flex-col gap-y-0.5">
              <span className="text-sm">Шығын</span>
              <span className="text-2xl font-bold">
                {dailyExpense.toLocaleString("ru-RU")} тг
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
