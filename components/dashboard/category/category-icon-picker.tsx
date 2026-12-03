"use client";

import {
  ShoppingCart,
  Utensils,
  Car,
  House,
  HeartPulse,
  GraduationCap,
  Gamepad2,
  Shirt,
  Coffee,
  Plane,
  Gift,
  BriefcaseBusiness,
  Wallet,
  Banknote,
  TrendingUp,
  Laptop,
  Smartphone,
  Dumbbell,
  PawPrint,
  Baby,
  Wrench,
  Zap,
  Bus,
  Fuel,
  PiggyBank,
  Receipt,
  BookOpen,
  LaptopMinimal,
  HandCoins,
  ChartNoAxesCombined,
  CircleDollarSign,
  Building2,
  Coins,
  Landmark,
  Wifi,
  Tv,
  Music,
  Film,
  Pill,
  Stethoscope,
  Scissors,
  Footprints,
  Bike,
  Train,
  PlaneTakeoff,
  Armchair,
  Paintbrush,
  Hammer,
  Droplets,
  Flame,
  Package,
  ShoppingBag,
  CreditCard,
  Heart,
  Code,
  Monitor,
  Store,
  Percent,
  Award,
  Trophy,
  Handshake,
  Users,
  Briefcase,
  CalendarDays,
  FileText,
  WalletCards,
  Rocket,
  Truck,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type CategoryType = "INCOME" | "EXPENSE";

interface CategoryIconItem {
  name: string;
  label: string;
  Icon: LucideIcon;
  type?: CategoryType;
}

export const CATEGORY_ICONS: CategoryIconItem[] = [
  // ================= EXPENSE =================
  {
    name: "ShoppingCart",
    label: "Покупки",
    Icon: ShoppingCart,
    type: "EXPENSE",
  },
  { name: "Utensils", label: "Еда", Icon: Utensils, type: "EXPENSE" },
  { name: "Car", label: "Автомобиль", Icon: Car, type: "EXPENSE" },
  { name: "House", label: "Жильё", Icon: House, type: "EXPENSE" },
  { name: "HeartPulse", label: "Здоровье", Icon: HeartPulse, type: "EXPENSE" },
  {
    name: "GraduationCap",
    label: "Образование",
    Icon: GraduationCap,
    type: "EXPENSE",
  },
  { name: "Gamepad2", label: "Игры", Icon: Gamepad2, type: "EXPENSE" },
  { name: "Shirt", label: "Одежда", Icon: Shirt, type: "EXPENSE" },
  { name: "Coffee", label: "Кафе", Icon: Coffee, type: "EXPENSE" },
  { name: "Plane", label: "Путешествия", Icon: Plane, type: "EXPENSE" },
  { name: "Gift", label: "Подарки", Icon: Gift, type: "EXPENSE" },
  { name: "Smartphone", label: "Телефон", Icon: Smartphone, type: "EXPENSE" },
  { name: "Dumbbell", label: "Спорт", Icon: Dumbbell, type: "EXPENSE" },
  { name: "PawPrint", label: "Животные", Icon: PawPrint, type: "EXPENSE" },
  { name: "Baby", label: "Дети", Icon: Baby, type: "EXPENSE" },
  { name: "Wrench", label: "Ремонт", Icon: Wrench, type: "EXPENSE" },
  { name: "Zap", label: "Электричество", Icon: Zap, type: "EXPENSE" },
  { name: "Bus", label: "Транспорт", Icon: Bus, type: "EXPENSE" },
  { name: "Fuel", label: "Бензин", Icon: Fuel, type: "EXPENSE" },
  { name: "Receipt", label: "Счета", Icon: Receipt, type: "EXPENSE" },
  { name: "BookOpen", label: "Книги", Icon: BookOpen, type: "EXPENSE" },
  { name: "Wifi", label: "Интернет", Icon: Wifi, type: "EXPENSE" },
  { name: "Tv", label: "Телевидение", Icon: Tv, type: "EXPENSE" },
  { name: "Music", label: "Музыка", Icon: Music, type: "EXPENSE" },
  { name: "Film", label: "Кино", Icon: Film, type: "EXPENSE" },
  { name: "Pill", label: "Лекарства", Icon: Pill, type: "EXPENSE" },
  { name: "Stethoscope", label: "Врач", Icon: Stethoscope, type: "EXPENSE" },
  { name: "Scissors", label: "Салон", Icon: Scissors, type: "EXPENSE" },
  { name: "Footprints", label: "Обувь", Icon: Footprints, type: "EXPENSE" },
  { name: "Bike", label: "Велосипед", Icon: Bike, type: "EXPENSE" },
  { name: "Train", label: "Поезд", Icon: Train, type: "EXPENSE" },
  {
    name: "PlaneTakeoff",
    label: "Авиабилеты",
    Icon: PlaneTakeoff,
    type: "EXPENSE",
  },
  {
    name: "Building2",
    label: "Недвижимость",
    Icon: Building2,
    type: "EXPENSE",
  },
  { name: "Armchair", label: "Мебель", Icon: Armchair, type: "EXPENSE" },
  { name: "Paintbrush", label: "Дизайн", Icon: Paintbrush, type: "EXPENSE" },
  { name: "Hammer", label: "Инструменты", Icon: Hammer, type: "EXPENSE" },
  { name: "Droplets", label: "Вода", Icon: Droplets, type: "EXPENSE" },
  { name: "Flame", label: "Газ", Icon: Flame, type: "EXPENSE" },
  { name: "Package", label: "Доставка", Icon: Package, type: "EXPENSE" },
  {
    name: "ShoppingBag",
    label: "Маркетплейсы",
    Icon: ShoppingBag,
    type: "EXPENSE",
  },
  { name: "Baby", label: "Детские товары", Icon: Baby, type: "EXPENSE" },
  { name: "Wallet", label: "Банковские услуги", Icon: Wallet, type: "EXPENSE" },
  { name: "CreditCard", label: "Кредит", Icon: CreditCard, type: "EXPENSE" },
  { name: "HandCoins", label: "Долги", Icon: HandCoins, type: "EXPENSE" },
  { name: "Heart", label: "Благотворительность", Icon: Heart, type: "EXPENSE" },

  // ================= INCOME =================
  { name: "Wallet", label: "Зарплата", Icon: Wallet, type: "INCOME" },
  {
    name: "BriefcaseBusiness",
    label: "Бизнес",
    Icon: BriefcaseBusiness,
    type: "INCOME",
  },
  { name: "TrendingUp", label: "Инвестиции", Icon: TrendingUp, type: "INCOME" },
  { name: "Banknote", label: "Наличные", Icon: Banknote, type: "INCOME" },
  { name: "HandCoins", label: "Подработка", Icon: HandCoins, type: "INCOME" },
  {
    name: "ChartNoAxesCombined",
    label: "Прибыль",
    Icon: ChartNoAxesCombined,
    type: "INCOME",
  },
  {
    name: "CircleDollarSign",
    label: "Доход",
    Icon: CircleDollarSign,
    type: "INCOME",
  },
  { name: "Building2", label: "Аренда", Icon: Building2, type: "INCOME" },
  { name: "Coins", label: "Бонусы", Icon: Coins, type: "INCOME" },
  { name: "Landmark", label: "Банк", Icon: Landmark, type: "INCOME" },
  { name: "Gift", label: "Подарки", Icon: Gift, type: "INCOME" },
  { name: "Laptop", label: "Фриланс", Icon: Laptop, type: "INCOME" },
  { name: "Code", label: "Программирование", Icon: Code, type: "INCOME" },
  { name: "Monitor", label: "IT-услуги", Icon: Monitor, type: "INCOME" },
  { name: "Store", label: "Продажи", Icon: Store, type: "INCOME" },
  { name: "ShoppingBag", label: "Торговля", Icon: ShoppingBag, type: "INCOME" },
  { name: "House", label: "Недвижимость", Icon: House, type: "INCOME" },
  { name: "Car", label: "Продажа авто", Icon: Car, type: "INCOME" },
  { name: "Percent", label: "Проценты", Icon: Percent, type: "INCOME" },
  { name: "PiggyBank", label: "Накопления", Icon: PiggyBank, type: "INCOME" },
  { name: "Award", label: "Премия", Icon: Award, type: "INCOME" },
  { name: "Trophy", label: "Награда", Icon: Trophy, type: "INCOME" },
  { name: "Handshake", label: "Партнёрство", Icon: Handshake, type: "INCOME" },
  { name: "Users", label: "Консультации", Icon: Users, type: "INCOME" },
  { name: "Briefcase", label: "Контракт", Icon: Briefcase, type: "INCOME" },
  {
    name: "CalendarDays",
    label: "Регулярный доход",
    Icon: CalendarDays,
    type: "INCOME",
  },
  { name: "Coins", label: "Дивиденды", Icon: Coins, type: "INCOME" },
  {
    name: "FileText",
    label: "Возврат средств",
    Icon: FileText,
    type: "INCOME",
  },
  { name: "WalletCards", label: "Кэшбэк", Icon: WalletCards, type: "INCOME" },
  { name: "Rocket", label: "Стартап", Icon: Rocket, type: "INCOME" },
  { name: "Hammer", label: "Работа", Icon: Hammer, type: "INCOME" },
  { name: "Truck", label: "Услуги", Icon: Truck, type: "INCOME" },
];

interface CategoryIconPickerProps {
  value: string;
  type: CategoryType;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function CategoryIconPicker({
  value,
  type,
  onChange,
  disabled = false,
}: CategoryIconPickerProps) {
  const filteredIcons = CATEGORY_ICONS.filter((item) => item.type === type);

  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-medium">Выбери иконку</span>

      <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
        {filteredIcons.map(({ name, label, Icon }) => {
          const selected = value === name;

          return (
            <button
              key={`${type}-${name}-${label}`}
              type="button"
              title={label}
              aria-label={label}
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => onChange(name)}
              className={`
                flex aspect-square flex-col items-center justify-center gap-1
                rounded-xl border transition
                ${
                  selected
                    ? "border-[#0f7a4f] bg-[#0f7a4f]/10 text-[#0f7a4f]"
                    : "border-light-gray text-gray-500 hover:bg-gray-100 dark:border-dark-gray dark:hover:bg-white/5"
                }
                disabled:cursor-not-allowed disabled:opacity-50
              `}
            >
              <Icon size={21} strokeWidth={1.8} />

              <span className="max-w-full truncate px-1 text-[10px]">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
