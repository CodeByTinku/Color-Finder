import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCopy, FiCheck } from 'react-icons/fi';
import { getColorFormats } from '../data/colors';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import GradientPreview from './GradientPreview';
import ColorContrastChecker from './ColorContrastChecker';

export default function ColorModal({ isOpen, color, onClose }) {
  const { copied, copyToClipboard } = useCopyToClipboard();

  if (!isOpen || !color) return null;

  const formats = getColorFormats(color);
  if (!formats) return null;

  const copyButtons = [
    { label: 'HEX', value: formats.hex },
    { label: 'RGB', value: formats.rgb },
    { label: 'RGBA', value: formats.rgba },
    { label: 'HSL', value: formats.hsl },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10">
              {/* Color Preview */}
              <div
                className="h-48 w-full relative"
                style={{ backgroundColor: formats.hex }}
              >
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/50 transition-colors"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{formats.name}</h2>
                  <p className="text-gray-300">{formats.hex}</p>
                </div>

                {/* Color Formats */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-white">Color Formats</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {copyButtons.map((btn) => (
                      <div
                        key={btn.label}
                        className="bg-glass-light dark:bg-glass-dark backdrop-blur-md border border-white/10 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-400 text-sm font-medium">{btn.label}</span>
                          <button
                            onClick={() => copyToClipboard(btn.value)}
                            className="text-gray-400 hover:text-white transition-colors"
                            title="Copy"
                          >
                            {copied ? (
                              <FiCheck className="w-4 h-4 text-green-400" />
                            ) : (
                              <FiCopy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                        <p className="text-white font-mono text-sm break-all">{btn.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gradient Preview */}
                <GradientPreview color={formats} />

                {/* Contrast Checker */}
                <ColorContrastChecker color={formats} />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}




