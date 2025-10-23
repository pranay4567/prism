import { useState } from 'react';
import LandingPage from './components/LandingPage';
import UserInfoCollection from './components/UserInfoCollection'; // <-- NEW
import Questionnaire from './components/Questionnaire';
import ResultsDashboard from './components/ResultsDashboard';

function App() {
  const [appState, setAppState] = useState('landing'); // 'landing', 'info', 'assessment', 'loading', 'results'
  const [userInfo, setUserInfo] = useState(null);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleStart = () => {
    setAppState('info');
  };

  const handleInfoSubmit = (info) => {
    setUserInfo(info);
    setAppState('assessment');
  };

  const handleAssessmentComplete = async (responses) => {
    setAppState('loading');
    setError(null);
    try {
      const response = await fetch('/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ responses }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed. Please try again.');
      }
      const data = await response.json();
      setResults(data);
      setAppState('results');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false); // isLoading is managed by appState now
    }
  };

  const handleRestart = () => {
    setAppState('landing');
    setUserInfo(null);
    setResults(null);
    setError(null);
  }

  const renderContent = () => {
    if (error) {
      return (
        <div className="loading-box">
          <p>Error: {error}</p>
          <button onClick={handleRestart} className="button-primary">
            Try Again
          </button>
        </div>
      );
    }
    
    switch (appState) {
      case 'landing':
        return <LandingPage onStart={handleStart} />;
      case 'info':
        return <UserInfoCollection onInfoSubmit={handleInfoSubmit} />;
      case 'assessment':
        return <Questionnaire onComplete={handleAssessmentComplete} />;
      case 'loading':
        return (
          <div className="loading-box">
            <div className="spinner"></div>
            <p>Analyzing your profile...</p>
          </div>
        );
      case 'results':
        return <ResultsDashboard data={results} userInfo={userInfo} onRestart={handleRestart} />;
      default:
        return <LandingPage onStart={handleStart} />;
    }
  };

  return (
    <div className="app-wrapper">
      {renderContent()}
    </div>
  );
}

export default App;