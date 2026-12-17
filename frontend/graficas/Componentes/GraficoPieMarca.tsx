"use client";

import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";
import { Pie } from "react-chartjs-2";
import { useGraficas } from "../app/Context/GraficasContext";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function GraficoPieMarca() {
  const { marcas, error } = useGraficas();

  if (error) {
    return (
      <div className="max-w-lg mx-auto bg-[#fbeaea] border border-[#e6b8b8] rounded-lg p-5 text-sm text-[#8a2c2c]">
        {error}
      </div>
    );
  }

  if (marcas.length === 0) {
    return (
      <div className="max-w-lg mx-auto bg-[#faf8f2] border border-[#e2dccd] rounded-lg p-5 text-sm text-[#56615a]">
        Esperando datos de marcas...
      </div>
    );
  }

  const etiquetas = marcas.map((item) =>
    item.brandCode && item.brandCode.trim() !== "" ? item.brandCode : "Sin marca"
  );
  const cantidades = marcas.map((item) => Number(item.cantidad_productos));

  const data = {
    labels: etiquetas,
    datasets: [
      {
        label: "Cantidad de productos",
        data: cantidades,
        backgroundColor: ["#e07a5f", "#5b85aa", "#e9b44c", "#7ea18c"],
        borderColor: "#fffdf7",
        borderWidth: 2,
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
        text: "Cantidad de productos por marca",
      },
    },
  };

  return (
    <div className="max-w-lg mx-auto bg-[#faf8f2] border border-[#e2dccd] rounded-lg p-5">
      <Pie data={data} options={options} />
    </div>
  );
}
