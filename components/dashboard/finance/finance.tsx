"use client";
import { useQuery } from "@apollo/client/react";
import { useState, useEffect } from "react";
import "react-calendar/dist/Calendar.css";
import { FINANCE_SPACES } from "@/graphql/queries/finance/queries/financeSpaces";
import { FinanceSpaceResponseType } from "@/graphql/types/financeSpaces";
import { Wallet } from "lucide-react";
import FinanceTransactionList from "./transaction/finance-transaction-list";
import { TransactionModalContent } from "./transaction/transaction-modal-content";

import DashboardCalendar from "./dashboard-calendar";
import MainModal from "../../ui/main-modal";

import { useFinanceTransactions } from "@/lib/hooks/use-finance-transactions";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import FinanceOverviewCard from "./finance-overview-card";

import FinanceTop from "./finance-top";
import { useFinanceSummary } from "@/lib/hooks/use-finance-summary";
import { TransactionType } from "@/graphql/transaction/types/get-transactions";
import FinanceCalendarCard from "./transaction/finance-calendar-card";

export default function Finance() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  type ModalMode = "select" | "direct";
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const [transactionType, setTransactionType] =
    useState<TransactionType>("INCOME");

  const [modalMode, setModalMode] = useState<ModalMode>("select");

  const handleOpenModal = (
    type: TransactionType,
    mode: ModalMode = "direct",
  ) => {
    setTransactionType(type);
    setModalMode(mode);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const {
    data: transactionsData,
    loading: transactionsLoading,
    error: transactionsError,
  } = useFinanceTransactions();

  const {
    data: spacesData,
    loading: spacesLoading,
    error: spacesError,
  } = useQuery<FinanceSpaceResponseType>(FINANCE_SPACES);

  const { setFinanceSpaces, selectedSpace, setSelectedSpace } =
    useFinanceSpace();
  const transactions = transactionsData?.transactions ?? [];

  const summary = useFinanceSummary(transactions, selectedDate);

  return (
    <div>
      <div className="flex flex-col gap-x-5 mb-5">
        {/* Finance top */}
        <FinanceTop />
      </div>

      <div className="flex gap-x-6">
        <div className="max-w-3/5 w-full">
          {/* Finance Overview Card */}
          <FinanceOverviewCard
            selectedDate={selectedDate}
            handleOpenModal={handleOpenModal}
          />
          {/* Transaction List */}
          <div className="flex gap-x-6">
            <FinanceTransactionList
              title="Табыстар"
              type="INCOME"
              items={summary.dailyIncomes}
              total={summary.dailyIncome}
              action={() => handleOpenModal("INCOME")}
            />

            <FinanceTransactionList
              title="Шығындар"
              type="EXPENSE"
              items={summary.dailyExpenses}
              total={summary.dailyExpense}
              action={() => handleOpenModal("EXPENSE")}
            />
          </div>
        </div>
        {/* Calendar */}
        <FinanceCalendarCard
          selectedDate={selectedDate}
          onChange={setSelectedDate}
        />
      </div>

      <MainModal open={isModalOpen} onClose={handleCloseModal}>
        <TransactionModalContent
          onClose={handleCloseModal}
          transactionType={transactionType}
          setTransactionType={setTransactionType}
          modalMode={modalMode}
        />
      </MainModal>
    </div>
  );
}
