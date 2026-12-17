"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useGraficas } from "../app/Context/GraficasContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function GraficoLineaCategoria() {
  const { categorias } = useGraficas();

  const etiquetas = categorias.map((item) => item.categoryCode);
  const promedios = categorias.map((item) =>
    Number(Number(item.valor_promedio).toFixed(2))
  );

  const data = {
    labels: etiquetas,
    datasets: [
      {
        label: "Valor promedio por categoría",
        data: promedios,
        borderColor: "#4f7765",
        backgroundColor: "rgba(79, 119, 101, 0.2)",
        pointBackgroundColor: "#4f7765",
        borderWidth: 2,
        tension: 0.25,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Valor promedio de productos por categoría",
      },
    },
  };

  return (
    <div className="bg-[#faf8f2] border border-[#e2dccd] rounded-lg p-5">
      <Line data={data} options={options} />
    </div>
  );
}
