import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DataBlockProps {
  id: number;
  value: number;
  index: number;
  type: "stack" | "queue";
  isNew?: boolean;
}

export function DataBlock({ id, value, index, type }: DataBlockProps) {
  // Vibrant colors for blocks to make them fun and distinct
  const colors = [
    "bg-cyan-400 border-cyan-600 text-cyan-950",
    "bg-yellow-400 border-yellow-600 text-yellow-950",
    "bg-purple-400 border-purple-600 text-purple-950",
    "bg-pink-400 border-pink-600 text-pink-950",
    "bg-lime-400 border-lime-600 text-lime-950",
  ];

  const colorClass = colors[value % colors.length];

  const stackVariants = {
    initial: { y: -100, opacity: 0, scale: 0.8 },
    animate: { 
      y: 0, 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    },
    exit: { 
      y: -50, 
      opacity: 0, 
      scale: 0.8,
      transition: { duration: 0.2 } 
    }
  };

  const queueVariants = {
    initial: { x: 50, opacity: 0, scale: 0.8 },
    animate: { 
      x: 0, 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    },
    exit: { 
      x: -50, 
      opacity: 0, 
      scale: 0.8,
      transition: { duration: 0.2 } 
    }
  };

  return (
    <motion.div
      layout
      variants={type === "stack" ? stackVariants : queueVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={cn(
        "flex items-center justify-center font-mono font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] border-2 rounded-xl relative",
        type === "stack" ? "w-full h-16" : "min-w-[4rem] h-16 w-16",
        colorClass
      )}
    >
      <span className="relative z-10">{value}</span>
      
      {/* Glossy effect */}
      <div className="absolute inset-0 rounded-[9px] bg-gradient-to-br from-white/30 to-transparent pointer-events-none" />
    </motion.div>
  );
}
