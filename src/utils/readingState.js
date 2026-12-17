const STORAGE_KEYS = {
  theme: 'livro_blog_theme',
  fontSize: 'livro_blog_font_size',
  readChapters: 'livro_blog_read_chapters_v2',
  lastReadByWork: 'livro_blog_last_read_by_work',
};

export const THEMES = ['light', 'sepia', 'dark'];
export const DEFAULT_FONT_SIZE = 19;
export const MIN_FONT_SIZE = 16;
export const MAX_FONT_SIZE = 24;

export function makeChapterKey(workSlug, chapterSlug) {
  return `${workSlug}/${chapterSlug}`;
}

export function getStoredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return THEMES.includes(saved) ? saved : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // Ignore storage errors
  }
}

export function getStoredFontSize() {
  try {
    const raw = Number(localStorage.getItem(STORAGE_KEYS.fontSize));
    if (Number.isFinite(raw) && raw >= MIN_FONT_SIZE && raw <= MAX_FONT_SIZE) {
      return raw;
    }
    return DEFAULT_FONT_SIZE;
  } catch {
    return DEFAULT_FONT_SIZE;
  }
}

export function saveFontSize(size) {
  try {
    localStorage.setItem(STORAGE_KEYS.fontSize, String(size));
  } catch {
    // Ignore storage errors
  }
}

export function getReadChapters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.readChapters);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleChapterRead(workSlug, chapterSlug) {
  const key = makeChapterKey(workSlug, chapterSlug);
  const current = getReadChapters();
  const exists = current.includes(key);
  const updated = exists
    ? current.filter((item) => item !== key)
    : [...current, key];

  try {
    localStorage.setItem(STORAGE_KEYS.readChapters, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }

  return updated;
}

export function markChapterAsRead(workSlug, chapterSlug) {
  const key = makeChapterKey(workSlug, chapterSlug);
  const current = getReadChapters();
  if (current.includes(key)) return current;

  const updated = [...current, key];
  try {
    localStorage.setItem(STORAGE_KEYS.readChapters, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }

  return updated;
}

export function getLastReadByWork() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.lastReadByWork);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLastReadForWork(workSlug, chapterSlug) {
  const current = getLastReadByWork();
  const updated = { ...current, [workSlug]: chapterSlug };

  try {
    localStorage.setItem(STORAGE_KEYS.lastReadByWork, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }

  return updated;
}
