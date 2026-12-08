import CategoryIcon from "@/components/common/CategoryIcon";
import { Transaction } from "@/graphql/transaction/types/get-transactions";
import { Trash2, Pencil } from "lucide-react";
import TransactionDelete from "./transaction-delete";
import UpdateTransaction from "./transaction-update";

type Props = {
  transaction: Transaction;
  iconBg: string;
};

export default function FinanceTransactionItem({ transaction, iconBg }: Props) {
  return (
    <div className="relative group ">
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
      <div className={`absolute top-0 left-0 w-full h-full`}>
        <div
          className={`absolute top-0 left-0 w-full h-full  group-hover:opacity-90 transition-all duration-300  group-hover:${iconBg}`}
        ></div>
        <div className={`absolute  w-full h-full`}>
          <div
            className={`absolute flex items-center gap-x-2.5 w-fit transition-all duration-300 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-3`}
          >
            {/* UPDATE */}
            <UpdateTransaction
              transactionID={transaction.id}
              amount={transaction.amount}
              comment={transaction.comment}
              categoryID={transaction.category?.id}
              date={transaction.date}
              type={transaction.type}
            />
            {/* DELETE */}
            <TransactionDelete transactionID={transaction.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
