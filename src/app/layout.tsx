import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Buzón del Polo Norte",
  description:
    "Envía tu carta navideña al Polo Norte y recibe una postal cálida y festiva directamente de Santa Claus.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col selection:bg-amber-200 selection:text-stone-900">
        {children}
      </body>
    </html>
  );
}
