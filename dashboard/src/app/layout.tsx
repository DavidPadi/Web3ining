import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Web3ining | Web3 Security Training",
  description: "Interactive Web3 security labs and training platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="min-h-screen flex flex-col">
          <nav className="glass sticky top-0 z-50 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-white">W</div>
                <span className="font-bold text-xl tracking-tight">Web3ining</span>
              </div>
              <div className="flex items-center gap-6 text-sm font-medium text-foreground/80">
                <Link href="/challenges" className="hover:text-primary transition-colors">Retos</Link>
                <a href="#" className="hover:text-primary transition-colors">Laboratorios</a>
                <a href="#" className="hover:text-primary transition-colors">Comunidad</a>
                <Link href="/challenges" className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg transition-all neo-shadow text-xs uppercase tracking-wider font-bold">
                  Comenzar
                </Link>
              </div>
            </div>
          </nav>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-white/5 py-8 mt-20">
            <div className="max-w-7xl mx-auto px-4 text-center text-sm text-foreground/40">
              © 2026 Web3ining - Formación Práctica en Ciberseguridad Web3
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
