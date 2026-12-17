"use client";

import { createContext, useContext } from "react";

export interface PromedioCategoriaItem {
  categoryCode: string;
  valor_promedio: string | number;
}

export interface CantidadMarcaItem {
  brandCode: string | null;
  cantidad_productos: string | number;
}

export interface GraficasContextValue {
  categorias: PromedioCategoriaItem[];
  marcas: CantidadMarcaItem[];
  cargando: boolean;
  error: string;
}

export const GraficasContext = createContext<GraficasContextValue>({
  categorias: [],
  marcas: [],
  cargando: false,
  error: "",
});

export function useGraficas(): GraficasContextValue {
  return useContext(GraficasContext);
}
