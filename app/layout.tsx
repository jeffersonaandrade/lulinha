import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lulinha | Pagode de Recife para o Brasil",
  description: "Conheça a história de Lulinha, cantor de pagode pernambucano e ex-integrante da Só na Marosidade. Música, agenda e contratação de shows.",
  openGraph: {
    title: "Lulinha | Pagode de Recife para o Brasil",
    description: "Ouça um sucesso da época da Só na Marosidade, acompanhe a agenda e fale com a produção para contratar Lulinha.",
    type: "website",
  },
  icons: { icon: "/assets/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
