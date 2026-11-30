import { FinanceSpaceProvider } from "@/lib/contexts/finance-space-context";
import { ReactNode } from "react";

export default function FinanceLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <FinanceSpaceProvider>
      {children}
      {modal}
    </FinanceSpaceProvider>
  );
}
