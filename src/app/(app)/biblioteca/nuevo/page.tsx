import type { Metadata } from "next";
import { ManualBookForm } from "@/features/books/manual-book-form";
import { PageHeader, Slip } from "@/components/ui";

export const metadata: Metadata = { title: "Agregar un libro" };

export default function NewBookPage() {
  return (
    <div className="flex flex-col gap-2">
      <PageHeader title="Agregar un libro">Para libros que no están en el catálogo, como los que tenés en papel.</PageHeader>
      <Slip className="p-5 sm:p-6">
        <ManualBookForm />
      </Slip>
    </div>
  );
}
