"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { FinanceSpaceType } from "@/graphql/types/financeSpaces";

interface FinanceSpaceContextType {
  financeSpaces: FinanceSpaceType[];
  setFinanceSpaces: (spaces: FinanceSpaceType[]) => void;
  selectedSpace: FinanceSpaceType | null;
  setSelectedSpace: (space: FinanceSpaceType) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

const FinanceSpaceContext = createContext<FinanceSpaceContextType | null>(null);

export function FinanceSpaceProvider({ children }: { children: ReactNode }) {
  const [financeSpaces, setFinanceSpaces] = useState<FinanceSpaceType[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<FinanceSpaceType | null>(
    null,
  );

  const [loading, setLoading] = useState(true);

  return (
    <FinanceSpaceContext.Provider
      value={{

          financeSpaces,
        setFinanceSpaces,

        selectedSpace,
        setSelectedSpace,
        loading,
        setLoading,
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
