import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "CEBOLITOS MATEMÁTICO IA – Logaritmos para o 2º ano do Ensino Médio",
  description:
    "Aprenda logaritmos de forma simples e prática. Módulos completos, exercícios interativos, simulados e Central de Dúvidas — tudo para o 2º ano do Ensino Médio.",
  keywords: [
    "logaritmos",
    "matemática",
    "ensino médio",
    "ENEM",
    "exercícios",
    "cebolitos",
  ],
  openGraph: {
    title: "CEBOLITOS MATEMÁTICO IA",
    description: "Domine os Logaritmos de forma simples e prática.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
