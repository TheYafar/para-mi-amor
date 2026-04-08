import { motion } from 'framer-motion';

export default function CuteMessages() {
  const messages = [
    "No existe distancia si te llevo siempre en mi mente. 💭",
    "Eres sin duda mi lugar favorito de todo el internet. 🌐",
    "Cada mensaje tuyo me arregla el día entero. ✨",
    "Sé que pronto esta pantalla se convertirá en un abrazo real. 🫂"
  ];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto flex flex-col justify-center items-center min-h-[60vh]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ y: -5 }}
            className={`glass-card p-8 flex flex-col items-center justify-center text-center relative w-full mx-auto`}
          >
            <p className="text-xl font-sans font-medium text-slate-700 leading-relaxed">{msg}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
