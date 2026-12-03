"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { useQuery } from "@apollo/client/react";
import { FinanceSpaceType } from "@/graphql/types/financeSpaces";
import { FINANCE_SPACES } from "@/graphql/queries/finance/queries/financeSpaces";

interface FinanceSpacesResponse {
  financeSpaces: FinanceSpaceType[];
}

interface FinanceSpaceContextType {
  financeSpaces: FinanceSpaceType[];
  setFinanceSpaces: (spaces: FinanceSpaceType[]) => void;
  selectedSpace: FinanceSpaceType | null;
  setSelectedSpace: (space: FinanceSpaceType | null) => void;
  loading: boolean;
}

const FinanceSpaceContext = createContext<FinanceSpaceContextType | null>(null);

export function FinanceSpaceProvider({ children }: { children: ReactNode }) {
  const [selectedSpace, setSelectedSpace] = useState<FinanceSpaceType | null>(
    null,
  );

  const { data, loading } = useQuery<FinanceSpacesResponse>(FINANCE_SPACES);

  const financeSpaces = data?.financeSpaces ?? [];

  return (
    <FinanceSpaceContext.Provider
      value={{
        financeSpaces,
        setFinanceSpaces: () => {},
        selectedSpace,
        setSelectedSpace,
        loading,
      }}
    >
      {children}
    </FinanceSpaceContext.Provider>
  );
}

export function useFinanceSpace() {
  const context = useContext(FinanceSpaceContext);

  if (!context) {
    throw new Error("useFinanceSpace must be used inside FinanceSpaceProvider");
  }

  return context;
}
