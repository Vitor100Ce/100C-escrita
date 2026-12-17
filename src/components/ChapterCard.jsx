import { ArrowRight, Calendar, Check, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ChapterCard({ chapter, isRead }) {
  const paddedNumber = String(chapter.number).padStart(2, '0');

  return (
    <Link
      to={`/obras/${chapter.workSlug}/${chapter.slug}`}
      className="chapter-card"
    >
      <div className="chapter-card-top">
        <div className="chapter-card-labels">
          <span className="chapter-number-badge">Capítulo {paddedNumber}</span>
          <span className="chapter-part-label">{chapter.part}</span>
        </div>

        {isRead && (
          <span className="read-badge">
            <Check size={13} />
            Lido
          </span>
        )}
      </div>

      <h3 className="chapter-card-title">{chapter.title}</h3>
      {chapter.summary && <p className="chapter-card-summary">{chapter.summary}</p>}

      <div className="chapter-card-footer">
        <div className="chapter-meta-items">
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
        </div>

        <span className="read-cta">
          Ler capítulo
          <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}
