import { Link } from "@/i18n/navigation";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { Settings } from "lucide-react";
import FinanceSpace from "./space/finance-space";

export default function FinanceTop() {
  const { selectedSpace } = useFinanceSpace();
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2.5">
          <h2 className="font-semibold text-2xl">Финансы</h2>
          <Link
            href={`/dashboard/finance/${selectedSpace?.slug}/settings`}
            className="cursor-pointer"
          >
            <Settings />
          </Link>
        </div>
        <FinanceSpace />
      </div>
    </>
  );
}
