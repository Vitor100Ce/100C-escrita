export default function WorkCover({ work, size = 'lg' }) {
  const style = work.coverColor
    ? {
        background: `linear-gradient(145deg, #1f1b18 0%, ${work.coverColor} 100%)`,
      }
    : undefined;

  return (
    <div
      className={`book-cover ${size === 'sm' ? 'book-cover-sm' : ''}`}
      style={style}
      aria-hidden="true"
    >
      <div className="cover-top">Edição Digital</div>
      <div className="cover-middle">
        <div className="cover-monogram">{work.monogram}</div>
        <h3 className="cover-title">{work.title}</h3>
      </div>
      <div className="cover-bottom">{work.author || 'Autor'}</div>
    </div>
  );
}
