import { ChartBarDefault } from "@/components/BarChart";
import { BreadcrumbDemo } from "@/components/Breadcrumb";
import { ButtonDefault } from "@/components/Button";
import { CardDemo } from "@/components/card";
import { DataTableDemo } from "@/components/Table";

export default function page() {
  return (
    <>
      <div className="p-2 w-full">
        <div className="flex justify-between w-full items-center ms-auto">
          <h1 className="text-2xl font-bold tracking-wide">Dashboard</h1>
          <ButtonDefault />
        </div>
        <BreadcrumbDemo />
        <CardDemo />
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 py-0 gap-3 lg:py-4">
          <ChartBarDefault />
          <DataTableDemo />
        </div>
      </div>

    </>
  );
}
