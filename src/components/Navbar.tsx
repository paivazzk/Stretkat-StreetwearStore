"use client";
import { useState } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Base de dados local para a busca rápida
const SEARCH_PRODUCTS = [
  { id: 1, name: "Jaqueta Techwear Black", category: "Casacos" },
  { id: 2, name: "Moletom Oversized Ghost", category: "Moletom" },
  { id: 3, name: "Calça Cargo Jogger", category: "Calças" },
  { id: 4, name: "Colete Utilitário V2", category: "Exclusivo" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const { setIsCartOpen, cart } = useCart();
  const router = useRouter();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Filtragem em tempo real
  const filteredResults = searchQuery
    ? SEARCH_PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 px-6 py-4 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-black tracking-tighter uppercase text-white">
          STRET<span className="text-[#ff003c]">KAT</span>
        </Link>

        {/* Links - Desktop */}
        <div className="hidden md:flex space-x-8 text-sm font-medium tracking-widest uppercase text-gray-400">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
        </div>

        {/* Ícones - Desktop */}
        <div className="hidden md:flex items-center space-x-6">
          <Search 
            className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" 
            onClick={() => setIsSearchOpen(true)}
          />
          <div className="relative cursor-pointer group" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#ff003c] text-[10px] w-4 h-4 rounded-full flex items-center justify-center text-white font-bold">
                {totalItems}
              </span>
            )}
          </div>
        </div>

        {/* Menu Mobile Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Menu Mobile Dropdown */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 p-6 flex flex-col space-y-4 text-center uppercase tracking-wider md:hidden z-50"
          >
            <Link href="/" onClick={() => setIsOpen(false)} className="text-white">Home</Link>
            <Link href="/shop" onClick={() => setIsOpen(false)} className="text-gray-400">Shop</Link>
            <button 
              onClick={() => { setIsOpen(false); setIsSearchOpen(true); }}
              className="pt-4 border-t border-white/15 flex justify-center space-x-6 text-gray-400 w-full"
            >
              <Search className="w-5 h-5" />
              <span>Buscar</span>
            </button>
          </motion.div>
        )}
      </nav>

      {/* OVERLAY DE BUSCA EM TELA CHEIA */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex flex-col items-center pt-32 px-6"
          >
            {/* Botão Fechar */}
            <button 
              onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
              className="absolute top-8 right-8 text-gray-400 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>

            {/* Input de Busca */}
            <div className="w-full max-w-2xl border-b border-white/20 pb-4 flex items-center">
              <Search className="text-gray-500 mr-4" size={28} />
              <input
                autoFocus
                type="text"
                placeholder="O QUE VOCÊ ESTÁ BUSCANDO?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-2xl font-bold uppercase tracking-wider w-full text-white focus:outline-none placeholder-gray-600"
              />
            </div>

            {/* Resultados */}
            <div className="w-full max-w-2xl mt-8 overflow-y-auto max-h-[50vh] space-y-4">
              {filteredResults.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                    router.push(`/product/${product.id}`);
                  }}
                  className="p-4 bg-zinc-900/50 border border-white/5 rounded-xl hover:border-[#ff003c] transition-all cursor-pointer flex justify-between items-center group"
                >
                  <div>
                    <p className="font-bold text-lg uppercase group-hover:text-[#ff003c] transition-colors">{product.name}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{product.category}</p>
                  </div>
                  <span className="text-xs text-[#ff003c] font-bold opacity-0 group-hover:opacity-100 transition-opacity">IR PARA A PEÇA →</span>
                </div>
              ))}

              {searchQuery && filteredResults.length === 0 && (
                <p className="text-gray-500 text-sm uppercase tracking-widest text-center mt-8">Nenhum produto encontrado.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}