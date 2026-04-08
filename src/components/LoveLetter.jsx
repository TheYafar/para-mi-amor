import { motion } from 'framer-motion';
import { Wifi } from 'lucide-react';

export default function LoveLetter() {
  return (
    <section className="py-24 px-6 flex items-center justify-center min-h-screen bg-white/20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ margin: "-200px" }}
        transition={{ duration: 1.5 }}
        className="glass-card max-w-3xl w-full p-10 md:p-16 relative"
      >
        <div className="absolute top-0 right-0 p-6 opacity-20">
          <Wifi size={100} className="text-rose-400" />
        </div>
        
        <h2 className="text-3xl font-serif text-rose-600 mb-8 tracking-wide">Hermosa,</h2>
        
        <div className="space-y-6 text-lg md:text-2xl font-serif leading-loose text-slate-700 italic">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            A veces cierro los ojos y me imagino que estás aquí conmigo. Me haces sonreír con solo mirar una pantalla, y eso es algo que nunca imaginé sentir con tanta intensidad.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            No me importan los kilómetros ni que nuestro mundo sea digital ahora mismo, porque lo que siento por ti es más real que cualquier otra cosa. Eres mi notificación favorita.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.3, duration: 1 }}
            className="font-bold text-rose-500 not-italic mt-10"
          >
            Te amo muchísimo.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
