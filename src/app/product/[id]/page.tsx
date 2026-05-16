"use client";
import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import { motion } from "framer-motion";

// 1. O mesmo banco de dados sincronizado com o arquivo Shop
const PRODUCTS_DATA: Record<number, { id: number; name: string; price: number; description: string; image: string; tag: string; category: string }> = {
  1: { id: 1, name: "Jaqueta Techwear Black", price: 450.00, category: "Casacos", tag: "Corta Vento", description: "Corta-vento utilitário com capuz ajustável, múltiplos bolsos frontais com fecho tático e tecido impermeável fosco.", image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600" },
  2: { id: 2, name: "Moletom Oversized Ghost", price: 320.00, category: "Moletom", tag: "Moletom", description: "Moletom com modelagem drop-shoulder em algodão pesado de alta gramatura. Arte minimalista em silk screen.", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600" },
  3: { id: 3, name: "Calça Cargo Jogger", price: 280.00, category: "Calças", tag: "Calças", description: "Calça cargo com modelagem afunilada, fitas utilitárias integradas e barras em elástico reforçado.", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600" },
  4: { id: 4, name: "Colete Utilitário V2", price: 390.00, category: "Exclusivo", tag: "Exclusivo", description: "Colete sobreposto ajustável por fivelas de nylon de alta resistência equipado com argolas em D.", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600" },
  5: { id: 5, name: "Softshell Cyber Punk", price: 480.00, category: "Casacos", tag: "Térmica", description: "Jaqueta com isolamento térmico avançado, zíperes selados à prova d'água e gola alta estruturada.", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600" },
  6: { id: 6, name: "Camiseta Boxy Heavyweight", price: 160.00, category: "Camisetas", tag: "Premium", description: "Modelagem quadrada de caimento perfeito, gola de 3cm canelada e costuras reforçadas.", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600" },
  7: { id: 7, name: "Mochila Modular Tática", price: 340.00, category: "Acessórios", tag: "Cordura", description: "Sistema de fitas compatível com módulos externos, compartimento acolchoado para notebook de até 16 polegadas.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600" },
  8: { id: 8, name: "Boné Strapback Impermeável", price: 130.00, category: "Acessórios", tag: "Tech", description: "Aba curva estruturada em tecido tecnológico repelente a líquidos e ajuste traseiro magnético.", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600" },
  
  // --- NOVOS PRODUTOS SINCRONIZADOS ---
  9: { id: 9, name: "Bota Tática Urban Combat", price: 620.00, category: "Calçados", tag: "Couro", description: "Bota de cano alto tática construída em couro nobuck premium e sola tratorada antiderrapante vulcanizada.", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600" },
  10: { id: 10, name: "Calça Parachute Cyberpunk", price: 295.00, category: "Calças", tag: "Oversized", description: "Modelagem balonê super larga em tecido tecnológico de toque macio com reguladores de tornozelo metálicos.", image: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=600" },
  11: { id: 11, name: "Camiseta Estampa Cyber Kat", price: 175.00, category: "Camisetas", tag: "Graphic Tee", description: "Malha fio 30 penteada com estampa neon industrial nas costas feita em silk screen em alto relevo.", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600" },
  12: { id: 12, name: "Jaqueta Bomber Tokyo Night", price: 510.00, category: "Casacos", tag: "Acolchoada", description: "Forro interno térmico laranja em contraste com exterior acetinado preto denso. Punhos pesados canelados.", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600" },
  13: { id: 13, name: "Sneaker Volt Run X", price: 690.00, category: "Calçados", tag: "Futurista", description: "Tênis com amortecimento responsivo em gel, cabedal em mesh respirável e amarrações rápidas em cabo de aço.", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600" },
  14: { id: 14, name: "Moletom Tie-Dye Acid Black", price: 340.00, category: "Moletom", tag: "Estonado", description: "Lavagem industrial corrosiva exclusiva feita manualmente peca por peça. Algodão ultra felpado.", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=600" },
  15: { id: 15, name: "Bolsa Chest Bag Utility", price: 190.00, category: "Acessórios", tag: "Peitoral", description: "Bolsa peitoral tática com quatro pontos de fixação ajustáveis em fivelas de nylon balístico reforçado.", image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=600" },
  16: { id: 16, name: "Camiseta Manga Longa Ninja", price: 195.00, category: "Camisetas", tag: "Gola Alta", description: "Tecido canelado elástico de compressão leve com furos táticos para encaixe do polegar nos punhos.", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600" },
  17: { id: 17, name: "Calça Cargo Track Fluid", price: 310.00, category: "Calças", tag: "Nylon", description: "Tecido leve de secagem ultra rápida com faixas refletivas laterais 3M para alta visibilidade noturna.", image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=600" },
  18: { id: 18, name: "Óculos de Sol Shield Matrix", price: 220.00, category: "Acessórios", tag: "Proteção UV", description: "Lente única inteiriça polarizada fumê escura com armação em policarbonato fosco de alta leveza.", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600" }
};

export default function ProductDetailPage() {
  const params = useParams();
  const productId = Number(params.id);
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("M");

  const product = PRODUCTS_DATA[productId];

  // Caso o ID na URL não exista no banco de dados
  if (!product) {
    return (
      <main className="min-h-screen text-white flex flex-col items-center justify-center bg-transparent">
        <Navbar />
        <p className="text-gray-500 uppercase tracking-widest">Produto não encontrado.</p>
        <a href="/shop" className="text-[#ff003c] mt-4 uppercase font-bold text-xs tracking-wider hover:underline">
          Voltar para a Loja
        </a>
      </main>
    );
  }

  return (
    <main className="min-h-screen text-white bg-transparent">
      <Navbar />

      <div className="max-w-7xl mx-auto pt-32 px-6 md:px-12 pb-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Lado Esquerdo - Imagem com Máscara e Efeito */}
        <div className="aspect-[3/4] bg-[#0d0d0d] rounded-2xl overflow-hidden border border-white/5 shadow-2xl relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover grayscale contrast-125"
          />
        </div>

        {/* Lado Direito - Informações de Compra */}
        <div className="space-y-8">
          <div>
            <span className="text-[#ff003c] text-xs font-bold uppercase tracking-widest bg-[#ff003c]/5 px-3 py-1 border border-[#ff003c]/20 rounded-sm">
              {product.tag}
            </span>
            <h1 className="text-4xl font-black uppercase tracking-tight mt-3">{product.name}</h1>
            <p className="text-2xl font-mono font-bold text-gray-300 mt-2">R$ {product.price.toFixed(2)}</p>
          </div>

          <div className="border-t border-b border-white/10 py-6">
            <p className="text-sm text-gray-400 leading-relaxed">{product.description}</p>
          </div>

          {/* Seleção de Tamanhos (Apenas se não for acessório genérico) */}
          {product.category !== "Acessórios" && (
            <div className="space-y-3">
              <p className="text-xs uppercase font-bold tracking-wider text-gray-400">Selecionar Tamanho:</p>
              <div className="flex gap-2">
                {["P", "M", "G", "GG"].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 text-xs font-bold border transition-all cursor-pointer ${
                      selectedSize === size
                        ? "bg-white text-black border-white"
                        : "border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Botão de Adicionar ao Carrinho */}
          <div className="pt-4">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => addToCart({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1,
                size: product.category !== "Acessórios" ? selectedSize : undefined
              })}
              className="w-full bg-[#ff003c] text-white py-4 font-black uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all shadow-[0_4px_20px_rgba(255,0,60,0.2)] cursor-pointer"
            >
              Adicionar ao Carrinho
            </motion.button>
          </div>
        </div>
      </div>
    </main>
  );
}