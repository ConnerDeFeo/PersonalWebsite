import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Projects from './Projects';
import Experience from './Experience';
import HomePage from './HomePage';
import Navigation from './Navigation';
import SocialRow from './components/SocialRow';

/** Start each new page at the top. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col overflow-x-clip">
        <Navigation />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
          </Routes>
        </main>

        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
            <p className="text-sm text-mist">© {new Date().getFullYear()} Conner DeFeo</p>
            <SocialRow />
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}

export default App;
