import { useState } from "react";
import { Link } from "wouter";
import { Layers, ListStart, ArrowRight } from "lucide-react";
import StackPage from "./StackPage";
import QueuePage from "./QueuePage";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"stack" | "queue">("stack");

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center font-bold font-display text-xl">
              CS
            </div>
            <span className="font-display font-bold text-lg tracking-tight">DataStructures</span>
          </div>
          
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <span className="text-black">Playground</span>
            <span className="opacity-50 cursor-not-allowed">Learn</span>
            <span className="opacity-50 cursor-not-allowed">Practice</span>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 font-display tracking-tight">
            Stacks vs. Queues
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Interactive visualization to understand how data is stored and retrieved in these fundamental data structures.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm inline-flex">
            <button
              onClick={() => setActiveTab("stack")}
              className={cn(
                "px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all duration-200 relative",
                activeTab === "stack" ? "text-purple-700" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              )}
            >
              {activeTab === "stack" && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-purple-50 border border-purple-100 rounded-xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Piles (Stacks)
              </span>
            </button>
            
            <button
              onClick={() => setActiveTab("queue")}
              className={cn(
                "px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all duration-200 relative",
                activeTab === "queue" ? "text-blue-700" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              )}
            >
              {activeTab === "queue" && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-blue-50 border border-blue-100 rounded-xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <ListStart className="w-4 h-4" />
                Files (Queues)
              </span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {activeTab === "stack" ? <StackPage /> : <QueuePage />}
        </motion.div>
      </main>
      
      {/* Footer / CTA */}
      <footer className="mt-20 border-t border-slate-200 pt-10 text-center">
        <p className="text-slate-500 mb-4">Master Computer Science fundamentals interactively.</p>
        <div className="flex justify-center gap-4">
          <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
            Start Full Course <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
