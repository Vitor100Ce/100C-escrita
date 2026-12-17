import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <Link to={`/post/${post.slug}`} className="post-card">
      <div className="chapter-card-top">
        <div className="chapter-card-labels">
          <span className="chapter-number-badge">{post.category}</span>
          {post.featured && <span className="chapter-part-label">Destaque</span>}
        </div>
      </div>

      <h3 className="chapter-card-title">{post.title}</h3>
      {post.summary && <p className="chapter-card-summary">{post.summary}</p>}

      <div className="chapter-card-footer">
        <div className="chapter-meta-items">
          {post.formattedDate && (
            <span className="meta-item">
              <Calendar size={14} />
              {post.formattedDate}
            </span>
          )}
          <span className="meta-item">
            <Clock size={14} />
            {post.readingMinutes} min de leitura
          </span>
        </div>

        <span className="read-cta">
          Ler publicação
          <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}
