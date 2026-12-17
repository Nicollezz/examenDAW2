import type { Metadata } from "next";
import "./globals.css";
import { GraficasProvider } from "./Provider/GraficasProvider";

export const metadata: Metadata = {
  title: "Productos",
  description: "Gráficas con Chart.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <GraficasProvider>{children}</GraficasProvider>
      </body>
    </html>
  );
}
