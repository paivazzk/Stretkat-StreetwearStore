import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <main className="relative bg-[#0a0a0a] min-h-screen text-white">
      {/* Componentes estruturais */}
      <Navbar />
      <Hero />
      <ProductGrid />

      {/* Um rodapé simples no estilo brutalista */}
      <footer className="py-8 border-t border-white/5 text-center text-xs text-gray-600 uppercase tracking-widest">
        © 2026 STRETKAT — Todos os direitos reservados.
      </footer>
    </main>
  );
}