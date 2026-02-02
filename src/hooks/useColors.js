import { useState, useMemo } from 'react';
import { colors } from '../data/colors';

export function useColors() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Red', 'Blue', 'Green', 'Pastel', 'Dark', 'Neon'];

  const filteredColors = useMemo(() => {
    let filtered = colors;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(color => color.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(color =>
        color.name.toLowerCase().includes(query) ||
        color.hex.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const getRandomColor = () => {
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
  };

  return {
    colors: filteredColors,
    allColors: colors,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    categories,
    getRandomColor,
  };
}




