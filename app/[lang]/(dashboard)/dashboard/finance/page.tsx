import Finance from "@/components/dashboard/finance/finance";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Финансы",
  description: "Управление доходами и расходами",
};

export default function FinancePage() {
  return <Finance />;
}
