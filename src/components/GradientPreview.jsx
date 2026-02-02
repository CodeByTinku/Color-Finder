import { useState, useEffect } from 'react';
import { colors } from '../data/colors';

export default function GradientPreview({ color }) {
  const [gradientColors, setGradientColors] = useState([]);

  useEffect(() => {
    // Get 2-3 random colors for gradient
    const shuffled = [...colors].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 2).map(c => c.hex);
    setGradientColors([color.hex, ...selected]);
  }, [color]);

  const gradients = [
    { colors: gradientColors.slice(0, 2), direction: 'to right' },
    { colors: gradientColors.slice(0, 3), direction: 'to bottom right' },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Gradient Preview</h3>
      <div className="space-y-3">
        {gradients.map((gradient, index) => (
          <div
            key={index}
            className="h-20 rounded-lg overflow-hidden shadow-lg"
            style={{
              background: `linear-gradient(${gradient.direction}, ${gradient.colors.join(', ')})`,
            }}
          />
        ))}
      </div>
    </div>
  );
}




