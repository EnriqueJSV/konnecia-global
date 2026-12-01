import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Konnecia Global",
  description: "Encuentra propiedades en venta y alquiler en Costa Rica",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CR">
      <body>{children}</body>
    </html>
  );
}
