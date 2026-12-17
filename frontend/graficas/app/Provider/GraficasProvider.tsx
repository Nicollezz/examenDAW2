"use client";

import React, { useEffect, useState } from "react";
import { fetchPromedioPorCategoria, fetchCantidadPorMarca } from "../Servicios/api";
import {
  GraficasContext,
  PromedioCategoriaItem,
  CantidadMarcaItem,
} from "../Context/GraficasContext";

export function GraficasProvider({ children }: { children: React.ReactNode }) {
  const [categorias, setCategorias] = useState<PromedioCategoriaItem[]>([]);
  const [marcas, setMarcas] = useState<CantidadMarcaItem[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function cargarDatos() {
      setError("");

      try {
        setCategorias(await fetchPromedioPorCategoria());
      } catch {
        setError("Error al consultar /promedio-por-categoria");
      }

      try {
        setMarcas(await fetchCantidadPorMarca());
      } catch {
        setError("Error al consultar /cantidad-por-marca");
      }
    }

    cargarDatos();
  }, []);

  return (
    <GraficasContext.Provider value={{ categorias, marcas, cargando: false, error }}>
      {children}
    </GraficasContext.Provider>
  );
}
