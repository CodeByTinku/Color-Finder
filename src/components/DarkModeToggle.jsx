import { FiSun, FiMoon } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function DarkModeToggle({ isDark, onToggle }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      className="fixed top-6 right-6 z-40 w-12 h-12 bg-glass-light dark:bg-glass-dark backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:border-white/30 transition-all duration-300"
      aria-label="Toggle dark mode"
    >
      {isDark ? (
        <FiSun className="w-5 h-5" />
      ) : (
        <FiMoon className="w-5 h-5" />
      )}
    </motion.button>
  );
}




