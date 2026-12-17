const workMetaModules = import.meta.glob('../content/works/*/obra.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const workChapterModules = import.meta.glob('../content/works/*/chapters/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const postModules = import.meta.glob('../content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

function stripQuotes(str) {
  if (
    (str.startsWith('"') && str.endsWith('"')) ||
    (str.startsWith("'") && str.endsWith("'"))
  ) {
    return str.slice(1, -1);
  }
  return str;
}

function parseListValue(value) {
  const cleaned = value.startsWith('[') && value.endsWith(']')
    ? value.slice(1, -1)
    : value;
  return cleaned
    .split(',')
    .map((item) => stripQuotes(item.trim()))
    .filter(Boolean);
}

/**
 * Faz o parse de frontmatter YAML simples no início de um arquivo Markdown.
 */
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw.trim() };
  }

  const [, yamlBlock, body] = match;
  const data = {};

  for (const line of yamlBlock.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const colonIndex = trimmed.indexOf(':');
    if (colonIndex === -1) continue;

    const key = trimmed.slice(0, colonIndex).trim();
    const rawValue = trimmed.slice(colonIndex + 1).trim();

    if (key === 'genre' || key === 'tags') {
      data[key] = parseListValue(rawValue);
      continue;
    }

    const unquoted = stripQuotes(rawValue);
    if (/^\d+$/.test(unquoted) && !unquoted.includes('-')) {
      data[key] = Number(unquoted);
    } else if (unquoted === 'true') {
      data[key] = true;
    } else if (unquoted === 'false') {
      data[key] = false;
    } else {
      data[key] = unquoted;
    }
  }

  return { data, content: body.trim() };
}

function estimateReadingMinutes(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return {
    words,
    minutes: Math.max(1, Math.ceil(words / 220)),
  };
}

export function formatPublishDate(dateString) {
  if (!dateString) return '';
  const parsed = new Date(`${dateString}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

// Agrupar capítulos por obra
const chaptersByWork = {};

for (const [filePath, raw] of Object.entries(workChapterModules)) {
  const match = filePath.match(/\/works\/([^/]+)\/chapters\/([^/]+)\.md$/);
  if (!match) continue;

  const [, workSlug, chapterSlug] = match;
  const { data, content } = parseFrontmatter(raw);
  const { words, minutes } = estimateReadingMinutes(content);

  if (!chaptersByWork[workSlug]) {
    chaptersByWork[workSlug] = [];
  }

  chaptersByWork[workSlug].push({
    workSlug,
    slug: chapterSlug,
    number: Number(data.number) || 0,
    title: data.title || chapterSlug,
    part: data.part || 'Capítulos',
    date: data.date || '',
    formattedDate: formatPublishDate(data.date),
    summary: data.summary || '',
    content,
    words,
    readingMinutes: minutes,
  });
}

for (const slug of Object.keys(chaptersByWork)) {
  chaptersByWork[slug].sort((a, b) => a.number - b.number);
}

// Carregar obras
const works = Object.entries(workMetaModules)
  .map(([filePath, raw]) => {
    const match = filePath.match(/\/works\/([^/]+)\/obra\.md$/);
    if (!match) return null;

    const [, slug] = match;
    const { data, content } = parseFrontmatter(raw);
    const workChapters = chaptersByWork[slug] || [];
    const totalMinutes = workChapters.reduce(
      (sum, ch) => sum + ch.readingMinutes,
      0,
    );
    const latestChapter = workChapters[workChapters.length - 1] || null;

    return {
      slug,
      title: data.title || slug,
      subtitle: data.subtitle || '',
      author: data.author || '',
      status: data.status || 'Em publicação',
      schedule: data.schedule || '',
      genre: Array.isArray(data.genre) ? data.genre : [],
      year: String(data.year || ''),
      monogram: data.monogram || slug.slice(0, 2).toUpperCase(),
      coverColor: data.coverColor || '#754531',
      featured: Boolean(data.featured),
      order: Number(data.order) || 999,
      synopsis: content,
      chapters: workChapters,
      chapterCount: workChapters.length,
      totalMinutes,
      latestChapter,
    };
  })
  .filter(Boolean)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'pt-BR'));

// Carregar notícias/posts da Home
const posts = Object.entries(postModules)
  .map(([filePath, raw]) => {
    const fileName = filePath.split('/').pop() || '';
    const slug = fileName.replace(/\.md$/, '');
    const { data, content } = parseFrontmatter(raw);
    const { words, minutes } = estimateReadingMinutes(content);

    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      formattedDate: formatPublishDate(data.date),
      category: data.category || 'Novidades',
      tags: Array.isArray(data.tags) ? data.tags : [],
      summary: data.summary || '',
      featured: Boolean(data.featured),
      relatedWork: data.relatedWork || '',
      content,
      words,
      readingMinutes: minutes,
    };
  })
  .sort((a, b) => String(b.date).localeCompare(String(a.date)));

export function getAllWorks() {
  return works;
}

export function getWorkBySlug(workSlug) {
  return works.find((work) => work.slug === workSlug) || null;
}

export function getChaptersByWork(workSlug) {
  return chaptersByWork[workSlug] || [];
}

export function getChapter(workSlug, chapterSlug) {
  const list = getChaptersByWork(workSlug);
  return list.find((ch) => ch.slug === chapterSlug) || null;
}

export function getAdjacentChapters(workSlug, chapterSlug) {
  const list = getChaptersByWork(workSlug);
  const index = list.findIndex((ch) => ch.slug === chapterSlug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
  };
}

export function getAllPosts() {
  return posts;
}

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug) || null;
}

export function getAdjacentPosts(slug) {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? posts[index - 1] : null,
    next: index < posts.length - 1 ? posts[index + 1] : null,
  };
}
