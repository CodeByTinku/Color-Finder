import { useState } from "react";
import { motion } from "framer-motion";
import { FiShuffle } from "react-icons/fi";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import Toast from "./Toast";

export default function RandomColorButton({ onRandomColor }) {
  const { copyToClipboard } = useCopyToClipboard();
  const [showToast, setShowToast] = useState(false);

  const handleClick = async () => {
    const randomColor = onRandomColor();
    if (randomColor) {
      const success = await copyToClipboard(randomColor.hex);
      if (success) {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
      }
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-full shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 transition-all duration-300 flex items-center gap-2 font-medium"
        title="Get random color (Space key)"
      >
        <FiShuffle className="w-5 h-5" />
        <span className="hidden sm:inline">Random Color</span>
      </motion.button>
      {showToast && <Toast message="Random color HEX copied!" />}
    </>
  );
}
