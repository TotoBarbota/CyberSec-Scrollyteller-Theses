import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function IllusionUI() {
    const [state, setState] = useState<'safe' | 'danger'>('safe');

    // Auto-cycle state every few seconds to keep the visual "alive"
    useEffect(() => {
        const interval = setInterval(() => {
            setState(prev => prev === 'safe' ? 'danger' : 'safe');
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const isDanger = state === 'danger';

    return (
        <div className="w-full h-full min-h-[400px] flex items-center justify-center relative overflow-hidden bg-grid-small-white/5">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />
            
            {/* The "Deceptive" Interface */}
            <div className="relative z-10 w-full max-w-sm p-8 rounded-xl border border-white/10 bg-black/60 backdrop-blur-md shadow-2xl">
                <div className="flex justify-between items-center mb-8">
                    <motion.div 
                        animate={{ 
                            color: isDanger ? '#EF4444' : '#10B981' 
                        }}
                        className="font-mono text-sm tracking-widest uppercase font-bold"
                    >
                        {isDanger ? 'SYSTEM CRITICAL' : 'SYSTEM OPTIMAL'}
                    </motion.div>
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                </div>

                <div className="space-y-6">
                    <p className="text-sm text-gray-400 font-sans">
                        Confirm security protocol implementation for Sector 7G. 
                        Please read carefully before proceeding.
                    </p>

                    {/* The Trick: Buttons swap colors/labels or positions */}
                    <div className="grid grid-cols-2 gap-4">
                        <motion.button
                            layout
                            className={`p-4 rounded-lg font-bold border transition-colors ${
                                isDanger 
                                    ? 'bg-green-600/20 border-green-500/50 text-green-400 hover:bg-green-600/30' 
                                    : 'bg-red-600/20 border-red-500/50 text-red-400 hover:bg-red-600/30'
                            }`}
                        >
                            {isDanger ? 'IGNORE ALERT' : 'DELETE ALL'}
                        </motion.button>
                        
                        <motion.button
                            layout
                            className={`p-4 rounded-lg font-bold border transition-colors ${
                                isDanger 
                                    ? 'bg-red-600/20 border-red-500/50 text-red-400 hover:bg-red-600/30' 
                                    : 'bg-green-600/20 border-green-500/50 text-green-400 hover:bg-green-600/30'
                            }`}
                        >
                            {isDanger ? 'FIX NOW' : 'SAVE DATA'}
                        </motion.button>
                    </div>

                    <div className="mt-6 p-4 rounded bg-white/5 border border-white/5 text-xs text-gray-500 font-mono">
                        STATUS_CODE: {isDanger ? '0xF3_ERROR' : '0x00_OK'} <br/>
                        Trying to mislead user: {isDanger ? 'ACTIVE' : 'STANDBY'}
                    </div>
                </div>

                {/* Cognitive Bias Overlay */}
                <AnimatePresence>
                    {isDanger && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-purple-500/5 backdrop-blur-[1px] flex items-center justify-center pointer-events-none"
                        >
                            <motion.div 
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                className="bg-black/90 border border-purple-500 p-4 rounded text-center"
                            >
                                <h3 className="text-purple-400 font-bold mb-1">COGNITIVE DISSONANCE</h3>
                                <p className="text-xs text-gray-300">
                                    Did you reach for the Green button<br/>even though it said "IGNORE"?
                                </p>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
