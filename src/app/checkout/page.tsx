"use client";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import { Plus, Minus, CreditCard, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  // Importando as novas funções de alteração de estado do Contexto
  const { cart, addToCart, updateCartQuantity, removeFromCart } = useCart();

  // Cálculos matemáticos simples para o resumo do pedido
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const frete = subtotal > 0 ? 25.00 : 0;
  const total = subtotal + frete;

  // Função auxiliar para gerenciar a diminuição da quantidade
  const handleDecrease = (id: number, currentQty: number, size?: string) => {
    if (currentQty > 1) {
      updateCartQuantity(id, currentQty - 1, size);
    } else {
      removeFromCart(id, size);
    }
  };

  // Função auxiliar para gerenciar o aumento da quantidade respeitando o tamanho
  const handleIncrease = (id: number, currentQty: number, size?: string) => {
    updateCartQuantity(id, currentQty + 1, size);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto pt-32 px-6 md:px-12 pb-24">
        {/* Título da Página */}
        <div className="border-b border-white/10 pb-6 mb-12">
          <span className="text-xs font-bold uppercase text-[#ff003c] tracking-widest">// REVISÃO</span>
          <h1 className="text-4xl font-black uppercase tracking-tighter mt-1">FINALIZAR PEDIDO</h1>
        </div>

        {cart.length === 0 ? (
          /* Estado Vazio */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 border border-dashed border-white/10 rounded-2xl"
          >
            <ShoppingBag className="mx-auto h-12 w-12 text-gray-600 mb-4" />
            <p className="text-gray-400 uppercase tracking-widest text-sm mb-6">Seu carrinho está vazio para checkout.</p>
            <Link href="/shop" className="bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#ff003c] hover:text-white transition-colors">
              Voltar ao catálogo
            </Link>
          </motion.div>
        ) : (
          /* Grid de duas colunas */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* COLUNA ESQUERDA: Lista de Itens */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-bold uppercase tracking-wider border-b border-white/5 pb-2">Seus Itens</h2>
              
              {cart.map((item, index) => (
                <motion.div
                  key={`${item.id}-${item.size || index}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-[#121212] border border-white/5 rounded-xl group"
                >
                  {/* Info da foto real e nome */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    {/* Container da Imagem com Renderização Dinâmica */}
                    <div className="w-16 h-20 bg-zinc-900 border border-white/5 rounded-lg flex-shrink-0 overflow-hidden relative">
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-b from-zinc-700 to-zinc-900" />
                      )}
                    </div>

                    <div>
                      <h3 className="font-bold uppercase text-sm text-gray-200">{item.name}</h3>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                        Tamanho selecionado: <span className="text-[#ff003c] font-bold">{item.size || "N/A"}</span>
                      </p>
                    </div>
                  </div>

                  {/* Controles de Quantidade e Preço */}
                  <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-0 border-white/5 pt-4 sm:pt-0">
                    <div className="flex items-center border border-white/10 rounded bg-[#0a0a0a]">
                      {/* Botão de menos funcional */}
                      <button 
                        type="button" 
                        onClick={() => handleDecrease(item.id, item.quantity, item.size)}
                        className="p-2 text-gray-500 hover:text-[#ff003c] transition-colors cursor-pointer"
                      >
                        <Minus size={14} />
                      </button>
                      
                      <span className="px-3 text-sm font-mono w-8 text-center">{item.quantity}</span>
                      
                      {/* Botão de mais corrigido */}
                      <button 
                        type="button" 
                        onClick={() => handleIncrease(item.id, item.quantity, item.size)}
                        className="p-2 text-gray-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div className="text-right min-w-[100px]">
                      <p className="font-bold text-sm text-white font-mono">R$ {(item.price * item.quantity).toFixed(2)}</p>
                      <p className="text-[10px] text-gray-500 font-medium font-mono">R$ {item.price.toFixed(2)} un.</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* COLUNA DIREITA: Resumo Financeiro e Ações */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#121212] border border-white/5 p-6 rounded-2xl space-y-6"
            >
              <h2 className="text-xl font-bold uppercase tracking-wider border-b border-white/5 pb-2">Resumo</h2>
              
              {/* Valores parciais recalculados dinamicamente */}
              <div className="space-y-3 font-medium text-sm tracking-wide">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-white">R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Frete estimado</span>
                  <span className="font-mono text-white">R$ {frete.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/5 pt-3 flex justify-between text-base font-black uppercase">
                  <span>Total</span>
                  <span className="font-mono text-[#ff003c]">R$ {total.toFixed(2)}</span>
                </div>
              </div>

              {/* Input de Cupom */}
              <div className="pt-2">
                <label className="text-[10px] font-bold uppercase text-gray-500 tracking-widest block mb-2">Possui Cupom?</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="CUPOM" 
                    className="bg-[#0a0a0a] border border-white/10 text-sm uppercase tracking-wider px-4 py-3 rounded w-full focus:outline-none focus:border-[#ff003c]"
                  />
                  <button type="button" className="border border-white/10 px-4 text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-pointer">
                    Aplicar
                  </button>
                </div>
              </div>

              {/* Botão de Ação Final */}
              <button type="button" className="w-full bg-[#ff003c] text-white py-4 font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all shadow-[0_4px_20px_rgba(255,0,60,0.25)] active:scale-[0.98] cursor-pointer">
                <CreditCard size={16} /> Ir Para o Pagamento
              </button>

              <div className="text-center">
                <Link href="/shop" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
                  ← Continuar Comprando
                </Link>
              </div>
            </motion.div>

          </div>
        )}
      </div>
    </main>
  );
}