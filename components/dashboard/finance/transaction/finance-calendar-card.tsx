"use client";

import DashboardCalendar from "../dashboard-calendar";
import { useFinanceTransactions } from "@/lib/hooks/use-finance-transactions";
import { useFinanceSummary } from "@/lib/hooks/use-finance-summary";

interface FinanceCalendarCardProps {
  selectedDate: Date;
  onChange: (date: Date) => void;
}

export default function FinanceCalendarCard({
  selectedDate,
  onChange,
}: FinanceCalendarCardProps) {
  const { data: transactionsData, loading, error } = useFinanceTransactions();

  const transactions = transactionsData?.transactions ?? [];

  const { dailyIncome, dailyExpense, dailyOperationCount } = useFinanceSummary(
    transactions,
    selectedDate,
  );

  const formattedDate = selectedDate.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex-2/5 h-fit dark:bg-[#0D1012] border rounded-lg border-light-gray dark:border-dark-gray p-5">
      <DashboardCalendar value={selectedDate} onChange={onChange} />

      <div className="border-t pt-4 flex flex-col gap-y-2.5">
        <div className="font-extrabold">
          <span>{formattedDate} · </span>
          <span>{loading ? "..." : dailyOperationCount} операций</span>
        </div>

        {error ? (
          <p className="text-sm text-red-600">Не удалось загрузить операции</p>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-[#0B6B45]">
              Табыс +{dailyIncome.toLocaleString("ru-RU")} тг
            </span>

            <span className="text-red-700">
              Шығын −{dailyExpense.toLocaleString("ru-RU")} тг
            </span>
          </div>
        )}

        <div className="flex gap-x-4">
          <span className="flex gap-x-2.5 items-center">
            <span className="w-2.5 h-2.5 bg-[#0B6B45] rounded-full" />
            <span className="text-[#0B6B45]">Табыс</span>
          </span>

          <span className="flex gap-x-2.5 items-center">
            <span className="w-2.5 h-2.5 bg-red-700 rounded-full" />
            <span className="text-red-700">Шығын</span>
          </span>
        </div>
      </div>
    </div>
  );
}
