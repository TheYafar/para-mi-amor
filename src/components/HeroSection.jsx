import { motion } from 'framer-motion';
import { Heart, MessageCircleHeart, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6">
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => {
          const isStar = i % 2 === 0;
          return (
            <motion.div
              key={i}
              className={`absolute ${isStar ? 'text-yellow-400 opacity-60' : 'text-rose-300 opacity-40'}`}
              initial={{ y: "100vh", x: Math.random() * 100 + "%", scale: Math.random() * 1 + 0.5 }}
              animate={{ 
                y: "-10vh",
                x: Math.random() * 100 + "%",
                rotate: 360,
              }}
              transition={{ 
                duration: Math.random() * 10 + 15,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            >
              {isStar ? <Star size={36} fill="currentColor" /> : <Heart size={48} fill="currentColor" />}
            </motion.div>
          );
        })}
      </div>

      <motion.div 
        className="glass-card p-8 md:p-16 max-w-2xl w-full text-center relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
          className="mx-auto w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center shadow-inner mb-6"
        >
          <MessageCircleHeart className="text-rose-500" size={40} />
        </motion.div>
        
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4 tracking-tight">
          Para mi Amor
        </h1>
        <p className="text-lg md:text-xl text-slate-600 font-sans leading-relaxed mb-8">
          La distancia o una pantalla no significan nada cuando alguien significa absolutamente todo.
        </p>
      </motion.div>
    </section>
  );
}
