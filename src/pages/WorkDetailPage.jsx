import { ArrowLeft, ArrowUpDown, BookOpen, Play, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ChapterCard from '../components/ChapterCard';
import WorkCover from '../components/WorkCover';
import WorkStatusBadge from '../components/WorkStatusBadge';
import { getWorkBySlug } from '../utils/content';
import { makeChapterKey } from '../utils/readingState';

export default function WorkDetailPage({ readChapters, lastReadByWork }) {
  const { workSlug } = useParams();
  const work = useMemo(() => getWorkBySlug(workSlug), [workSlug]);
  const [search, setSearch] = useState('');
  const [selectedPart, setSelectedPart] = useState('Todos');
  const [sortOrder, setSortOrder] = useState('asc');

  const chapters = useMemo(() => work?.chapters || [], [work]);

  const parts = useMemo(() => {
    const unique = Array.from(new Set(chapters.map((chapter) => chapter.part)));
    return ['Todos', ...unique];
  }, [chapters]);

  const filteredChapters = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = chapters.filter((chapter) => {
      const matchesPart = selectedPart === 'Todos' || chapter.part === selectedPart;
      if (!matchesPart) return false;
      if (!query) return true;

      return (
        chapter.title.toLowerCase().includes(query) ||
        chapter.summary.toLowerCase().includes(query) ||
        String(chapter.number).includes(query)
      );
    });

    return sortOrder === 'asc' ? list : [...list].reverse();
  }, [chapters, search, selectedPart, sortOrder]);

  if (!work) {
    return (
      <div className="container-narrow reader-page">
        <div className="empty-state">
          <h2>Obra não encontrada</h2>
          <p>O título que você procura não existe ou foi movido.</p>
          <Link to="/obras" className="btn btn-primary">
            Voltar às obras
          </Link>
        </div>
      </div>
    );
  }

  const firstChapter = chapters[0] || null;
  const lastSlug = lastReadByWork[work.slug];
  const continueChapter = chapters.find((ch) => ch.slug === lastSlug) || null;
  const readCount = chapters.filter((ch) =>
    readChapters.includes(makeChapterKey(work.slug, ch.slug)),
  ).length;

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <Link to="/obras" className="back-link">
              <ArrowLeft size={16} />
              Todas as obras
            </Link>
          </div>

          <div className="hero-grid">
            <WorkCover work={work} />

            <div>
              <div className="hero-meta-row">
                <WorkStatusBadge status={work.status} />
                {work.schedule && (
                  <span className="schedule-text">{work.schedule}</span>
                )}
              </div>

              <h1 className="hero-title">{work.title}</h1>
              {work.subtitle && <p className="hero-subtitle">{work.subtitle}</p>}
              <p className="hero-synopsis">{work.synopsis}</p>

              <div className="genre-list">
                {work.genre.map((tag) => (
                  <span key={tag} className="genre-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="hero-cta-row">
                {continueChapter ? (
                  <Link
                    to={`/obras/${work.slug}/${continueChapter.slug}`}
                    className="btn btn-primary"
                  >
                    <Play size={16} />
                    Continuar Cap. {String(continueChapter.number).padStart(2, '0')}
                  </Link>
                ) : (
                  firstChapter && (
                    <Link
                      to={`/obras/${work.slug}/${firstChapter.slug}`}
                      className="btn btn-primary"
                    >
                      <BookOpen size={16} />
                      Começar a ler
                    </Link>
                  )
                )}

                {continueChapter &&
                  firstChapter &&
                  continueChapter.slug !== firstChapter.slug && (
                    <Link
                      to={`/obras/${work.slug}/${firstChapter.slug}`}
                      className="btn btn-secondary"
                    >
                      Ir para o Capítulo 01
                    </Link>
                  )}
              </div>

              <div className="hero-stats">
                <span className="hero-stat">
                  <strong>{work.chapterCount}</strong> capítulos publicados
                </span>
                <span className="hero-stat">
                  <strong>~{work.totalMinutes} min</strong> de leitura total
                </span>
                <span className="hero-stat">
                  <strong>
                    {readCount}/{work.chapterCount}
                  </strong>{' '}
                  lidos por você
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="chapters-section">
        <div className="container">
          <div className="section-toolbar">
            <h2 className="section-heading">Índice de Capítulos</h2>

            <div className="toolbar-controls">
              <div className="search-box">
                <Search size={15} className="search-icon" />
                <input
                  type="search"
                  className="search-input"
                  placeholder="Buscar capítulo..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Buscar capítulo"
                />
              </div>

              <button
                type="button"
                className="sort-btn"
                onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
              >
                <ArrowUpDown size={14} />
                {sortOrder === 'asc' ? 'Ordem do livro' : 'Mais recentes'}
              </button>
            </div>
          </div>

          {parts.length > 2 && (
            <div className="filter-pills" role="group" aria-label="Filtrar por parte da obra">
              {parts.map((part) => (
                <button
                  key={part}
                  type="button"
                  className={`filter-pill ${selectedPart === part ? 'active' : ''}`}
                  onClick={() => setSelectedPart(part)}
                >
                  {part}
                </button>
              ))}
            </div>
          )}

          {filteredChapters.length > 0 ? (
            <div className="chapters-list">
              {filteredChapters.map((chapter) => (
                <ChapterCard
                  key={chapter.slug}
                  chapter={chapter}
                  isRead={readChapters.includes(
                    makeChapterKey(work.slug, chapter.slug),
                  )}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              {chapters.length === 0
                ? 'Esta obra ainda não possui capítulos publicados.'
                : `Nenhum capítulo encontrado para "${search}".`}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
