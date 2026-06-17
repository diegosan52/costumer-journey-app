import React, { useState, useEffect } from 'react';
import type { PhaseData } from '../data/journeyData';
import { X, Save } from 'lucide-react';

interface EditPhaseModalProps {
    phase: PhaseData | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (updatedPhase: PhaseData) => void;
}

const EditPhaseModal: React.FC<EditPhaseModalProps> = ({ phase, isOpen, onClose, onSave }) => {
    const [formData, setFormData] = useState<PhaseData | null>(null);

    useEffect(() => {
        setFormData(phase);
    }, [phase]);

    if (!isOpen || !formData) return null;

    const handleChange = (field: keyof PhaseData, value: string) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleArrayChange = (field: keyof PhaseData, index: number, value: string) => {
        const array = formData[field] as string[];
        const newArray = [...array];
        newArray[index] = value;
        setFormData({ ...formData, [field]: newArray });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData) {
            onSave(formData);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-200">

                <header className={`sticky top-0 z-10 p-6 border-b border-slate-100 flex items-center justify-between ${formData.color}`}>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Editando: {formData.name}</h2>
                        <p className="text-sm text-slate-600">Actualiza la información de esta etapa.</p>
                    </div>
                    <button onClick={onClose} className="p-2 bg-white/50 rounded-full hover:bg-white text-slate-500 hover:text-red-500 transition-colors">
                        <X size={20} />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">

                    {/* Basic Info */}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
                            <input
                                type="text"
                                value={formData.description}
                                onChange={(e) => handleChange('description', e.target.value)}
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* New Fields Section */}
                    <div className="bg-gradient-to-br from-brand-50 to-purple-50 p-5 rounded-xl border-2 border-brand-200">
                        <h3 className="font-bold text-brand-900 mb-4 flex items-center gap-2 text-lg">
                            ✨ Campos Clave del Cliente
                        </h3>

                        <div className="space-y-4">
                            {/* El Síntoma */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-2">
                                    <span className="text-rose-500">❤️</span> El Síntoma
                                </label>
                                <textarea
                                    value={formData.symptom}
                                    onChange={(e) => handleChange('symptom', e.target.value)}
                                    placeholder="¿Qué siente o piensa el cliente en este momento?"
                                    className="w-full px-4 py-3 rounded-lg border border-brand-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white"
                                    rows={2}
                                />
                            </div>

                            {/* El Canal */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-2">
                                    <span className="text-blue-500">📍</span> El Canal
                                </label>
                                <textarea
                                    value={formData.channel}
                                    onChange={(e) => handleChange('channel', e.target.value)}
                                    placeholder="¿Dónde nos va a encontrar por primera vez?"
                                    className="w-full px-4 py-3 rounded-lg border border-brand-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white"
                                    rows={2}
                                />
                            </div>

                            {/* La Promesa */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-2">
                                    <span className="text-amber-500">⭐</span> La Promesa
                                </label>
                                <textarea
                                    value={formData.promise}
                                    onChange={(e) => handleChange('promise', e.target.value)}
                                    placeholder="¿Qué información útil le daremos para que nos recuerde?"
                                    className="w-full px-4 py-3 rounded-lg border border-brand-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white"
                                    rows={2}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Goals */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                            Objetivos del Cliente
                        </h3>
                        <div className="space-y-2">
                            {formData.customerGoals.map((goal, idx) => (
                                <div key={idx} className="flex gap-2">
                                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs text-slate-500 shrink-0 mt-2">{idx + 1}</div>
                                    <textarea
                                        value={goal}
                                        onChange={(e) => handleArrayChange('customerGoals', idx, e.target.value)}
                                        className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-brand-500 outline-none text-sm"
                                        rows={1}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Metrics */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <h3 className="font-semibold text-slate-800 mb-3">Métricas Clave</h3>
                        <div className="space-y-2">
                            {formData.keyMetrics.map((metric, idx) => (
                                <input
                                    key={idx}
                                    type="text"
                                    value={metric}
                                    onChange={(e) => handleArrayChange('keyMetrics', idx, e.target.value)}
                                    className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-brand-500 outline-none text-sm"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Opportunities */}
                    <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
                        <h3 className="font-semibold text-amber-900 mb-3">Oportunidades</h3>
                        <div className="space-y-2">
                            {formData.opportunities.map((opp, idx) => (
                                <textarea
                                    key={idx}
                                    value={opp}
                                    onChange={(e) => handleArrayChange('opportunities', idx, e.target.value)}
                                    className="w-full px-3 py-2 rounded-md border border-amber-200 focus:border-amber-500 outline-none text-sm bg-white"
                                    rows={2}
                                />
                            ))}
                        </div>
                    </div>

                </form>

                <footer className="p-6 border-t border-slate-100 flex justify-end gap-3 sticky bottom-0 bg-white">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={handleSubmit}
                        className="px-5 py-2.5 rounded-xl font-medium text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-500/30 flex items-center gap-2 transition-all"
                    >
                        <Save size={18} />
                        Guardar Cambios
                    </button>
                </footer>

            </div>
        </div>
    );
};

export default EditPhaseModal;
