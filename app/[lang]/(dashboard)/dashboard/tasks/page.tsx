"use client";

import DashboardCalendar from "@/components/dashboard/finance/dashboard-calendar";

import { useState } from "react";

export default function Tasks() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  return (
    <div className="flex">
      <div className="w-full flex-2/3">Tasks</div>
      <div className="w-full flex-1/3 h-fit dark:bg-[#0D1012] border rounded-lg border-light-gray dark:border-dark-gray p-5">
        <DashboardCalendar value={selectedDate} onChange={setSelectedDate} />
      </div>
    </div>
  );
}
