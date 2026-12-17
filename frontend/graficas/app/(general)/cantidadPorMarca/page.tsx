"use client";

import Link from "next/link";
import { useGraficas } from "../../Context/GraficasContext";
import GraficoPieMarca from "../../../Componentes/GraficoPieMarca";

export default function CantidadPorMarcaPage() {
  const { error } = useGraficas();

  return (
    <main className="min-h-screen bg-[#f6f4ee] text-[#2b332e] px-6 py-10">
      <div className="max-w-4xl mx-auto bg-[#fffdf7] border border-[#ded8c8] rounded-xl p-7">
        <nav className="flex flex-wrap items-center gap-3 mb-6">
          <Link
            href="/"
            className="text-sm px-3.5 py-1.5 rounded-lg bg-[#f0ede4] hover:bg-[#e5e0d3] border border-[#d8d1c1] text-[#2b332e] transition-colors"
          >
            Inicio
          </Link>
          <Link
            href="/promedioPorCategoria"
            className="text-sm px-3.5 py-1.5 rounded-lg bg-[#eef3ef] hover:bg-[#e1ebe3] border border-[#c8d8cc] text-[#24362b] transition-colors"
          >
            Promedio por categoría
          </Link>
        </nav>

        <h1 className="text-2xl font-semibold text-[#232a26] mb-5">
          Cantidad por marca
        </h1>

        {error && (
          <p className="text-sm text-[#8a2c2c] bg-[#fbeaea] border border-[#e6b8b8] rounded-lg p-3 mb-4">
            {error}
          </p>
        )}

        <GraficoPieMarca />
      </div>
    </main>
  );
}
