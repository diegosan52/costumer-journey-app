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
    Edit2
} from 'lucide-react';

const JourneyMap: React.FC = () => {
    const { phases, updatePhase } = useJourney();
    const [editingPhase, setEditingPhase] = useState<PhaseData | null>(null);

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
                            <h1 className="text-2xl font-bold text-slate-900">Sample Persona</h1>
                            <p className="text-slate-500">Job Title / Industry • Age • Job Role</p>
                        </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                        <h2 className="text-3xl font-light text-slate-700">The <span className="text-brand-600 font-semibold">Customer Journey</span></h2>
                        <div className="flex items-center justify-end gap-2 text-sm text-slate-400 mt-1">
                            <span>One-to-One</span>
                            <ArrowRight size={14} />
                            <span>And Then Some</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Map Container - Scrollable */}
            <div className="overflow-x-auto pb-6">
                <div className="min-w-[1200px]">

                    {/* Grid Layout */}
                    <div className="grid grid-cols-[200px_repeat(5,1fr)] gap-4">

                        {/* 1. Header Row (Phases) */}
                        <div className="col-span-1 border-r border-slate-200 pr-4 flex items-end justify-end pb-4">
                            <span className="font-semibold text-slate-400 uppercase tracking-wider text-sm">Stages</span>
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
                                    title="Edit Phase"
                                >
                                    <Edit2 size={16} />
                                </button>

                                <h3 className="text-xl font-bold text-slate-800 text-center mt-2 uppercase tracking-wide">{phase.name}</h3>
                                <p className="text-center text-slate-500 text-sm mt-1">{phase.description}</p>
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
                                <h4 className="font-bold uppercase tracking-wider text-sm">Goals & Actions</h4>
                                <p className="text-xs text-slate-400 mt-1">What is the customer doing?</p>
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
                                <h4 className="font-bold uppercase tracking-wider text-sm">Channels</h4>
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
                                <h4 className="font-bold uppercase tracking-wider text-sm">Key Metrics</h4>
                                <p className="text-xs text-slate-400 mt-1">KPIs hit?</p>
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
                                <h4 className="font-bold uppercase tracking-wider text-sm">Content & Assets</h4>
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
                                <h4 className="font-bold uppercase tracking-wider text-sm">Opportunities</h4>
                                <p className="text-xs mt-1">How can we improve?</p>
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

        </div>
    );
};

export default JourneyMap;
