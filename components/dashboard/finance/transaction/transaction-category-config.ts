import "react-datepicker/dist/react-datepicker.css";
import { LucideIcon } from "lucide-react";
import { ColorStyles } from "./types/color-type";

type TransactionCategoryConfig = {
  color: ColorStyles;
  activeBorder: string;
  scrollClass: string;
};

export const transactionCategoryConfig: Record<
  "INCOME" | "EXPENSE",
  TransactionCategoryConfig
> = {
  INCOME: {
    scrollClass: "custom-scroll-green",
    color: {
      text: "text-green-500",
      border: "focus-within:border-green-500",
      bg: "bg-green-500",
    },
    activeBorder: "border-green-500",
  },

  EXPENSE: {
    color: {
      text: "text-red-500",
      border: "focus-within:border-red-500",
      bg: "bg-red-500",
    },
    activeBorder: "border-red-500",
    scrollClass: "custom-scroll-red",
  },
};
