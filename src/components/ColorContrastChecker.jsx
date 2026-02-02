// WCAG contrast ratio calculator
function getContrastRatio(color1, color2) {
  const getLuminance = (hex) => {
    const rgb = hex.match(/^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
    if (!rgb) return 0;
    
    const r = parseInt(rgb[1], 16) / 255;
    const g = parseInt(rgb[2], 16) / 255;
    const b = parseInt(rgb[3], 16) / 255;

    const [rLin, gLin, bLin] = [r, g, b].map(val => {
      return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
  };

  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  
  return (lighter + 0.05) / (darker + 0.05);
}

export default function ColorContrastChecker({ color }) {
  const whiteContrast = getContrastRatio(color.hex, '#FFFFFF');
  const blackContrast = getContrastRatio(color.hex, '#000000');
  
  const getWCAGLevel = (ratio) => {
    if (ratio >= 7) return { level: 'AAA', pass: true };
    if (ratio >= 4.5) return { level: 'AA', pass: true };
    if (ratio >= 3) return { level: 'AA Large', pass: true };
    return { level: 'Fail', pass: false };
  };

  const whiteWCAG = getWCAGLevel(whiteContrast);
  const blackWCAG = getWCAGLevel(blackContrast);
  const bestText = whiteContrast > blackContrast ? 'White' : 'Black';
  const bestContrast = Math.max(whiteContrast, blackContrast);
  const bestWCAG = whiteContrast > blackContrast ? whiteWCAG : blackWCAG;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Contrast Checker (WCAG)</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-glass-light dark:bg-glass-dark backdrop-blur-md border border-white/10 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">White Text</span>
            <span className={`text-xs px-2 py-1 rounded ${
              whiteWCAG.pass ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {whiteWCAG.level}
            </span>
          </div>
          <p className="text-white font-mono text-sm">Ratio: {whiteContrast.toFixed(2)}:1</p>
        </div>
        <div className="bg-glass-light dark:bg-glass-dark backdrop-blur-md border border-white/10 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Black Text</span>
            <span className={`text-xs px-2 py-1 rounded ${
              blackWCAG.pass ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {blackWCAG.level}
            </span>
          </div>
          <p className="text-white font-mono text-sm">Ratio: {blackContrast.toFixed(2)}:1</p>
        </div>
      </div>
      <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 rounded-lg p-4">
        <p className="text-white text-sm">
          <span className="font-semibold">Recommended:</span> Use{' '}
          <span className="font-mono font-bold">{bestText}</span> text for best contrast
          ({bestContrast.toFixed(2)}:1 - {bestWCAG.level})
        </p>
      </div>
    </div>
  );
}




