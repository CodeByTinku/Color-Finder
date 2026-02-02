import { motion } from 'framer-motion';

export default function ColorCard({ color, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(color)}
      className="relative cursor-pointer group rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
      style={{ aspectRatio: '1' }}
    >
      <div
        className="w-full h-full flex items-end p-4"
        style={{ backgroundColor: color.hex }}
      >
        <div className="w-full bg-black/20 backdrop-blur-sm rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white font-semibold text-sm truncate">{color.name}</p>
          <p className="text-white/80 text-xs">{color.hex}</p>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}




