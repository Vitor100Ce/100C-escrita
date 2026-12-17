import { ArrowRight, BookOpen, Library, Newspaper } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import WorkCover from '../components/WorkCover';
import WorkStatusBadge from '../components/WorkStatusBadge';
import { siteConfig } from '../config/site';
import { getAllPosts, getAllWorks } from '../utils/content';

export default function HomePage() {
  const posts = useMemo(() => getAllPosts(), []);
  const works = useMemo(() => getAllWorks(), []);

  const featuredWorks = useMemo(() => {
    const flagged = works.filter((work) => work.featured);
    return (flagged.length > 0 ? flagged : works).slice(0, 3);
  }, [works]);

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-inner">
          <div className="hero-meta-row">
            <span className="status-pill">
              <Newspaper size={14} />
              {siteConfig.homeHeroKicker}
            </span>
          </div>

          <h1 className="home-hero-title">{siteConfig.homeHeroTitle}</h1>
          <p className="home-hero-desc">{siteConfig.homeHeroDescription}</p>

          <div className="hero-cta-row">
            <Link to="/obras" className="btn btn-primary">
              <Library size={16} />
              Explorar Obras ({works.length})
            </Link>
            <a href="#noticias" className="btn btn-secondary">
              Ler últimas notícias
            </a>
          </div>
        </div>
      </section>

      <section className="works-highlight-section">
        <div className="container">
          <div className="section-toolbar">
            <div>
              <h2 className="section-heading">Obras em Destaque</h2>
              <p className="section-subheading">
                Escolha um título para ler os capítulos publicados.
              </p>
            </div>

            <Link to="/obras" className="read-cta">
              Ver catálogo completo
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="featured-works-grid">
            {featuredWorks.map((work) => (
              <Link
                key={work.slug}
                to={`/obras/${work.slug}`}
                className="mini-work-card"
              >
                <WorkCover work={work} size="sm" />
                <div className="mini-work-info">
                  <WorkStatusBadge status={work.status} variant="text" />
                  <h3 className="mini-work-title">{work.title}</h3>
                  <p className="mini-work-subtitle">{work.subtitle}</p>
                  <span className="mini-work-meta">
                    <BookOpen size={14} />
                    {work.chapterCount}{' '}
                    {work.chapterCount === 1 ? 'capítulo' : 'capítulos'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="noticias" className="chapters-section">
        <div className="container">
          <div className="section-toolbar">
            <div>
              <h2 className="section-heading">Notícias &amp; Atualizações</h2>
              <p className="section-subheading">
                Novidades sobre lançamentos, cronogramas e bastidores de escrita.
              </p>
            </div>
          </div>

          {posts.length > 0 ? (
            <div className="chapters-list">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              Nenhuma publicação encontrada ainda.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
