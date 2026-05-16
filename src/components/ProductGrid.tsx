"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const PRODUCTS = [
  { 
    id: 1, 
    name: "Jaqueta Techwear Black", 
    price: "R$ 450,00", 
    tag: "Corta Vento",
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600" 
  },
  { 
    id: 2, 
    name: "Moletom Oversized Ghost", 
    price: "R$ 320,00", 
    tag: "Moletom",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600" 
  },
  { 
    id: 3, 
    name: "Calça Cargo Jogger", 
    price: "R$ 280,00", 
    tag: "Calças",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600" 
  },
  { 
    id: 4, 
    name: "Colete Utilitário V2", 
    price: "R$ 390,00", 
    tag: "Exclusivo",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600" 
  },
];

export default function ProductGrid() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs font-bold uppercase text-[#ff003c] tracking-widest">// DESTAQUES</span>
          <h2 className="text-4xl font-black uppercase tracking-tight mt-1">COLEÇÕES EM DESTAQUE</h2>
        </div>
        <Link href="/shop" className="text-sm text-gray-400 hover:text-white flex items-center space-x-1 tracking-wider uppercase mt-4 md:mt-0 group">
          <span>Ver todas as roupas</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((product) => (
          <Link href={`/product/${product.id}`} key={product.id} className="block group">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: product.id * 0.1 }}
              className="cursor-pointer"
            >
              {/* Box da imagem do produto */}
              <div className="aspect-[3/4] bg-zinc-900 border border-white/5 rounded-lg overflow-hidden relative flex items-center justify-center">
                {/* Overlay de Hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                  <span className="bg-white text-black px-4 py-2 font-bold uppercase tracking-wider text-xs rounded-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Visualizar Peça
                  </span>
                </div>
                
                {/* Tag Superior */}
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

              {/* Detalhes do Produto */}
              <div className="mt-4 flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-base uppercase text-gray-200 group-hover:text-[#ff003c] transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium mt-1">{product.price}</p>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}