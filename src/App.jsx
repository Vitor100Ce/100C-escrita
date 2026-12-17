import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import GoatCounterTracker from './components/GoatCounterTracker';
import Header from './components/Header';
import AboutPage from './pages/AboutPage';
import ChapterPage from './pages/ChapterPage';
import HomePage from './pages/HomePage';
import PostPage from './pages/PostPage';
import WorkDetailPage from './pages/WorkDetailPage';
import WorksPage from './pages/WorksPage';
import {
  getLastReadByWork,
  getReadChapters,
  getStoredFontSize,
  getStoredTheme,
  markChapterAsRead,
  MAX_FONT_SIZE,
  MIN_FONT_SIZE,
  saveFontSize,
  saveLastReadForWork,
  saveTheme,
  toggleChapterRead,
} from './utils/readingState';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  const [theme, setTheme] = useState(() => getStoredTheme());
  const [fontSize, setFontSize] = useState(() => getStoredFontSize());
  const [readChapters, setReadChapters] = useState(() => getReadChapters());
  const [lastReadByWork, setLastReadByWork] = useState(() =>
    getLastReadByWork(),
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  const handleChangeFontSize = useCallback((nextSize) => {
    const clamped = Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, nextSize));
    setFontSize(clamped);
    saveFontSize(clamped);
  }, []);

  const handleToggleRead = useCallback((workSlug, chapterSlug) => {
    setReadChapters(toggleChapterRead(workSlug, chapterSlug));
  }, []);

  const handleMarkAsRead = useCallback((workSlug, chapterSlug) => {
    setReadChapters(markChapterAsRead(workSlug, chapterSlug));
  }, []);

  const handleVisitChapter = useCallback((workSlug, chapterSlug) => {
    setLastReadByWork(saveLastReadForWork(workSlug, chapterSlug));
  }, []);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <GoatCounterTracker />
      <div className="app-shell">
        <Header theme={theme} onChangeTheme={setTheme} />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/post/:slug"
              element={<PostPage fontSize={fontSize} />}
            />
            <Route
              path="/obras"
              element={
                <WorksPage
                  readChapters={readChapters}
                  lastReadByWork={lastReadByWork}
                />
              }
            />
            <Route
              path="/obras/:workSlug"
              element={
                <WorkDetailPage
                  readChapters={readChapters}
                  lastReadByWork={lastReadByWork}
                />
              }
            />
            <Route
              path="/obras/:workSlug/:chapterSlug"
              element={
                <ChapterPage
                  fontSize={fontSize}
                  onChangeFontSize={handleChangeFontSize}
                  readChapters={readChapters}
                  onToggleRead={handleToggleRead}
                  onMarkAsRead={handleMarkAsRead}
                  onVisitChapter={handleVisitChapter}
                />
              }
            />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
