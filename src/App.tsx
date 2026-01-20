// Desarrollo de D Mente Digital

import JourneyMap from './components/JourneyMap';
import { JourneyProvider } from './context/JourneyContext';

function App() {
  return (
    <JourneyProvider>
      <div className="bg-slate-100 min-h-screen">
        <JourneyMap />
      </div>
    </JourneyProvider>
  );
}

export default App;
