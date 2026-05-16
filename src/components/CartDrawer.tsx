"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { X, Trash2, Minus, Plus } from "lucide-react";
import Link from "next/link";

export default function CartDrawer() {
  // Importando as funções de manipulação do contexto
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateCartQuantity 
  } = useCart();

  // Função auxiliar para o botão de diminuir (-)
  const handleDecrease = (id: number, currentQty: number, size?: string) => {
    if (currentQty > 1) {
      // Se tiver mais de 1, diminui a quantidade
      updateCartQuantity(id, currentQty - 1, size);
    } else {
      // Se for 1 e clicar em menos, remove do carrinho
      removeFromCart(id, size);
    }
  };

  // Função auxiliar para o botão de aumentar (+)
  const handleIncrease = (id: number, currentQty: number, size?: string) => {
    updateCartQuantity(id, currentQty + 1, size);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay Escuro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Painel do Carrinho */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0d0d0d] border-l border-white/5 z-[70] p-8 flex flex-col text-white"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black uppercase tracking-tighter">
                Seu Carrinho
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="hover:text-[#ff003c] transition-colors cursor-pointer"
              >
                <X />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto space-y-6 pr-2 scrollbar-thin">
              {cart.length === 0 ? (
                <p className="text-gray-500 uppercase text-sm tracking-widest text-center mt-20">
                  O carrinho está vazio.
                </p>
              ) : (
                cart.map((item, index) => (
                  <div
                    key={`${item.id}-${item.size || index}`}
                    className="flex gap-4 border-b border-white/5 pb-4 items-center"
                  >
                    {/* Imagem do Produto */}
                    <div className="w-20 h-24 bg-zinc-900 border border-white/10 rounded-lg overflow-hidden relative flex-shrink-0">
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover grayscale contrast-125"
                        />
                      ) : (
                        <div className="w-full h-full bg-zinc-950 flex items-center justify-center text-[10px] text-zinc-600 font-mono">
                          NO IMG
                        </div>
                      )}
                    </div>

                    {/* Detalhes do Item */}
                    <div className="flex-grow space-y-1">
                      <h3 className="font-bold uppercase text-sm tracking-tight text-gray-200 line-clamp-1">
                        {item.name}
                      </h3>
                      
                      {item.size && (
                        <p className="text-[10px] font-mono text-zinc-500">
                          TAMANHO: <span className="text-[#ff003c] font-bold">{item.size}</span>
                        </p>
                      )}

                      <p className="text-[#ff003c] font-mono font-bold text-sm">
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </p>
                      
                      {/* Seletor de Quantidade Estilizado (- Qtd +) */}
                      <div className="flex items-center space-x-2 pt-1">
                        <button
                          onClick={() => handleDecrease(item.id, item.quantity, item.size)}
                          className="w-6 h-6 border border-white/10 rounded flex items-center justify-center hover:bg-white hover:text-black transition-colors text-zinc-400 cursor-pointer"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-mono font-bold px-2 min-w-[20px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleIncrease(item.id, item.quantity, item.size)}
                          className="w-6 h-6 border border-white/10 rounded flex items-center justify-center hover:bg-white hover:text-black transition-colors text-zinc-400 cursor-pointer"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Botão de Remover Total (Lixeira) */}
                    <button 
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-gray-600 hover:text-[#ff003c] transition-colors cursor-pointer p-2 flex-shrink-0"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Rodapé */}
            <div className="pt-8 border-t border-white/10">
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="block"
              >
                <button className="w-full bg-[#ff003c] text-white py-4 font-black uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all cursor-pointer">
                  Finalizar Compra
                </button>
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}