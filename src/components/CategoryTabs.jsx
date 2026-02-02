import { motion } from 'framer-motion';

export default function CategoryTabs({ categories, selectedCategory, onSelect }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-6 px-4">
      {categories.map((category) => (
        <motion.button
          key={category}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(category)}
          className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
            selectedCategory === category
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/50'
              : 'bg-glass-light dark:bg-glass-dark backdrop-blur-md border border-white/10 text-gray-300 hover:text-white hover:border-white/20'
          }`}
        >
          {category}
        </motion.button>
      ))}
    </div>
  );
}




