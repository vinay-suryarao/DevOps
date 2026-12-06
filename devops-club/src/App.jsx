import React, { useState, useCallback, useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';
import Intro from './components/Intro';

const INTRO_SEEN_KEY = 'apsit_intro_seen';
const INTRO_FORCE_KEY = 'apsit_force_intro';

function isNetwork200Bypass(entry) {
  if (!entry || entry.transferSize === 0) return false;
  if (typeof entry.responseStatus === 'number' && entry.responseStatus === 304) {
    return false;
  }
  if (entry.encodedBodySize > 0) {
    return entry.transferSize > entry.encodedBodySize;
  }
  return entry.transferSize > 1500;
}

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;

  try {
    if (sessionStorage.getItem(INTRO_FORCE_KEY) === '1') {
      sessionStorage.removeItem(INTRO_FORCE_KEY);
      return true;
    }

    const navEntry = performance.getEntriesByType?.('navigation')?.[0];
    const navType = navEntry?.type;

    // Fresh visit from URL / new tab
    if (!navType || navType === 'navigate') {
      return true;
    }

    // Back/forward browser navigation
    if (navType === 'back_forward') {
      return false;
    }

    // Reload: skip on normal reload (cached or 304), play on hard reload (200 cache bypass)
    if (navType === 'reload') {
      if (!sessionStorage.getItem(INTRO_SEEN_KEY)) {
        return true;
      }

      const resources = performance.getEntriesByType?.('resource') || [];
      const jsResources = resources.filter(
        (r) =>
          r.initiatorType === 'script' &&
          (r.name.includes('/assets/') || r.name.includes('/.vite/deps/'))
      );

      if (jsResources.length > 0 && jsResources.every(isNetwork200Bypass)) {
        return true;
      }

      return false;
    }
  } catch {
    return true;
  }

  return false;
}

function App() {
  const [showIntro, setShowIntro] = useState(shouldPlayIntro);

  useEffect(() => {
    if (showIntro) {
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      } catch {
        // ignore storage restrictions
      }
    }
  }, [showIntro]);

  // Flag hard-reload keyboard shortcuts (Ctrl/Cmd+Shift+R or Shift+F5) so Intro replays
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isHardReloadKey =
        ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'r') ||
        (e.shiftKey && e.key === 'F5');
      if (isHardReloadKey) {
        try {
          sessionStorage.setItem(INTRO_FORCE_KEY, '1');
        } catch {
          // ignore storage restrictions
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-bg text-ink font-body w-full selection:bg-accent selection:text-on-accent">
      {showIntro ? (
        <Intro onComplete={handleIntroComplete} />
      ) : (
        <>
          <Navbar />
          <main className="flex-1 w-full">
            <AppRoutes />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
