import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { FavoritesProvider } from "@/hooks/useFavorites";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wanderlust Explorer",
  description:
    "Descubre experiencias de viaje por todo el mundo y guarda tus favoritas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${bricolage.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <FavoritesProvider>
          <Navbar />
          {children}
        </FavoritesProvider>
      </body>
    </html>
  );
}
