"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpDown } from "lucide-react";
import Link from "next/link";

const ALL_PRODUCTS = [
  // --- 8 PRODUTOS ANTERIORES ---
  { id: 1, name: "Jaqueta Techwear Black", price: 450.00, category: "Casacos", tag: "Corta Vento", image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600" },
  { id: 2, name: "Moletom Oversized Ghost", price: 320.00, category: "Moletom", tag: "Moletom", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600" },
  { id: 3, name: "Calça Cargo Jogger", price: 280.00, category: "Calças", tag: "Calças", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600" },
  { id: 4, name: "Colete Utilitário V2", price: 390.00, category: "Exclusivo", tag: "Exclusivo", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600" },
  { id: 5, name: "Softshell Cyber Punk", price: 480.00, category: "Casacos", tag: "Térmica", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600" },
  { id: 6, name: "Camiseta Boxy Heavyweight", price: 160.00, category: "Camisetas", tag: "Premium", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600" },
  { id: 7, name: "Mochila Modular Tática", price: 340.00, category: "Acessórios", tag: "Cordura", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600" },
  { id: 8, name: "Boné Strapback Impermeável", price: 130.00, category: "Acessórios", tag: "Tech", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600" },

  // --- 10 NOVOS PRODUTOS ADICIONADOS (9 a 18) ---
  { id: 9, name: "Bota Tática Urban Combat", price: 620.00, category: "Calçados", tag: "Couro", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600" },
  { id: 10, name: "Calça Parachute Cyberpunk", price: 295.00, category: "Calças", tag: "Oversized", image: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=600" },
  { id: 11, name: "Camiseta Estampa Cyber Kat", price: 175.00, category: "Camisetas", tag: "Graphic Tee", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600" },
  { id: 12, name: "Jaqueta Bomber Tokyo Night", price: 510.00, category: "Casacos", tag: "Acolchoada", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600" },
  { id: 13, name: "Sneaker Volt Run X", price: 690.00, category: "Calçados", tag: "Futurista", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600" },
  { id: 14, name: "Moletom Tie-Dye Acid Black", price: 340.00, category: "Moletom", tag: "Estonado", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=600" },
  { id: 15, name: "Bolsa Chest Bag Utility", price: 190.00, category: "Acessórios", tag: "Peitoral", image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=600" },
  { id: 16, name: "Camiseta Manga Longa Ninja", price: 195.00, category: "Camisetas", tag: "Gola Alta", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600" },
  { id: 17, name: "Calça Cargo Track Fluid", price: 310.00, category: "Calças", tag: "Nylon", image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=600" },
  { id: 18, name: "Óculos de Sol Shield Matrix", price: 220.00, category: "Acessórios", tag: "Proteção UV", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600" }
];

const CATEGORIES = ["Todos", "Casacos", "Moletom", "Calças", "Camisetas", "Calçados", "Exclusivo", "Acessórios"];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [sortBy, setSortBy] = useState("default");

  const filteredProducts = ALL_PRODUCTS.filter(product => {
    return selectedCategory === "Todos" || product.category === selectedCategory;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return 0;
  });

  return (
    <main className="min-h-screen text-white bg-transparent">
      <Navbar />

      <div className="max-w-7xl mx-auto pt-32 px-6 md:px-12 pb-24">
        <div className="border-b border-white/10 pb-8 mb-12">
          <span className="text-xs font-bold uppercase text-[#ff003c] tracking-widest">// ARCHIVE</span>
          <h1 className="text-5xl font-black uppercase tracking-tighter mt-2">TODOS OS PRODUTOS</h1>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-[#121212] p-4 border border-white/5 rounded-xl">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#ff003c] border-[#ff003c] text-white"
                    : "border-white/10 text-gray-400 hover:text-white hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2 text-xs uppercase font-bold tracking-wider text-gray-400 self-end md:self-auto">
            <ArrowUpDown size={14} />
            <span>Ordenar por:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#0a0a0a] border border-white/10 text-white p-2 rounded focus:outline-none focus:border-[#ff003c] cursor-pointer"
            >
              <option value="default">Relevância</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
            </select>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Link href={`/product/${product.id}`} className="block group">
                  <div className="aspect-[3/4] bg-zinc-900 border border-white/5 rounded-xl overflow-hidden relative flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                      <span className="bg-white text-black px-5 py-3 font-bold uppercase tracking-widest text-xs">
                        Ver Detalhes
                      </span>
                    </div>

                    <span className="absolute top-4 left-4 bg-black/80 text-[10px] uppercase tracking-widest px-2 py-1 text-gray-300 border border-white/10 z-10">
                      {product.tag}
                    </span>

                    {/* Imagem Real do Produto */}
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>

                  <div className="mt-4 flex justify-between items-baseline">
                    <h3 className="font-bold text-lg uppercase text-gray-200 group-hover:text-[#ff003c] transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm font-bold text-gray-400 font-mono">
                      R$ {product.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24 border border-dashed border-white/10 rounded-xl">
            <p className="text-gray-500 uppercase tracking-widest text-sm">Nenhum item encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </main>
  );
}