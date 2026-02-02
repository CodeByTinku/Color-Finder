import { motion } from 'framer-motion';
import ColorCard from './ColorCard';

export default function ColorGrid({ colors, onColorClick }) {
  if (colors.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg">No colors found. Try a different search or category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-4">
      {colors.map((color, index) => (
        <motion.div
          key={`${color.hex}-${index}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.02 }}
        >
          <ColorCard color={color} onClick={onColorClick} />
        </motion.div>
      ))}
    </div>
  );
}




