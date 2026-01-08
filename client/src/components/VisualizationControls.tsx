import { motion } from "framer-motion";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface VisualizationControlsProps {
  onAdd: () => void;
  onRemove: () => void;
  onReset: () => void;
  addLabel: string;
  removeLabel: string;
  isAddDisabled?: boolean;
  isRemoveDisabled?: boolean;
  colorTheme: "blue" | "yellow" | "purple";
}

export function VisualizationControls({
  onAdd,
  onRemove,
  onReset,
  addLabel,
  removeLabel,
  isAddDisabled,
  isRemoveDisabled,
  colorTheme,
}: VisualizationControlsProps) {
  const themeColors = {
    blue: "bg-blue-500 hover:bg-blue-600 shadow-blue-500/20",
    yellow: "bg-yellow-500 hover:bg-yellow-600 shadow-yellow-500/20",
    purple: "bg-purple-500 hover:bg-purple-600 shadow-purple-500/20",
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center p-6 bg-white rounded-2xl border border-border shadow-sm">
      <div className="flex gap-3 w-full sm:w-auto">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAdd}
          disabled={isAddDisabled}
          className={cn(
            "flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white shadow-lg transition-colors min-w-[160px]",
            themeColors[colorTheme],
            isAddDisabled && "opacity-50 cursor-not-allowed saturate-0"
          )}
        >
          <Plus className="w-5 h-5" strokeWidth={3} />
          {addLabel}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRemove}
          disabled={isRemoveDisabled}
          className={cn(
            "flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold bg-white border-2 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors shadow-sm min-w-[160px]",
            isRemoveDisabled && "opacity-50 cursor-not-allowed"
          )}
        >
          <Minus className="w-5 h-5" strokeWidth={3} />
          {removeLabel}
        </motion.button>
      </div>

      <div className="w-px h-8 bg-slate-200 hidden sm:block mx-2" />

      <motion.button
        whileHover={{ scale: 1.05, rotate: 180 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.3 }}
        onClick={onReset}
        className="p-3 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        title="Reset"
      >
        <RotateCcw className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
