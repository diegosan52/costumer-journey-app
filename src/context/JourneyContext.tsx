import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { journeyPhases as initialPhases, type PhaseData } from '../data/journeyData';

interface JourneyContextType {
    phases: PhaseData[];
    updatePhase: (updatedPhase: PhaseData) => void;
    resetPhases: () => void;
}

const JourneyContext = createContext<JourneyContextType | undefined>(undefined);

export const JourneyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [phases, setPhases] = useState<PhaseData[]>(initialPhases);

    const updatePhase = (updatedPhase: PhaseData) => {
        setPhases((prev) =>
            prev.map((p) => (p.id === updatedPhase.id ? updatedPhase : p))
        );
    };

    const resetPhases = () => {
        setPhases(initialPhases);
    };

    return (
        <JourneyContext.Provider value={{ phases, updatePhase, resetPhases }}>
            {children}
        </JourneyContext.Provider>
    );
};

export const useJourney = () => {
    const context = useContext(JourneyContext);
    if (!context) {
        throw new Error('useJourney must be used within a JourneyProvider');
    }
    return context;
};
