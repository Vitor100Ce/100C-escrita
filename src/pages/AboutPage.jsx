import { ArrowLeft, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';

export default function AboutPage() {
  return (
    <div className="container-narrow about-page">
      <div style={{ marginBottom: 20 }}>
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          Voltar para o início
        </Link>
      </div>

      <section className="about-card">
        <div className="hero-meta-row">
          <span className="status-pill">
            <BookOpen size={14} />
            Sobre o Blog &amp; Autor
          </span>
        </div>

        <h1 className="about-title">{siteConfig.blogTitle}</h1>
        <p className="about-lead">{siteConfig.authorBio}</p>

        <h2 className="about-subheading">Autor</h2>
        <p className="about-text">
          <strong>{siteConfig.author}</strong> — {siteConfig.authorRole}.
        </p>
      </section>

    </div>
  );
}
