"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-24 flex flex-col justify-center items-center overflow-hidden px-6 bg-transparent">
      {/* Texto de Fundo Gigante animado */}
      <motion.h1 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.02, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute text-[12vw] font-black tracking-tighter uppercase text-white select-none whitespace-nowrap z-0 pointer-events-none"
      >
        STREETWEAR
      </motion.h1>

      <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Lado Esquerdo - Textos */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <span className="text-[#ff003c] text-xs font-bold uppercase tracking-widest bg-[#ff003c]/5 px-3 py-1.5 border border-[#ff003c]/20">
            Nova Coleção 2026
          </span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none">
            REDEFINA O <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-zinc-700">SEU ESTILO</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-md leading-relaxed">
            Inspirado na cultura urbana e no minimalismo funcional. Peças exclusivas de alta durabilidade projetadas para as ruas.
          </p>
          <div className="pt-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#ff003c] text-white px-8 py-4 font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all shadow-[0_4px_20px_rgba(255,0,60,0.15)] cursor-pointer"
            >
              Comprar Agora
            </motion.button>
          </div>
        </motion.div>

        {/* Lado Direito - Imagem Principal e Mini Card */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative flex justify-center items-center group"
        >
          {/* Card Principal da Roupa */}
          <div className="w-[320px] h-[460px] bg-[#0d0d0d] rounded-2xl relative overflow-hidden border border-white/5 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10 pointer-events-none" />
            
            <img 
              src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600" 
              alt="Calça Cargo Jogger Black" 
              className="w-full h-full object-cover grayscale group-hover:scale-103 transition-all duration-700"
            />

            <div className="absolute bottom-6 left-6 z-20">
              <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono mb-1">MODELO TÁTICO</p>
              <h3 className="text-xl font-black uppercase tracking-tight text-white">Calça Cargo Jogger</h3>
            </div>
          </div>

          {/* Mini card flutuante animado */}
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-4 md:-left-8 bg-[#121212]/95 backdrop-blur-md border border-white/5 p-3 rounded-xl shadow-2xl flex items-center space-x-4 z-30"
          >
            <div className="w-12 h-14 bg-zinc-950 rounded-md overflow-hidden relative border border-white/5 flex-shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=150" 
                alt="Calça Cargo Miniatura" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="pr-2">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Mais Vendido</p>
              <p className="text-sm font-black text-[#ff003c] font-mono mt-0.5">R$ 280,00</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}