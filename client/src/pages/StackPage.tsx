import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTopics } from "@/hooks/use-topics";
import { DataBlock } from "@/components/DataBlock";
import { VisualizationControls } from "@/components/VisualizationControls";
import { ExplanationCard } from "@/components/ExplanationCard";
import { AlertCircle } from "lucide-react";

export default function StackPage() {
  const { data: topics } = useTopics();
  const stackTopic = topics?.find(t => t.key === "stack");
  
  const [stack, setStack] = useState<{ id: number; value: number }[]>([]);
  const [nextId, setNextId] = useState(1);
  const [errorShake, setErrorShake] = useState(false);

  const handlePush = () => {
    if (stack.length >= 7) return; // Limit height
    const newValue = Math.floor(Math.random() * 99) + 1;
    setStack(prev => [{ id: nextId, value: newValue }, ...prev]);
    setNextId(prev => prev + 1);
  };

  const handlePop = () => {
    if (stack.length === 0) {
      triggerError();
      return;
    }
    setStack(prev => prev.slice(1));
  };

  const handleReset = () => {
    setStack([]);
    setNextId(1);
  };

  const triggerError = () => {
    setErrorShake(true);
    setTimeout(() => setErrorShake(false), 500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Visualization Container */}
      <div className="relative">
        {/* Container frame - bucket style */}
        <motion.div 
          animate={errorShake ? { x: [-5, 5, -5, 5, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="bg-slate-100 rounded-b-3xl border-x-4 border-b-4 border-slate-300 min-h-[400px] p-8 flex flex-col justify-end items-center relative overflow-hidden"
        >
          {/* Background grid pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
          />
          
          <div className="w-full max-w-[200px] flex flex-col-reverse gap-3 relative z-10">
            <AnimatePresence mode="popLayout">
              {stack.map((item, index) => (
                <DataBlock 
                  key={item.id} 
                  id={item.id} 
                  value={item.value} 
                  index={index}
                  type="stack" 
                />
              ))}
            </AnimatePresence>
            
            {stack.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium text-center"
              >
                The stack is empty
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Labels */}
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-slate-500 border border-slate-200">
          Last In, First Out (LIFO)
        </div>
      </div>

      <VisualizationControls
        onAdd={handlePush}
        onRemove={handlePop}
        onReset={handleReset}
        addLabel="Empiler (Push)"
        removeLabel="Dépiler (Pop)"
        isAddDisabled={stack.length >= 7}
        colorTheme="purple"
      />

      {errorShake && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex items-center gap-2 text-red-500 justify-center font-medium bg-red-50 p-3 rounded-lg border border-red-100"
        >
          <AlertCircle className="w-4 h-4" />
          Cannot pop from an empty stack!
        </motion.div>
      )}

      {stackTopic && (
        <ExplanationCard
          title={stackTopic.title}
          description={stackTopic.description}
          operations={[
            { label: "Push", desc: "Adds an element to the TOP of the stack." },
            { label: "Pop", desc: "Removes the element from the TOP of the stack." }
          ]}
        />
      )}
    </div>
  );
}
