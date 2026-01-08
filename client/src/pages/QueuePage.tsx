import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTopics } from "@/hooks/use-topics";
import { DataBlock } from "@/components/DataBlock";
import { VisualizationControls } from "@/components/VisualizationControls";
import { ExplanationCard } from "@/components/ExplanationCard";
import { AlertCircle, ArrowRight } from "lucide-react";

export default function QueuePage() {
  const { data: topics } = useTopics();
  const queueTopic = topics?.find(t => t.key === "queue");
  
  const [queue, setQueue] = useState<{ id: number; value: number }[]>([]);
  const [nextId, setNextId] = useState(1);
  const [errorShake, setErrorShake] = useState(false);

  const handleEnqueue = () => {
    if (queue.length >= 6) return; // Limit width
    const newValue = Math.floor(Math.random() * 99) + 1;
    setQueue(prev => [...prev, { id: nextId, value: newValue }]);
    setNextId(prev => prev + 1);
  };

  const handleDequeue = () => {
    if (queue.length === 0) {
      triggerError();
      return;
    }
    setQueue(prev => prev.slice(1));
  };

  const handleReset = () => {
    setQueue([]);
    setNextId(1);
  };

  const triggerError = () => {
    setErrorShake(true);
    setTimeout(() => setErrorShake(false), 500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Visualization Container */}
      <div className="relative">
        {/* Pipe/Tunnel style container */}
        <motion.div 
          animate={errorShake ? { x: [-5, 5, -5, 5, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="bg-slate-100 rounded-3xl border-y-4 border-slate-300 min-h-[250px] px-16 flex items-center justify-start relative overflow-hidden"
        >
          {/* Background grid pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
          />
          
          {/* Directional Arrows */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 flex flex-col items-center gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider">Out</span>
            <ArrowRight className="w-6 h-6" />
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 flex flex-col items-center gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider">In</span>
            <ArrowRight className="w-6 h-6" />
          </div>

          <div className="w-full flex gap-3 relative z-10 min-w-full overflow-x-auto p-4 items-center">
            <AnimatePresence mode="popLayout" initial={false}>
              {queue.map((item, index) => (
                <DataBlock 
                  key={item.id} 
                  id={item.id} 
                  value={item.value} 
                  index={index}
                  type="queue" 
                />
              ))}
            </AnimatePresence>
            
            {queue.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium"
              >
                The queue is empty
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Labels */}
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-slate-500 border border-slate-200">
          First In, First Out (FIFO)
        </div>
      </div>

      <VisualizationControls
        onAdd={handleEnqueue}
        onRemove={handleDequeue}
        onReset={handleReset}
        addLabel="Enfiler (Enqueue)"
        removeLabel="Défiler (Dequeue)"
        isAddDisabled={queue.length >= 6}
        colorTheme="blue"
      />

      {errorShake && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex items-center gap-2 text-red-500 justify-center font-medium bg-red-50 p-3 rounded-lg border border-red-100"
        >
          <AlertCircle className="w-4 h-4" />
          Cannot dequeue from an empty queue!
        </motion.div>
      )}

      {queueTopic && (
        <ExplanationCard
          title={queueTopic.title}
          description={queueTopic.description}
          operations={[
            { label: "Enqueue", desc: "Adds an element to the BACK of the queue." },
            { label: "Dequeue", desc: "Removes the element from the FRONT of the queue." }
          ]}
        />
      )}
    </div>
  );
}
