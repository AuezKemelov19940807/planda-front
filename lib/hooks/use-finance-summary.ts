import { useMemo } from "react";
import { Transaction } from "@/graphql/transaction/types/get-transactions";

function getDateKey(date: Date | string): string {
  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return date;
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function useFinanceSummary(
  transactions: Transaction[],
  selectedDate: Date,
) {
  return useMemo(() => {
    const selectedDateKey = getDateKey(selectedDate);

    const dailyTransactions = transactions.filter(
      (transaction) => getDateKey(transaction.date) === selectedDateKey,
    );

    const dailyIncomes = dailyTransactions.filter(
      (transaction) => transaction.type === "INCOME",
    );

    const dailyExpenses = dailyTransactions.filter(
      (transaction) => transaction.type === "EXPENSE",
    );

    const income = transactions
      .filter((transaction) => transaction.type === "INCOME")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const expense = transactions
      .filter((transaction) => transaction.type === "EXPENSE")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const dailyIncome = dailyIncomes.reduce(
      (sum, transaction) => sum + transaction.amount,
      0,
    );

    const dailyExpense = dailyExpenses.reduce(
      (sum, transaction) => sum + transaction.amount,
      0,
    );
    const expensePercentage =
      income > 0 ? Math.min((expense / income) * 100, 100) : 0;

    return {
      income,
      expense,
      balance: income - expense,
      dailyTransactions,
      dailyIncomes,
      dailyExpenses,
      dailyIncome,
      dailyExpense,
      dailyOperationCount: dailyTransactions.length,
      remainingPercentage: 100 - expensePercentage,
      expensePercentage:
        income > 0 ? Math.min((expense / income) * 100, 100) : 0,
    };
  }, [transactions, selectedDate]);
}
