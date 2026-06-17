import React, { useState } from 'react';
import { useJourney } from '../context/JourneyContext';
import type { PhaseData } from '../data/journeyData';
import EditPhaseModal from './EditPhaseModal';
import {
    Users,
    Target,
    BarChart3,
    FileText,
    Lightbulb,
    ArrowRight,
    Monitor,
    Mail,
    Phone,
    MessageCircle,
    Share2,
    Edit2,
    Heart,
    MapPin,
    Star,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

const JourneyMap: React.FC = () => {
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
        <div className="min-h-screen bg-slate-50 p-6 md:p-8 font-sans text-slate-800">

            {/* Header Section */}
            <header className="mb-8">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-brand-100 text-brand-600 rounded-xl">
                            <Users size={32} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Persona de Ejemplo</h1>
                            <p className="text-slate-500">Cargo / Industria • Edad • Rol</p>
                        </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                        <h2 className="text-3xl font-light text-slate-700">El <span className="text-brand-600 font-semibold">Viaje del Cliente</span></h2>
                        <div className="flex items-center justify-end gap-2 text-sm text-slate-400 mt-1">
                            <span>Uno a Uno</span>
                            <ArrowRight size={14} />
                            <span>Y Más Allá</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Map Container - Scrollable */}
            <div className="relative group/scroll">

                {/* Navigation Arrows */}
                <button
                    onClick={() => scrollHorizontally('left')}
                    className="absolute left-0 top-[40%] md:top-1/2 -translate-y-1/2 z-20 p-3 md:p-4 bg-white/90 hover:bg-white backdrop-blur-xl border border-slate-200 rounded-r-3xl text-brand-600 shadow-xl transition-all opacity-100 xl:opacity-0 xl:group-hover/scroll:opacity-100"
                    title="Mover hacia la izquierda"
                >
                    <ChevronLeft size={28} />
                </button>
                <button
                    onClick={() => scrollHorizontally('right')}
                    className="absolute right-0 top-[40%] md:top-1/2 -translate-y-1/2 z-20 p-3 md:p-4 bg-white/90 hover:bg-white backdrop-blur-xl border border-slate-200 rounded-l-3xl text-brand-600 shadow-xl transition-all opacity-100 xl:opacity-0 xl:group-hover/scroll:opacity-100"
                    title="Mover hacia la derecha"
                >
                    <ChevronRight size={28} />
                </button>

                <div ref={scrollContainerRef} className="overflow-x-auto pb-6 custom-scrollbar-light relative scroll-smooth">
                    <div className="min-w-[1200px] px-4 md:px-12">

                        {/* Grid Layout */}
                        <div className="grid grid-cols-[200px_repeat(5,1fr)] gap-4">

                            {/* 1. Header Row (Phases) */}
                            <div className="col-span-1 border-r border-slate-200 pr-4 flex items-end justify-end pb-4">
                                <span className="font-semibold text-slate-400 uppercase tracking-wider text-sm">Etapas</span>
                            </div>
                            {phases.map((phase, index) => (
                                <div key={phase.id} className={`group relative p-6 rounded-t-2xl border-t-4 ${phase.color.replace('bg-', 'border-').replace('border-', 'border-l-')} ${phase.color} hover:shadow-md transition-all`}>
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-current text-center font-bold flex items-center justify-center shadow-sm z-10" style={{ borderColor: 'currentColor', color: 'gray' }}>
                                        <span className="text-slate-600">{index + 1}</span>
                                    </div>

                                    {/* Edit Button */}
                                    <button
                                        onClick={() => handleEditClick(phase)}
                                        className="absolute top-2 right-2 p-1.5 bg-white/50 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white text-slate-400 hover:text-brand-600 transition-all transform hover:scale-105"
                                        title="Editar Fase"
                                    >
                                        <Edit2 size={16} />
                                    </button>

                                    <h3 className="text-xl font-bold text-slate-800 text-center mt-2 uppercase tracking-wide">{phase.name}</h3>
                                    <p className="text-center text-slate-500 text-sm mt-1">{phase.description}</p>

                                    {/* New Fields Section */}
                                    <div className="mt-4 space-y-3 bg-white/60 p-4 rounded-xl border border-white/80">
                                        {/* El Síntoma */}
                                        <div className="flex items-start gap-2">
                                            <Heart className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">El Síntoma</h4>
                                                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{phase.symptom}</p>
                                            </div>
                                        </div>

                                        {/* El Canal */}
                                        <div className="flex items-start gap-2">
                                            <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">El Canal</h4>
                                                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{phase.channel}</p>
                                            </div>
                                        </div>

                                        {/* La Promesa */}
                                        <div className="flex items-start gap-2">
                                            <Star className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">La Promesa</h4>
                                                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{phase.promise}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {index < phases.length - 1 && (
                                        <div className="absolute top-1/2 -right-6 z-0 text-slate-300 hidden">
                                            <ArrowRight size={24} />
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* 2. Customer Goals / Actions */}
                            <div className="col-span-1 bg-slate-800 text-white rounded-l-xl p-4 flex items-center justify-center relative">
                                <div className="text-center">
                                    <Target className="w-8 h-8 mx-auto mb-2 opacity-80" />
                                    <h4 className="font-bold uppercase tracking-wider text-sm">Objetivos y Acciones</h4>
                                    <p className="text-xs text-slate-400 mt-1">¿Qué está haciendo el cliente?</p>
                                </div>
                            </div>
                            {phases.map((phase) => (
                                <div key={`goals-${phase.id}`} className={`p-4 ${phase.color} border-l border-white/50 first:border-l-0`}>
                                    <ul className="space-y-2">
                                        {phase.customerGoals.map((goal, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 bg-white/60 p-2 rounded-lg shadow-sm">
                                                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                                                <span>{goal}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                            {/* 3. Touchpoints (Channels) */}
                            <div className="col-span-1 bg-teal-700 text-white rounded-l-xl p-4 flex items-center justify-center">
                                <div className="text-center">
                                    <Monitor className="w-8 h-8 mx-auto mb-2 opacity-80" />
                                    <h4 className="font-bold uppercase tracking-wider text-sm">Canales</h4>
                                </div>
                            </div>
                            {phases.map((phase) => (
                                <div key={`channels-${phase.id}`} className="p-4 bg-teal-50/50 border-l border-teal-100 flex flex-wrap content-start gap-2">
                                    {phase.touchpoints.map((tp, idx) => (
                                        <div key={idx} className="flex flex-col items-center justify-center p-2 bg-white border border-teal-100 rounded-lg w-20 h-20 shadow-sm hover:shadow-md transition-shadow">
                                            <div className="text-teal-600 mb-1">
                                                {tp.label === 'Search' && <Share2 size={16} />}
                                                {tp.label.includes('Email') && <Mail size={16} />}
                                                {tp.label === 'Website' && <Monitor size={16} />}
                                                {tp.label === 'Call' && <Phone size={16} />}
                                                {!['Search', 'Email', 'Website', 'Call'].some(k => tp.label.includes(k)) && <MessageCircle size={16} />}
                                            </div>
                                            <span className="text-[10px] uppercase text-center font-medium text-slate-600 leading-tight">{tp.label}</span>
                                        </div>
                                    ))}
                                </div>
                            ))}

                            {/* 4. Key Metrics */}
                            <div className="col-span-1 bg-slate-700 text-white rounded-l-xl p-4 flex items-center justify-center">
                                <div className="text-center">
                                    <BarChart3 className="w-8 h-8 mx-auto mb-2 opacity-80" />
                                    <h4 className="font-bold uppercase tracking-wider text-sm">Métricas Clave</h4>
                                    <p className="text-xs text-slate-400 mt-1">¿KPIs alcanzados?</p>
                                </div>
                            </div>
                            {phases.map((phase) => (
                                <div key={`metrics-${phase.id}`} className="p-4 bg-slate-50 border-l border-slate-200">
                                    <ul className="space-y-1">
                                        {phase.keyMetrics.map((metric, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                                                <span className="w-1 h-1 rounded-full bg-brand-500 shrink-0" />
                                                {metric}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                            {/* 5. Content / Responses */}
                            <div className="col-span-1 bg-emerald-700 text-white rounded-l-xl p-4 flex items-center justify-center">
                                <div className="text-center">
                                    <FileText className="w-8 h-8 mx-auto mb-2 opacity-80" />
                                    <h4 className="font-bold uppercase tracking-wider text-sm">Contenido y Recursos</h4>
                                </div>
                            </div>
                            {phases.map((phase) => (
                                <div key={`content-${phase.id}`} className="p-4 bg-emerald-50/50 border-l border-emerald-100">
                                    <div className="text-sm text-slate-600 space-y-2">
                                        {phase.contentAssets.join(', ')}
                                    </div>
                                </div>
                            ))}

                            {/* 6. Opportunities */}
                            <div className="col-span-1 bg-white border-2 border-dashed border-slate-300 rounded-l-xl p-4 flex items-center justify-center">
                                <div className="text-center text-slate-500">
                                    <Lightbulb className="w-8 h-8 mx-auto mb-2 text-amber-500" />
                                    <h4 className="font-bold uppercase tracking-wider text-sm">Oportunidades</h4>
                                    <p className="text-xs mt-1">¿Cómo podemos mejorar?</p>
                                </div>
                            </div>
                            {phases.map((phase) => (
                                <div key={`opps-${phase.id}`} className="p-4 bg-white border-l border-slate-100">
                                    <ul className="space-y-2">
                                        {phase.opportunities.map((opp, idx) => (
                                            <li key={idx} className="text-xs text-brand-600 font-medium flex items-start gap-1">
                                                <span className="text-amber-500 shrink-0 text-base leading-none">•</span>
                                                {opp}
                                            </li>
                                        ))}
                                    </ul>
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

                {/* Footer - D-Mente Digital Branding */}
                <footer className="mt-12 pb-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                            <img
                                src="/1.png"
                                alt="D-Mente Digital"
                                className="w-16 h-16 object-contain"
                            />
                            <div className="text-center md:text-left">
                                <p className="text-sm font-semibold text-slate-700">
                                    Desarrollado por <span className="text-brand-600 font-bold">D-Mente Digital</span>
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Estrategia de Marketing Digital y Construcción de Comunidad
                                </p>
                            </div>
                        </div>
                    </div>
                </footer>

                {/* Custom CSS for custom-scrollbar-light */}
                <style dangerouslySetInnerHTML={{
                    __html: `
                .custom-scrollbar-light::-webkit-scrollbar {
                    height: 12px;
                }
                .custom-scrollbar-light::-webkit-scrollbar-track {
                    background: rgba(241, 245, 249, 1);
                    border-radius: 10px;
                    margin: 0 16px;
                }
                .custom-scrollbar-light::-webkit-scrollbar-thumb {
                    background: rgba(14, 165, 233, 0.4);
                    border-radius: 10px;
                }
                .custom-scrollbar-light::-webkit-scrollbar-thumb:hover {
                    background: rgba(14, 165, 233, 0.8);
                }
            `}} />
            </div>
        </div>
    );
};

export default JourneyMap;
