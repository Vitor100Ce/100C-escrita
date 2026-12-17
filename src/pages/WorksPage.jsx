import { ArrowRight, BookOpen, Clock, Play } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import WorkCover from '../components/WorkCover';
import WorkStatusBadge from '../components/WorkStatusBadge';
import { getAllWorks } from '../utils/content';
import { makeChapterKey } from '../utils/readingState';

export default function WorksPage({ readChapters, lastReadByWork }) {
  const works = useMemo(() => getAllWorks(), []);

  return (
    <section className="works-page">
      <div className="container">
        <div className="works-page-header">
          <div>
            <span className="status-pill" style={{ marginBottom: 12 }}>
              <BookOpen size={14} />
              Biblioteca de Obras
            </span>
            <h1 className="hero-title" style={{ marginBottom: 8 }}>
              Todas as Obras
            </h1>
            <p className="hero-synopsis" style={{ marginBottom: 0 }}>
              Cada obra possui sua própria página com sinopse, capítulos organizados e
              progresso de leitura salvo separadamente no seu navegador.
            </p>
          </div>
        </div>

        {works.length > 0 ? (
          <div className="works-grid">
            {works.map((work) => {
              const readCount = work.chapters.filter((ch) =>
                readChapters.includes(makeChapterKey(work.slug, ch.slug)),
              ).length;
              const lastSlug = lastReadByWork[work.slug];
              const continueChapter = work.chapters.find(
                (ch) => ch.slug === lastSlug,
              );
              const firstChapter = work.chapters[0] || null;

              return (
                <article key={work.slug} className="work-card">
                  <Link to={`/obras/${work.slug}`} className="work-card-cover-link">
                    <WorkCover work={work} size="sm" />
                  </Link>

                  <div className="work-card-body">
                    <div className="hero-meta-row" style={{ marginBottom: 8 }}>
                      <WorkStatusBadge status={work.status} />
                      {work.schedule && (
                        <span className="schedule-text">{work.schedule}</span>
                      )}
                    </div>

                    <Link to={`/obras/${work.slug}`}>
                      <h2 className="work-card-title">{work.title}</h2>
                    </Link>

                    {work.subtitle && (
                      <p className="work-card-subtitle">{work.subtitle}</p>
                    )}

                    <p className="work-card-synopsis">{work.synopsis}</p>

                    <div className="genre-list" style={{ marginBottom: 16 }}>
                      {work.genre.map((tag) => (
                        <span key={tag} className="genre-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="work-card-footer">
                      <div className="chapter-meta-items">
                        <span className="meta-item">
                          <BookOpen size={14} />
                          {work.chapterCount}{' '}
                          {work.chapterCount === 1 ? 'capítulo' : 'capítulos'}
                        </span>
                        <span className="meta-item">
                          <Clock size={14} />
                          ~{work.totalMinutes} min
                        </span>
                        {work.chapterCount > 0 && (
                          <span className="meta-item">
                            {readCount}/{work.chapterCount} lidos
                          </span>
                        )}
                      </div>

                      <div className="hero-cta-row">
                        {continueChapter ? (
                          <Link
                            to={`/obras/${work.slug}/${continueChapter.slug}`}
                            className="btn btn-primary"
                          >
                            <Play size={15} />
                            Continuar Cap. {String(continueChapter.number).padStart(2, '0')}
                          </Link>
                        ) : (
                          firstChapter && (
                            <Link
                              to={`/obras/${work.slug}/${firstChapter.slug}`}
                              className="btn btn-primary"
                            >
                              Começar a ler
                            </Link>
                          )
                        )}

                        <Link to={`/obras/${work.slug}`} className="btn btn-secondary">
                          Ver capítulos
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            Nenhuma obra publicada ainda.
          </div>
        )}
      </div>
    </section>
  );
}
