export interface GetTransaction {
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  amount: number;
  date: string;
  financeSpaceId: string;
  type: TransactionType;
  comment: string | null;
  category: CategoryProps | null;
}

export type TransactionType = "INCOME" | "EXPENSE";
