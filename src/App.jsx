import { useEffect } from 'react';
import { useColors } from './hooks/useColors';
import { useModal } from './hooks/useModal';
import { useDarkMode } from './hooks/useDarkMode';
import ColorGrid from './components/ColorGrid';
import ColorModal from './components/ColorModal';
import SearchBar from './components/SearchBar';
import CategoryTabs from './components/CategoryTabs';
import RandomColorButton from './components/RandomColorButton';
import DarkModeToggle from './components/DarkModeToggle';

function App() {
  const {
    colors,
    allColors,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    categories,
    getRandomColor,
  } = useColors();

  const { isOpen, selectedColor, openModal, closeModal } = useModal();
  const { isDark, toggleDarkMode } = useDarkMode();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Space for random color
      if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const randomColor = getRandomColor();
        if (randomColor) {
          openModal(randomColor);
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [getRandomColor, openModal]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-900 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="text-center py-8 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Color Finder
        </h1>
        <p className="text-gray-300 text-sm md:text-base">
          Explore {allColors.length}+ beautiful colors. Click any color to see details.
        </p>
      </header>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <CategoryTabs
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      {/* Color Grid */}
      <ColorGrid colors={colors} onColorClick={openModal} />

      {/* Modal */}
      <ColorModal isOpen={isOpen} color={selectedColor} onClose={closeModal} />

      {/* Random Color Button */}
      <RandomColorButton onRandomColor={getRandomColor} />

      {/* Dark Mode Toggle */}
      <DarkModeToggle isDark={isDark} onToggle={toggleDarkMode} />

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-sm">
        <p>Press <kbd className="px-2 py-1 bg-glass-light dark:bg-glass-dark rounded">Space</kbd> for random color • <kbd className="px-2 py-1 bg-glass-light dark:bg-glass-dark rounded">Esc</kbd> to close modal</p>
      </footer>
    </div>
  );
}

export default App;




