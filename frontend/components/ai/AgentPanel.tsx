"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Brain, Loader2, Sparkles } from "lucide-react";

interface AgentPanelProps {
    insight: string | null;
    techDetail?: string | null;
    projectName: string;
    isVisible: boolean;
    isLoading: boolean;
    onDismiss: () => void;
}

export default function AgentPanel({
    insight,
    techDetail,
    projectName,
    isVisible,
    isLoading,
    onDismiss,
}: AgentPanelProps) {
    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 20, scale: 0.98, filter: "blur(4px)" }}
                    transition={{
                        duration: 0.4,
                        ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)]"
                >
                    {/* Glow backdrop */}
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-accent/20 via-blue-accent/20 to-purple-accent/20 blur-lg" />

                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/90 backdrop-blur-xl shadow-2xl shadow-black/50">
                        {/* Animated top border */}
                        <motion.div
                            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-accent via-blue-accent to-purple-accent"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        />

                        {/* Header */}
                        <div className="flex items-center justify-between px-5 pt-4 pb-3">
                            <div className="flex items-center gap-2.5">
                                <motion.div
                                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-accent/20 to-blue-accent/20 border border-cyan-accent/20"
                                    animate={isLoading ? { rotate: [0, 360] } : {}}
                                    transition={isLoading ? { duration: 2, repeat: Infinity, ease: "linear" } : {}}
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-4 w-4 text-cyan-accent" />
                                    ) : (
                                        <Brain className="h-4 w-4 text-cyan-accent" />
                                    )}
                                </motion.div>
                                <div>
                                    <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                                        AI Architect
                                        <Sparkles className="h-3 w-3 text-cyan-accent" />
                                    </p>
                                    <p className="text-[10px] text-zinc-500 mt-0.5">
                                        Analyzing: {projectName}
                                    </p>
                                </div>
                            </div>
                            <motion.button
                                onClick={onDismiss}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-white/10 hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                            </motion.button>
                        </div>

                        {/* Content */}
                        <div className="px-5 pb-5">
                            {isLoading ? (
                                <div className="space-y-3 py-2">
                                    {/* Skeleton loader */}
                                    <motion.div
                                        className="h-3 rounded-full bg-white/5"
                                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    />
                                    <motion.div
                                        className="h-3 w-4/5 rounded-full bg-white/5"
                                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ duration: 1.5, repeat: Infinity, delay: 0.1 }}
                                    />
                                    <motion.div
                                        className="h-3 w-3/5 rounded-full bg-white/5"
                                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                                    />
                                </div>
                            ) : insight ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.4 }}
                                    className="space-y-3"
                                >
                                    {/* Main insight */}
                                    <p className="text-sm leading-relaxed text-zinc-300">
                                        {insight}
                                    </p>

                                    {/* Tech detail */}
                                    {techDetail && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3, duration: 0.3 }}
                                            className="rounded-lg border border-white/5 bg-white/[0.02] p-3"
                                        >
                                            <p className="text-xs font-medium text-cyan-accent mb-1.5">
                                                💡 Technical Deep Dive
                                            </p>
                                            <p className="text-xs leading-relaxed text-zinc-400">
                                                {techDetail}
                                            </p>
                                        </motion.div>
                                    )}

                                    {/* Source badge */}
                                    <div className="flex items-center gap-2 pt-1">
                                        <span className="text-[10px] text-zinc-600">
                                            Powered by Gemini 2.5 Flash · RAG Pipeline
                                        </span>
                                        <motion.div
                                            className="h-1.5 w-1.5 rounded-full bg-green-500"
                                            animate={{
                                                boxShadow: [
                                                    "0 0 0 0 rgba(34, 197, 94, 0.4)",
                                                    "0 0 0 4px rgba(34, 197, 94, 0)",
                                                ],
                                            }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    </div>
                                </motion.div>
                            ) : null}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
