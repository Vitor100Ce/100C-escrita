import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  FileText,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  getAdjacentChapters,
  getChapter,
  getChaptersByWork,
  getWorkBySlug,
} from '../utils/content';
import {
  makeChapterKey,
  MAX_FONT_SIZE,
  MIN_FONT_SIZE,
} from '../utils/readingState';

export default function ChapterPage({
  fontSize,
  onChangeFontSize,
  readChapters,
  onToggleRead,
  onMarkAsRead,
  onVisitChapter,
}) {
  const { workSlug, chapterSlug } = useParams();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);

  const work = getWorkBySlug(workSlug);
  const chapters = getChaptersByWork(workSlug);
  const chapter = getChapter(workSlug, chapterSlug);
  const { prev, next } = getAdjacentChapters(workSlug, chapterSlug);

  const isRead = chapter
    ? readChapters.includes(makeChapterKey(workSlug, chapter.slug))
    : false;

  useEffect(() => {
    if (work && chapter) {
      onVisitChapter(work.slug, chapter.slug);
    }
  }, [work, chapter, onVisitChapter]);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
      setScrollProgress(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [workSlug, chapterSlug]);

  if (!work || !chapter) {
    return (
      <div className="container-narrow reader-page">
        <div className="empty-state">
          <h2>Capítulo não encontrado</h2>
          <p>O capítulo que você procura não existe ou foi movido.</p>
          <Link to={work ? `/obras/${work.slug}` : '/obras'} className="btn btn-primary">
            {work ? `Voltar para ${work.title}` : 'Voltar às obras'}
          </Link>
        </div>
      </div>
    );
  }

  const paddedNumber = String(chapter.number).padStart(2, '0');

  return (
    <>
      <div className="reading-progress-track" aria-hidden="true">
        <div
          className="reading-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <article className="container-narrow reader-page">
        <div className="reader-topbar">
          <Link to={`/obras/${work.slug}`} className="back-link">
            <ArrowLeft size={16} />
            {work.title}
          </Link>

          <div className="reader-controls">
            <select
              className="chapter-select"
              value={chapter.slug}
              onChange={(event) =>
                navigate(`/obras/${work.slug}/${event.target.value}`)
              }
              aria-label="Selecionar capítulo"
            >
              {chapters.map((item) => (
                <option key={item.slug} value={item.slug}>
                  Cap. {String(item.number).padStart(2, '0')} — {item.title}
                </option>
              ))}
            </select>

            <div className="font-controls" aria-label="Tamanho da fonte">
              <button
                type="button"
                className="font-btn"
                onClick={() => onChangeFontSize(fontSize - 1)}
                disabled={fontSize <= MIN_FONT_SIZE}
                title="Diminuir fonte"
              >
                A-
              </button>
              <span className="font-size-indicator">{fontSize}px</span>
              <button
                type="button"
                className="font-btn"
                onClick={() => onChangeFontSize(fontSize + 1)}
                disabled={fontSize >= MAX_FONT_SIZE}
                title="Aumentar fonte"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              className={`mark-read-btn ${isRead ? 'is-read' : ''}`}
              onClick={() => onToggleRead(work.slug, chapter.slug)}
            >
              <Check size={15} />
              {isRead ? 'Lido' : 'Marcar como lido'}
            </button>
          </div>
        </div>

        <header className="article-header">
          <div className="article-kicker">
            <span>{work.title}</span>
            <span>•</span>
            <span>Capítulo {paddedNumber}</span>
            <span>•</span>
            <span>{chapter.part}</span>
          </div>

          <h1 className="article-title">{chapter.title}</h1>
          {chapter.summary && <p className="article-summary">{chapter.summary}</p>}

          <div className="article-meta">
            {chapter.formattedDate && (
              <span className="meta-item">
                <Calendar size={14} />
                {chapter.formattedDate}
              </span>
            )}
            <span className="meta-item">
              <Clock size={14} />
              {chapter.readingMinutes} min de leitura
            </span>
            <span className="meta-item">
              <FileText size={14} />
              {chapter.words} palavras
            </span>
          </div>
        </header>

        <div
          className="chapter-prose"
          style={{ '--reader-font-size': `${fontSize}px` }}
        >
          <ReactMarkdown>{chapter.content}</ReactMarkdown>
        </div>

        <div className="chapter-end-divider">
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Fim do Capítulo {paddedNumber}
          </span>

          <button
            type="button"
            className={`mark-read-btn ${isRead ? 'is-read' : ''}`}
            onClick={() => onToggleRead(work.slug, chapter.slug)}
          >
            <Check size={15} />
            {isRead ? 'Capítulo concluído' : 'Marcar como concluído'}
          </button>
        </div>

        <nav className="chapter-nav-grid" aria-label="Navegação entre capítulos">
          {prev ? (
            <Link
              to={`/obras/${work.slug}/${prev.slug}`}
              className="chapter-nav-card"
            >
              <span className="chapter-nav-dir">
                <ArrowLeft size={14} />
                Capítulo anterior
              </span>
              <span className="chapter-nav-title">
                {String(prev.number).padStart(2, '0')}. {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              to={`/obras/${work.slug}/${next.slug}`}
              className="chapter-nav-card next"
              onClick={() => onMarkAsRead(work.slug, chapter.slug)}
            >
              <span className="chapter-nav-dir">
                Próximo capítulo
                <ArrowRight size={14} />
              </span>
              <span className="chapter-nav-title">
                {String(next.number).padStart(2, '0')}. {next.title}
              </span>
            </Link>
          ) : (
            <Link
              to={`/obras/${work.slug}`}
              className="chapter-nav-card next"
            >
              <span className="chapter-nav-dir">
                Último capítulo publicado
                <ArrowRight size={14} />
              </span>
              <span className="chapter-nav-title">
                Voltar ao índice de {work.title}
              </span>
            </Link>
          )}
        </nav>
      </article>
    </>
  );
}
