import FinanceSpaceEditForm from "@/components/dashboard/finance/finance-space-edit-form";
import { useFinanceSpace } from "@/lib/contexts/finance-space-context";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <FinanceSpaceEditForm slug={slug} />;
}

// "use client";

// import { useState } from "react";
// import { useRouter } from "@/i18n/navigation";
// import MainModal from "@/components/ui/main-modal";
// import { X } from "lucide-react";
// import { useFinanceSpace } from "@/lib/contexts/finance-space-context";

// export default function FinanceSpaceEditPage() {
//   const router = useRouter();
//   const { selectedSpace, setSelectedSpace } = useFinanceSpace();
//   const [name, setName] = useState("Моя стройка");
//   const [saving, setSaving] = useState(false);

//   const handleClose = () => {
//     if (saving) return;
//     router.back();
//   };

//   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     const trimmedName = name.trim();

//     if (!trimmedName || saving) return;

//     // Пока только UI
//     setSaving(true);

//     try {
//       // Здесь позже добавим GraphQL mutation для обновления
//       console.log("Updated space:", trimmedName);

//       router.back();
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <MainModal open={true} onClose={handleClose}>
//       <form onSubmit={handleSubmit} className="flex flex-col gap-5">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-bold">Редактировать пространство</h2>

//             <p className="mt-1 text-sm text-gray-500">
//               Измени название своего пространства.
//               {selectedSpace?.name}
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleClose}
//             disabled={saving}
//             aria-label="Закрыть"
//             className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 dark:hover:bg-white/10"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Name */}
//         <div className="flex flex-col gap-2">
//           <label htmlFor="space-name" className="text-sm font-medium">
//             Название пространства
//           </label>

//           <input
//             id="space-name"
//             autoFocus
//             value={name}
//             onChange={(event) => setName(event.target.value)}
//             placeholder="Например, Business"
//             maxLength={50}
//             disabled={saving}
//             className="w-full rounded-xl border border-light-gray bg-transparent px-4 py-3 outline-none transition focus:border-[#0f7a4f] dark:border-dark-gray"
//           />

//           <span className="text-xs text-gray-400">{name.length}/50</span>
//         </div>

//         {/* Actions */}
//         <div className="flex justify-end gap-3">
//           <button
//             type="button"
//             onClick={handleClose}
//             disabled={saving}
//             className="rounded-xl border border-light-gray px-4 py-2 text-sm font-medium transition hover:bg-gray-100 dark:border-dark-gray dark:hover:bg-white/10"
//           >
//             Отмена
//           </button>

//           <button
//             type="submit"
//             disabled={!name.trim() || saving}
//             className="rounded-xl bg-[#0f7a4f] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0c6843] disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {saving ? "Сохранение..." : "Сохранить"}
//           </button>
//         </div>
//       </form>
//     </MainModal>
//   );
// }
