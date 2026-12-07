"use client";

import { useQuery } from "@apollo/client/react";

import { TRANSACTIONS } from "@/graphql/transaction/queries/transactions";

import { useFinanceSpace } from "../contexts/finance-space-context";
import { GetTransaction } from "@/graphql/transaction/types/get-transactions";

export function useFinanceTransactions() {
  const { selectedSpace } = useFinanceSpace();

  return useQuery<GetTransaction>(TRANSACTIONS, {
    variables: {
      financeSpaceId: selectedSpace?.id ?? "",
    },
    skip: !selectedSpace?.id,
  });
}
