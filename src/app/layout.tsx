import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "STRETKAT // Streetwear Store",
  description: "Loja premium de moda urbana e utilitária",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body 
        className="min-h-screen text-white antialiased bg-[#050505]"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, #141414 0%, #050505 100%)",
          backgroundAttachment: "fixed", // Faz o fundo ficar estático enquanto o conteúdo desliza
        }}
      >
        <CartProvider>
          {children}
          {/* O carrinho lateral fica ativo globalmente escutando o contexto */}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}