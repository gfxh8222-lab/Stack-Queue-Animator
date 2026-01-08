import { motion } from "framer-motion";
import { Info } from "lucide-react";

interface ExplanationCardProps {
  title: string;
  description: string;
  operations: { label: string; desc: string }[];
}

export function ExplanationCard({ title, description, operations }: ExplanationCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm mt-8"
    >
      <div className="bg-slate-50 p-6 border-b border-slate-100 flex items-start gap-4">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg mt-1">
          <Info className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
          <p className="text-slate-600 leading-relaxed">{description}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        {operations.map((op, idx) => (
          <div key={idx} className="p-6 hover:bg-slate-50/50 transition-colors">
            <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              {op.label}
            </h4>
            <p className="text-sm text-slate-500">{op.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
