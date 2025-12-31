import { useState, useEffect } from 'react';
import Intro from './components/Intro';
import MainInterface from './components/MainInterface';

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [showMain, setShowMain] = useState(false);

  useEffect(() => {
    if (introComplete) {
      // Small delay or directly show
      setShowMain(true);
    }
  }, [introComplete]);

  return (
    <div className="bg-black min-h-screen text-white">
      {!introComplete && (
        <Intro onComplete={() => setIntroComplete(true)} />
      )}

      {showMain && (
        <div className="animate-fade-in relative z-0">
          <MainInterface />
        </div>
      )}
    </div>
  );
}

export default App;
