import { useEffect, useState } from 'react';
import { useExperienceStore } from '../store/experienceStore';
import CocLoadingScreen from '../components/UI/CocLoadingScreen';
import CocPortfolio from '../components/UI/CocPortfolio';
import ProjectPanel from '../components/UI/ProjectPanel';
import Fallback2D from '../components/UI/Fallback2D';

function isOverviewPath(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.pathname === '/overview';
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [showOverview, setShowOverview] = useState(isOverviewPath);
  const use2DFallback = useExperienceStore((s) => s.use2DFallback);

  useEffect(() => {
    const onPopState = () => setShowOverview(isOverviewPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openOverview = () => {
    if (window.location.pathname !== '/overview') {
      window.history.pushState({}, '', '/overview');
    }
    setShowOverview(true);
    setLoaded(true);
  };

  const backToVillage = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setShowOverview(false);
  };

  if (use2DFallback || showOverview) {
    return <Fallback2D onBackToVillage={backToVillage} />;
  }

  return (
    <>
      {!loaded && (
        <CocLoadingScreen
          onComplete={() => setLoaded(true)}
          onSkipGame={openOverview}
        />
      )}
      <CocPortfolio onSkipGame={openOverview} />
      <ProjectPanel />
    </>
  );
}
