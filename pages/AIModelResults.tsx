
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, Bell } from 'lucide-react';
import Button from '../components/common/Button';
import JotformModal from '../components/common/JotformModal';
import {
  modelResultsDataQ1,
  modelResultsDataQ2,
  modelResultsDataQ3
} from '../data/publishedResults';

const Medal = ({ rank, isUngraded }: { rank: number; isUngraded?: boolean }) => {
    const baseClasses = "mr-3 font-bold w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full text-xs shadow-sm";
    if (isUngraded) return <div className={`${baseClasses} bg-amber-100 text-amber-900 border border-amber-300 font-mono text-[10px]`}>--</div>;
    if (rank === 0) return <div className={`${baseClasses} bg-black text-white ring-2 ring-black/50`} aria-label="Rank 1">1</div>;
    if (rank === 1) return <div className={`${baseClasses} bg-gray-300 text-black ring-2 ring-gray-400`} aria-label="Rank 2">2</div>;
    if (rank === 2) return <div className={`${baseClasses} bg-gold/20 text-gold ring-2 ring-gold/40`} aria-label="Rank 3">3</div>;
    return <div className={`mr-3 font-mono text-black/40 w-7 text-center flex-shrink-0 text-sm`}>{rank + 1}.</div>;
};

const AIModelResults = () => {
    const [selectedQuarter, setSelectedQuarter] = useState<'Q1_2026' | 'Q2_2026' | 'Q3_2026'>('Q3_2026');
    const [openModel, setOpenModel] = useState<string | null>(null);
    const [isUpdatesModalOpen, setIsUpdatesModalOpen] = useState(false);
    const resultsRef = useRef<HTMLDivElement>(null);

    const currentData = selectedQuarter === 'Q1_2026' 
        ? modelResultsDataQ1 
        : selectedQuarter === 'Q2_2026' 
        ? modelResultsDataQ2 
        : modelResultsDataQ3;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const toggleModel = (name: string) => {
        setOpenModel(openModel === name ? null : name);
    };

    useEffect(() => {
        if (openModel && resultsRef.current) {
            // Smoothly scroll to the results section when a model is selected
            requestAnimationFrame(() => {
                const yOffset = -100; // Account for sticky header
                const element = resultsRef.current;
                if (element) {
                    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            });
        }
    }, [openModel]);

    return (
        <div className="bg-white py-16 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <div className="inline-block bg-black/5 text-black border border-black/10 text-[10px] font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-[0.2em]">
                        OFFICIAL_LEADERBOARD_{selectedQuarter}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif text-black mb-2">
                        KAARB (Kenya's Final AI Exam) Results
                    </h1>
                    <p className="text-lg text-black/50 font-light mt-3 mb-6">Benchmarking the world's most powerful models against Kenya's reality.</p>
                    <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
                        <Link to="/kenya-ai-exam">
                            <Button variant="outline" size="sm" className="border-black/20 text-black hover:border-black">
                                ← View Benchmark Questions
                            </Button>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setIsUpdatesModalOpen(true)}
                            className="group inline-flex items-center gap-2 px-4 py-2.5 bg-black text-white hover:bg-gray-800 rounded-lg font-mono text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95"
                        >
                            <Bell className="w-3.5 h-3.5 opacity-80 group-hover:rotate-12 transition-transform" />
                            <span>Get Updates on New Models</span>
                        </button>
                    </div>

                    <div className="flex justify-center items-center space-x-1 sm:space-x-2 bg-gray-100 p-1.5 rounded-xl inline-flex mb-4">
                        <button 
                            onClick={() => {
                                setSelectedQuarter('Q1_2026');
                                setOpenModel(null);
                            }}
                            className={`px-4 sm:px-6 py-2 rounded-lg font-bold text-xs sm:text-sm tracking-wider sm:tracking-widest uppercase transition-all duration-300 ${selectedQuarter === 'Q1_2026' ? 'bg-white text-black shadow-sm' : 'text-black/50 hover:text-black/80'}`}
                        >
                            Q1 2026
                        </button>
                        <button 
                            onClick={() => {
                                setSelectedQuarter('Q2_2026');
                                setOpenModel(null);
                            }}
                            className={`px-4 sm:px-6 py-2 rounded-lg font-bold text-xs sm:text-sm tracking-wider sm:tracking-widest uppercase transition-all duration-300 ${selectedQuarter === 'Q2_2026' ? 'bg-white text-black shadow-sm' : 'text-black/50 hover:text-black/80'}`}
                        >
                            Q2 2026
                        </button>
                        <button 
                            onClick={() => {
                                setSelectedQuarter('Q3_2026');
                                setOpenModel(null);
                            }}
                            className={`px-4 sm:px-6 py-2 rounded-lg font-bold text-xs sm:text-sm tracking-wider sm:tracking-widest uppercase transition-all duration-300 ${selectedQuarter === 'Q3_2026' ? 'bg-white text-black shadow-sm' : 'text-black/50 hover:text-black/80'}`}
                        >
                            Q3 2026
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-xl mb-12 border border-gray-200"
                >
                    <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
                        <h2 className="text-xl font-bold text-black font-mono tracking-tight uppercase">RANKINGS</h2>
                        <div className="text-[10px] text-black/40 uppercase font-black tracking-[0.2em]">Score / Analysis</div>
                    </div>
                    <div className="space-y-2">
                        {currentData.length > 0 ? (
                            currentData.map((model, index) => {
                                const isOpen = openModel === model.name;
                                const isUngraded = typeof model.score !== 'number';
                                const isFailing = typeof model.score === 'number' ? model.score < 50 : false;
                                return (
                                    <div 
                                        key={model.name} 
                                        className={`group flex flex-col sm:flex-row justify-between sm:items-center p-4 rounded-xl border transition-all duration-300 cursor-pointer ${isOpen ? (isFailing ? 'bg-black/5 border-black/20 shadow-md' : (isUngraded ? 'bg-amber-50/50 border-amber-300 shadow-md' : 'bg-gold/5 border-gold shadow-lg')) : 'bg-gray-100 border-gray-200 hover:border-gold/50'}`} 
                                        onClick={() => toggleModel(model.name)}
                                    >
                                        <div className="flex items-center">
                                            <Medal rank={index} isUngraded={isUngraded} />
                                            <div>
                                                <h3 className={`font-bold transition-colors ${isOpen ? (isFailing ? 'text-black' : (isUngraded ? 'text-amber-900' : 'text-gold')) : 'text-black'}`}>{model.name}</h3>
                                                <p className={`text-xs ${isOpen ? (isFailing ? 'text-black/70' : (isUngraded ? 'text-amber-800/80' : 'text-gold/70')) : 'text-black/50'}`}>{model.note}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center mt-2 sm:mt-0">
                                            <div className={`font-mono font-bold ${isUngraded ? 'text-xs uppercase bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full' : `text-xl ${isOpen ? (isFailing ? 'text-black' : 'text-gold') : (model.score === 100 ? 'text-black' : 'text-black')}`}`}>
                                                {typeof model.score === 'number' ? `${model.score}%` : model.score}
                                            </div>
                                            <div className={`ml-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                                                <ChevronDown className={`h-5 w-5 ${isOpen ? (isFailing ? 'text-black' : (isUngraded ? 'text-amber-700' : 'text-gold')) : 'text-black/40'}`} strokeWidth={2} />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-black/60 font-light italic text-lg">No results published for {selectedQuarter.replace('_', ' ')} yet.</p>
                                <p className="text-black/40 text-sm mt-2">Evaluations will appear here once results are released.</p>
                            </div>
                        )}
                    </div>
                </motion.div>

                <AnimatePresence>
                    {openModel && currentData.find(m => m.name === openModel) && (
                        <motion.div
                            ref={resultsRef}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="bg-gray-50 rounded-2xl shadow-xl border border-gray-200 p-8 mb-12">
                                <h2 className="text-2xl font-serif text-black mb-6 flex items-center">
                                    Detailed Analysis: <span className="text-gold ml-2">{openModel}</span>
                                </h2>
                                {currentData.find(m => m.name === openModel)?.answers.map((ans, idx) => (
                                    <div key={idx} className="mb-8 last:mb-0">
                                        <h4 className="text-sm font-bold text-black/40 uppercase tracking-widest mb-3">Question {ans.q} Response Snippet</h4>
                                        <div className="bg-gray-100 p-6 rounded-xl border border-gray-200 italic text-black/80 leading-relaxed font-serif">
                                            "{ans.a}"
                                        </div>
                                    </div>
                                ))}
                                {currentData.find(m => m.name === openModel)?.showFullLink && currentData.find(m => m.name === openModel)?.fullLinkPath && (
                                    <div className="mt-10 pt-6 border-t border-gray-200 flex justify-center">
                                        <Link to={currentData.find(m => m.name === openModel)!.fullLinkPath!}>
                                            <Button variant="gold" size="lg">Read Full Response Script</Button>
                                        </Link>
                                    </div>
                                )}
                                {(!currentData.find(m => m.name === openModel)?.answers || currentData.find(m => m.name === openModel)?.answers?.length === 0) && (
                                    <div className="text-center py-10 text-black/40 italic font-light">
                                        No detailed snippets available for this model's response.
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                
                <div className="mt-16 text-center text-black/30 text-xs font-mono">
                    <p>SYSTEM_VERSION: K001_FINAL_BENCHMARK</p>
                    <p className="mt-1">AUTHORITY: Kazira Research Labs</p>
                </div>
            </div>

            <JotformModal
                isOpen={isUpdatesModalOpen}
                onClose={() => setIsUpdatesModalOpen(false)}
                title="Subscribe to K-AARB Benchmark Drops"
                initialType="benchmark"
            />
        </div>
    );
};

export default AIModelResults;
