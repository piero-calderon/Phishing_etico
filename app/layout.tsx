import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HACKEANDO AL HUMANO · Simulación educativa de phishing",
  description:
    "Experiencia interactiva educativa sobre ingeniería social y phishing. Simulación 100% local en el navegador — sin servidores, sin almacenamiento, sin envío de datos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-cyber-bg text-[#e6f1ff] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
