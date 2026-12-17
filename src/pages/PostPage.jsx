import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import {
  getAdjacentPosts,
  getPostBySlug,
  getWorkBySlug,
} from '../utils/content';

export default function PostPage({ fontSize }) {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const { prev, next } = getAdjacentPosts(slug);
  const relatedWork = post?.relatedWork ? getWorkBySlug(post.relatedWork) : null;

  if (!post) {
    return (
      <div className="container-narrow reader-page">
        <div className="empty-state">
          <h2>Publicação não encontrada</h2>
          <p>A notícia ou artigo que você procura não existe ou foi removido.</p>
          <Link to="/" className="btn btn-primary">
            Voltar ao início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="container-narrow reader-page">
      <div className="reader-topbar">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          Voltar às notícias
        </Link>

        {relatedWork && (
          <Link to={`/obras/${relatedWork.slug}`} className="btn btn-secondary">
            <BookOpen size={15} />
            Ir para {relatedWork.title}
          </Link>
        )}
      </div>

      <header className="article-header">
        <div className="article-kicker">
          <span>{post.category}</span>
        </div>

        <h1 className="article-title">{post.title}</h1>
        {post.summary && <p className="article-summary">{post.summary}</p>}

        <div className="article-meta">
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

        {post.tags.length > 0 && (
          <div className="genre-list" style={{ justifyContent: 'center', marginTop: 18 }}>
            {post.tags.map((tag) => (
              <span key={tag} className="genre-tag">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div
        className="chapter-prose"
        style={{ '--reader-font-size': `${fontSize}px` }}
      >
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <div className="chapter-end-divider">
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Publicado em {post.formattedDate || 'Blog'}
        </span>

        <Link to="/obras" className="btn btn-secondary">
          Explorar todas as obras
        </Link>
      </div>

      <nav className="chapter-nav-grid" aria-label="Navegação entre notícias">
        {prev ? (
          <Link to={`/post/${prev.slug}`} className="chapter-nav-card">
            <span className="chapter-nav-dir">
              <ArrowLeft size={14} />
              Publicação mais recente
            </span>
            <span className="chapter-nav-title">{prev.title}</span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link to={`/post/${next.slug}`} className="chapter-nav-card next">
            <span className="chapter-nav-dir">
              Publicação anterior
              <ArrowRight size={14} />
            </span>
            <span className="chapter-nav-title">{next.title}</span>
          </Link>
        ) : (
          <Link to="/" className="chapter-nav-card next">
            <span className="chapter-nav-dir">
              Fim das notícias
              <ArrowRight size={14} />
            </span>
            <span className="chapter-nav-title">Voltar para a página inicial</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
