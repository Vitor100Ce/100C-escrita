import { siteConfig } from '../config/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {siteConfig.year} {siteConfig.blogTitle} — {siteConfig.author}
        </span>
        <span>{siteConfig.footerNote}</span>
      </div>
    </footer>
  );
}
