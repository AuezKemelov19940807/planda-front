import {
  Transaction,
  TransactionType,
} from "@/graphql/transaction/types/get-transactions";
import FinanceTransactionItem from "./finance-transaction-item";

type Props = {
  title: string;
  items: Transaction[];
  type: TransactionType;
  total: number;
  action: () => void;
};

export default function FinanceTransactionList({
  title,
  items,
  type,
  total,
  action,
}: Props) {
  const isIncome = type === "INCOME";

  const iconBg = isIncome ? "bg-green-500" : "bg-red-500";
  const color = isIncome ? "text-green-500" : "text-red-500";
  console.log(items);
  return (
    <div className="flex flex-col flex-1 w-full">
      <div className="dark:bg-[#0D1012] border rounded-lg border-light-gray dark:border-dark-gray">
        <div className="flex items-center justify-between px-4 py-3.5">
          <span className="font-bold text-lg">{title}</span>

          <button
            type="button"
            onClick={action}
            className="text-green-700 font-semibold"
          >
            + Қосу
          </button>
        </div>

        <ul>
          {items.length > 0 ? (
            items.map((item) => (
              <FinanceTransactionItem
                key={item.id}
                transaction={item}
                iconBg={iconBg}
              />
            ))
          ) : (
            <li className="border-t border-light-gray dark:border-dark-gray py-8 px-4 text-center">
              <p className="text-sm text-zinc-500">Әзірге операциялар жоқ</p>
              <p className="text-xs text-zinc-400 mt-1">
                Жаңа операция қосу үшін «+ Қосу» батырмасын басыңыз
              </p>
            </li>
          )}
        </ul>

        <div className="border-t border-light-gray dark:border-dark-gray px-4 py-3 flex justify-between">
          <span className="text-sm text-zinc-500">
            {isIncome ? "Күндік жалпы табыс:" : "Күндік жалпы шығын:"}
          </span>

          <span className={`font-semibold ${color}`}>
            {total.toLocaleString("ru-RU")} тг
          </span>
        </div>
      </div>
    </div>
  );
}
