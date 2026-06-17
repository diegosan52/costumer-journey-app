// Desarrollo de D Mente Digital

import { useState } from 'react';
import JourneyMap from './components/JourneyMap';
import PipelineView from './components/PipelineView';
import { JourneyProvider } from './context/JourneyContext';
import { LayoutGrid, AlignLeft } from 'lucide-react';

function App() {
  const [view, setView] = useState<'map' | 'pipeline'>('pipeline');

  return (
    <JourneyProvider>
      <div className={`min-h-screen ${view === 'map' ? 'bg-slate-100' : 'bg-[#0f172a]'}`}>

        {/* View Toggle Controls - Fixed Top */}
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-1.5 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-full shadow-2xl">
          <button
            onClick={() => setView('map')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${view === 'map'
              ? 'bg-brand-500 text-white shadow-lg'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
          >
            <LayoutGrid size={16} />
            Vista Mapa
          </button>

          <button
            onClick={() => setView('pipeline')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${view === 'pipeline'
              ? 'bg-brand-500 text-white shadow-lg'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
          >
            <AlignLeft size={16} />
            Vista Pipeline
          </button>
        </div>

        {/* Dynamic View Rendering */}
        <div className="pt-16">
          {view === 'map' ? <JourneyMap /> : <PipelineView />}
        </div>

      </div>
    </JourneyProvider>
  );
}

export default App;
