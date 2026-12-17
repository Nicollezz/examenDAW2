"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f6f4ee] text-[#2b332e] px-6 py-12">
      <div className="max-w-3xl mx-auto bg-[#fffdf7] border border-[#ded8c8] rounded-xl p-8">
        <h1 className="text-2xl font-semibold text-[#232a26] mb-1">
          Productos
        </h1>
        <p className="text-sm font-medium text-[#5f7d6a] mb-3">
          Gráficos
        </p>
        

        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/promedioPorCategoria"
            className="block bg-[#eef3ef] hover:bg-[#e1ebe3] border border-[#c8d8cc] text-[#24362b] rounded-lg p-5 transition-colors"
          >
            <span className="block text-base font-medium">
              Valor promedio por categoria
            </span>
          </Link>

          <Link
            href="/cantidadPorMarca"
            className="block bg-[#fbf2e3] hover:bg-[#f6e8cf] border border-[#ead4ad] text-[#3d301c] rounded-lg p-5 transition-colors"
          >
            <span className="block text-base font-medium">
              Cantidad de Productos por Marca
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
