"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="mt-6 rounded-full bg-brand px-5 py-2.5 text-sm text-white print:hidden"
    >
      Imprimir / guardar PDF
    </button>
  );
}
