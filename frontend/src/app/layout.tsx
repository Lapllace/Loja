import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { API_URL } from "@/lib/api";
import { CartProvider } from '@/providers/CartProvider';
import { CartUiProvider } from '@/providers/CartUiProvider';
import { GoogleOAuthProvider } from '@react-oauth/google';
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MasFeiraTem — Lojas de Feira de Santana num lugar só",
    template: "%s | MasFeiraTem",
  },
  description:
    "Compre das lojas de Feira de Santana num lugar só: roupas, acessórios, eletrônicos e muito mais, com entrega na cidade ou retirada na loja.",
  keywords: ["Feira de Santana", "lojas de Feira de Santana", "marketplace local", "compre de quem é daqui", "MasFeiraTem"],
  icons: {
    icon: "/branding/logo.svg",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "MasFeiraTem",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b3d2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // API_URL importado apenas para garantir leitura do env em build (evita tree-shaking de config)
  void API_URL;

  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  return (
        <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {/* CartProvider: estado de dados (GET/POST/PATCH/DELETE /cart)
            CartUiProvider: estado de UI da gaveta (aberto/fechado) */}
        {googleClientId ? (
          <GoogleOAuthProvider clientId={googleClientId}>
            <CartProvider>
              <CartUiProvider>{children}</CartUiProvider>
            </CartProvider>
          </GoogleOAuthProvider>
        ) : (
          <CartProvider>
            <CartUiProvider>{children}</CartUiProvider>
          </CartProvider>
        )}
      </body>
    </html>
  );
}

