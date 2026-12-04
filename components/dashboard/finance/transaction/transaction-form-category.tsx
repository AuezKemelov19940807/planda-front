"use client";
import { useClickOutside } from "@/lib/hooks/useClickOutside";
import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import "react-datepicker/dist/react-datepicker.css";
import { Shapes, ChevronDown, CirclePlus } from "lucide-react";

import { ColorStyles } from "./types/color-type";
import { transactionCategoryConfig } from "./transaction-category-config";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";
import { useQuery } from "@apollo/client/react";
import { CATEGORIES } from "@/graphql/category/queries/category-items";
import CategoryIcon from "@/components/common/CategoryIcon";
import { Link } from "@/i18n/navigation";

interface TransactionFormCategoryProps {
  color: ColorStyles;
  transactionType: "INCOME" | "EXPENSE";
  onChange: (category: CategoryProps | null) => void;
}

export default function TransactionFormCategory({
  color,
  transactionType,
  onChange,
}: TransactionFormCategoryProps) {
  const { selectedSpace } = useFinanceSpace();

  const { data, loading, error } = useQuery<CategoryResponseProps>(CATEGORIES, {
    variables: {
      financeSpaceId: selectedSpace?.id,
    },
    skip: !selectedSpace?.id,
    fetchPolicy: "cache-and-network",
  });

  const categories: CategoryProps[] = (data?.categories ?? []).filter(
    (category) =>
      category.type === (transactionType === "INCOME" ? "INCOME" : "EXPENSE"),
  );

  const [isCategoryOpen, setIsCategoryOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryProps | null>(null);
  const ref = useClickOutside<HTMLLabelElement>(() => setIsCategoryOpen(false));
  const config = transactionCategoryConfig[transactionType];

  const { activeBorder, scrollClass } = config;
  const toggleCategoryDropdown = () => {
    setIsCategoryOpen(!isCategoryOpen);
  };

  const handleCategorySelect = (category: CategoryProps) => {
    setSelectedCategory(category);
    onChange(category);
    setIsCategoryOpen(false);
  };
  return (
    <label className="relative" htmlFor="" ref={ref}>
      <span className="text-sm font-semibold ">Категория</span>
      <div
        onClick={toggleCategoryDropdown}
        className={` ${isCategoryOpen ? activeBorder : "border-gray-400"} flex cursor-pointer border p-5 max-h-16.25   rounded-lg items-center gap-x-4 justify-between`}
      >
        <span className="flex items-center gap-x-4">
          {selectedCategory ? (
            <>
              <span
                className={`${color.bg} w-10 h-10 rounded-full flex items-center justify-center`}
              >
                <CategoryIcon
                  name={selectedCategory.icon}
                  size={20}
                  className="text-white"
                />
              </span>
              <span>{selectedCategory.name}</span>
            </>
          ) : (
            <>
              <Shapes className={color.text} />
              <span className="text-gray-500">Выберите категорию</span>
            </>
          )}
        </span>

        <span
          className={`transition-transform ${isCategoryOpen ? "rotate-180" : ""}`}
        >
          <ChevronDown className={color.text} />
        </span>
      </div>
      <AnimatePresence>
        {isCategoryOpen && (
          <div
            className={`${isCategoryOpen ? activeBorder : "border-gray-400"} ${scrollClass} rounded-lg mt-2 overflow-hidden absolute w-full z-10 bg-white dark:bg-[#0D1012]  border`}
          >
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className={`   overflow-y-auto `}
            >
              <ul className={`${scrollClass}  max-h-75 overflow-y-auto`}>
                {categories.map((category) => {
                  return (
                    <li
                      key={category.id}
                      onClick={() => handleCategorySelect(category)}
                      className="flex items-center gap-x-4 px-4 py-2 hover:bg-gray-100 dark:hover:bg-dark-gray cursor-pointer"
                    >
                      <span
                        className={`${color.bg} w-10 h-10 rounded-full flex items-center justify-center`}
                      >
                        <CategoryIcon
                          name={category.icon ?? undefined}
                          size={20}
                          className="text-white"
                        />
                      </span>
                      <span>{category.name}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t flex items-center justify-center border-gray-200 dark:border-gray-700">
                <Link
                  href="/dashboard/finance/personal/settings"
                  className={`flex items-center gap-x-3 px-4 py-3 ${color.text} hover:bg-gray-100 dark:hover:bg-dark-gray transition-colors`}
                >
                  <CirclePlus size={20} />
                  <span className="text-sm font-medium">
                    Добавить категорию
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </label>
  );
}
