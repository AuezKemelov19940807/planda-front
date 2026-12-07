import CategoryIcon from "@/components/common/CategoryIcon";
import { Transaction } from "@/graphql/transaction/types/get-transactions";

type Props = {
  transaction: Transaction;
  iconBg: string;
};

export default function FinanceTransactionItem({ transaction, iconBg }: Props) {
  return (
    <li className="border-t px-2 md:px-4 py-2.5 md:py-3.5 border-light-gray dark:border-dark-gray flex justify-between">
      <div className="flex gap-x-4 items-center">
        <span
          className={`${iconBg} flex w-8  h-8 md:h-10 md:w-10 items-center justify-center rounded-full`}
        >
          <CategoryIcon
            color="white"
            name={transaction.category?.icon ?? "CircleHelp"}
          />
        </span>

        <span className="flex flex-col text-sm md:text-base">
          <span>{transaction.category?.name ?? "Без категории"}</span>

          <span className="text-zinc-600 text-xs md:text-sm">
            {transaction.comment ?? ""}
          </span>
        </span>
      </div>

      <div className="flex flex-col">
        <span className="pr-2 md:pr-5 text-sm md:text-base">
          {transaction.amount.toLocaleString("ru-RU")} тг
        </span>

        <span className="flex justify-end text-zinc-600 text-xs md:text-sm">
          {new Date(transaction.date).toLocaleTimeString("ru-RU", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </li>
  );
}
