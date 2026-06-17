import React, { useState } from 'react';
import { useJourney } from '../context/JourneyContext';
import type { PhaseData } from '../data/journeyData';
import EditPhaseModal from './EditPhaseModal';
import {
    Activity,
    Target,
    BarChart3,
    FileText,
    Lightbulb,
    ArrowRight,
    Heart,
    MapPin,
    Star,
    Edit2,
    Zap,
    TrendingUp,
    Shield,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

const PipelineView: React.FC = () => {
    const { phases, updatePhase } = useJourney();
    const [editingPhase, setEditingPhase] = useState<PhaseData | null>(null);
    const scrollContainerRef = React.useRef<HTMLDivElement>(null);

    const scrollHorizontally = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = direction === 'left' ? -400 : 400;
            scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    const handleEditClick = (phase: PhaseData) => {
        setEditingPhase(phase);
    };

    const handleSavePhase = (updatedPhase: PhaseData) => {
        updatePhase(updatedPhase);
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-200 p-6 md:p-8 font-sans">
            {/* Header Section */}
            <header className="mb-12 relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 blur-[100px] rounded-full -z-10" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full -z-10" />

                <div className="flex flex-col md:flex-row items-center justify-between bg-slate-900/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-800 shadow-2xl">
                    <div className="flex items-center gap-6">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-brand-500/30 blur-2xl rounded-full group-hover:bg-brand-500/50 transition-all"></div>
                            <img
                                src="/logo-cyan.png?v=1.1"
                                alt="D-Mente Digital"
                                className="w-20 h-20 object-contain relative z-10 transition-transform group-hover:scale-110"
                            />
                        </div>
                        <div className="h-16 w-px bg-slate-800 hidden md:block"></div>
                        <div>
                            <h1 className="text-3xl font-black text-white leading-tight tracking-tighter">D-Mente <span className="text-brand-400">Digital</span></h1>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                                Ingeniería de Comunidad & Revisión Analítica
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 md:mt-0 text-right">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500/10 text-brand-400 rounded-full text-sm font-bold uppercase tracking-widest mb-2 border border-brand-500/20">
                            <Activity size={16} />
                            Strategic Flow
                        </div>
                        <h2 className="text-4xl font-light text-slate-300 tracking-tight">
                            Customer <span className="text-brand-400 font-bold">Pipeline</span>
                        </h2>
                    </div>
                </div>
            </header>

            {/* Pipeline Flow Area */}
            <div className="relative group/scroll">

                {/* Navigation Arrows */}
                <button
                    onClick={() => scrollHorizontally('left')}
                    className="absolute left-0 top-[40%] md:top-1/2 -translate-y-1/2 z-20 p-3 md:p-4 bg-slate-900/80 hover:bg-brand-500/20 backdrop-blur-xl border border-slate-700/50 rounded-r-3xl text-brand-400 shadow-2xl transition-all opacity-100 xl:opacity-0 xl:group-hover/scroll:opacity-100"
                    title="Mover hacia la izquierda"
                >
                    <ChevronLeft size={28} />
                </button>
                <button
                    onClick={() => scrollHorizontally('right')}
                    className="absolute right-0 top-[40%] md:top-1/2 -translate-y-1/2 z-20 p-3 md:p-4 bg-slate-900/80 hover:bg-brand-500/20 backdrop-blur-xl border border-slate-700/50 rounded-l-3xl text-brand-400 shadow-2xl transition-all opacity-100 xl:opacity-0 xl:group-hover/scroll:opacity-100"
                    title="Mover hacia la derecha"
                >
                    <ChevronRight size={28} />
                </button>

                <div ref={scrollContainerRef} className="relative overflow-x-auto pb-8 custom-scrollbar scroll-smooth">
                    <div className="flex items-start gap-0 min-w-max px-4">
                        {phases.map((phase, index) => (
                            <div key={phase.id} className="flex items-center group">
                                {/* Phase Card */}
                                <div className="relative w-80">
                                    {/* Connection Line Top */}
                                    {index > 0 && (
                                        <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-12 h-0.5 bg-gradient-to-r from-slate-700 to-slate-800 hidden lg:block" />
                                    )}

                                    {/* Main Card Design */}
                                    <div className={`relative p-1 rounded-[2.5rem] bg-gradient-to-b ${index === 0 ? 'from-emerald-400/30 to-slate-800/50' :
                                        index === 1 ? 'from-sky-400/30 to-slate-800/50' :
                                            index === 2 ? 'from-orange-400/30 to-slate-800/50' :
                                                index === 3 ? 'from-indigo-400/30 to-slate-800/50' :
                                                    'from-rose-400/30 to-slate-800/50'
                                        } shadow-2xl group-hover:scale-[1.02] transition-all duration-500`}>

                                        <div className="bg-[#1e293b]/90 backdrop-blur-xl rounded-[2.3rem] p-6 h-full border border-white/5">

                                            {/* Header: Phase Number & Name */}
                                            <div className="flex items-center justify-between mb-6">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-lg ${index === 0 ? 'bg-emerald-500/20 text-emerald-400' :
                                                        index === 1 ? 'bg-sky-500/20 text-sky-400' :
                                                            index === 2 ? 'bg-orange-500/20 text-orange-400' :
                                                                index === 3 ? 'bg-indigo-500/20 text-indigo-400' :
                                                                    'bg-rose-500/20 text-rose-400'
                                                        }`}>
                                                        {index + 1}
                                                    </div>
                                                    <h3 className="text-lg font-black text-white uppercase tracking-tight leading-tight max-w-[150px]">
                                                        {phase.name}
                                                    </h3>
                                                </div>

                                                <button
                                                    onClick={() => handleEditClick(phase)}
                                                    className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-colors shadow-inner"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                            </div>

                                            {/* The Core Flow (Symptoms -> Process -> Promise) */}
                                            <div className="space-y-4">
                                                {/* El Síntoma */}
                                                <div className="bg-slate-800/50 rounded-2xl p-4 border border-white/5 group-hover:bg-slate-800/80 transition-all">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <Heart size={14} className="text-rose-400" />
                                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">El Síntoma</span>
                                                    </div>
                                                    <p className="text-xs text-slate-300 italic leading-relaxed">
                                                        "{phase.symptom}"
                                                    </p>
                                                </div>

                                                {/* El Canal & La Promesa */}
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div className="bg-slate-800/50 rounded-2xl p-3 border border-white/5">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <MapPin size={12} className="text-blue-400" />
                                                            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Canal</span>
                                                        </div>
                                                        <p className="text-[10px] text-slate-300 font-medium line-clamp-3">
                                                            {phase.channel}
                                                        </p>
                                                    </div>
                                                    <div className="bg-slate-800/50 rounded-2xl p-3 border border-white/5">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <Star size={12} className="text-amber-400" />
                                                            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Promesa</span>
                                                        </div>
                                                        <p className="text-[10px] text-slate-300 font-medium line-clamp-3">
                                                            {phase.promise}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Divider with Arrow */}
                                                <div className="flex items-center justify-center py-2">
                                                    <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent w-full relative">
                                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#1e293b] p-1 rounded-full border border-slate-700">
                                                            <Zap size={10} className="text-brand-400" />
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Actions/Goals Section */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-3 px-2">
                                                        <Target size={14} className="text-brand-400" />
                                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hitos del Cliente</span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {phase.customerGoals.map((goal, idx) => (
                                                            <span key={idx} className="px-3 py-1.5 bg-brand-500/5 border border-brand-500/10 rounded-lg text-[10px] text-brand-300 font-medium">
                                                                {goal}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Metrics Section */}
                                                <div className="bg-slate-900/40 rounded-2xl p-4 border border-white/5">
                                                    <div className="flex items-center justify-between mb-3">
                                                        <div className="flex items-center gap-2">
                                                            <BarChart3 size={14} className="text-emerald-400" />
                                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Kpis</span>
                                                        </div>
                                                        <TrendingUp size={12} className="text-emerald-500/50" />
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        {phase.keyMetrics.map((metric, idx) => (
                                                            <div key={idx} className="flex items-center gap-2">
                                                                <div className="w-1 h-1 rounded-full bg-emerald-500/50" />
                                                                <span className="text-[10px] text-slate-400 font-medium">{metric}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Chevron Connector */}
                                {index < phases.length - 1 && (
                                    <div className="px-4 flex flex-col items-center gap-2">
                                        <div className="w-16 h-16 rounded-full bg-slate-900/50 backdrop-blur-md border border-slate-800 flex items-center justify-center shadow-xl">
                                            <ArrowRight size={24} className="text-brand-500 animate-pulse" />
                                        </div>
                                        <div className="h-20 w-px bg-gradient-to-b from-transparent via-slate-800 to-transparent" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Opportunities & Resources Section - Bottom Layout */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Opportunities Panel */}
                    <div className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl -z-10" />
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-amber-500/20 text-amber-500 rounded-2xl">
                                <Lightbulb size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">Oportunidades de Mejora</h3>
                                <p className="text-sm text-slate-400">Puntos de fricción a resolver por etapa</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {phases.map((phase) => (
                                <div key={`opps-panel-${phase.id}`} className="space-y-3">
                                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-wider px-2 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                                        {phase.name}
                                    </h4>
                                    <div className="space-y-2">
                                        {phase.opportunities.map((opp, idx) => (
                                            <div key={idx} className="bg-slate-800/40 p-3 rounded-xl border border-white/5 text-[11px] text-slate-300 leading-relaxed hover:border-brand-500/30 transition-colors">
                                                {opp}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Content & Resources Panel */}
                    <div className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-3xl -z-10" />
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-brand-500/20 text-brand-400 rounded-2xl">
                                <FileText size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">Kit de Recursos</h3>
                                <p className="text-sm text-slate-400">Activos necesarios para cada punto de contacto</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {phases.map((phase) => (
                                <div key={`content-panel-${phase.id}`} className="space-y-3">
                                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-wider px-2 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                                        {phase.name}
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {phase.contentAssets.map((asset, idx) => (
                                            <div key={idx} className="bg-slate-800/40 px-3 py-2 rounded-lg border border-white/5 text-[10px] text-brand-300 font-medium flex items-center gap-2">
                                                <Shield size={10} className="text-brand-500/50" />
                                                {asset}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Editor Modal */}
                <EditPhaseModal
                    phase={editingPhase}
                    isOpen={!!editingPhase}
                    onClose={() => setEditingPhase(null)}
                    onSave={handleSavePhase}
                />

                {/* Footer - Branding */}
                <footer className="mt-16 pb-8 border-t border-slate-800 pt-12">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-slate-900/30 p-10 rounded-[3rem] border border-slate-800 shadow-xl backdrop-blur-sm">
                        <div className="relative">
                            <div className="absolute inset-0 bg-brand-500/20 blur-2xl rounded-full" />
                            <img
                                src="/logo-cyan.png?v=1.1"
                                alt="D-Mente Digital"
                                className="w-20 h-20 object-contain relative z-10"
                            />
                        </div>
                        <div className="text-center md:text-left">
                            <p className="text-lg font-bold text-white tracking-tight">
                                Arquitectura Digital por <span className="text-brand-400 underline decoration-2 underline-offset-4">D-Mente Digital</span>
                            </p>
                            <p className="text-sm text-slate-500 mt-2 font-medium max-w-md">
                                Optimizando la experiencia del usuario y construyendo ecosistemas digitales de alto rendimiento.
                            </p>
                            <div className="flex gap-4 mt-6 justify-center md:justify-start">
                                <div className="h-1 w-12 bg-brand-500 rounded-full" />
                                <div className="h-1 w-4 bg-slate-700 rounded-full" />
                                <div className="h-1 w-4 bg-slate-700 rounded-full" />
                            </div>
                        </div>
                    </div>
                </footer>

                {/* Custom CSS for scrollbar */}
                <style dangerouslySetInnerHTML={{
                    __html: `
                .custom-scrollbar::-webkit-scrollbar {
                    height: 12px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(30, 41, 59, 0.5);
                    border-radius: 10px;
                    margin: 0 16px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(14, 165, 233, 0.5);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(14, 165, 233, 0.8);
                }
            `}} />
            </div>
        </div>
    );
};

export default PipelineView;
