import fs from 'node:fs';
import path from 'node:path';

const BOOKS_PATH = path.resolve(process.cwd(), 'books.json');
const README_PATH = path.resolve(process.cwd(), 'README.md');
const GITHUB_OUTPUT = process.env.GITHUB_OUTPUT;

const CATEGORY_MAP = {
  'Systems & Data': { pt: 'Sistemas & Dados', en: 'Systems & Data' },
  'Sistemas & Dados': { pt: 'Sistemas & Dados', en: 'Systems & Data' },
  Java: { pt: 'Java', en: 'Java' },
  Architecture: { pt: 'Arquitetura', en: 'Architecture' },
  Arquitetura: { pt: 'Arquitetura', en: 'Architecture' },
  Modeling: { pt: 'Modelagem', en: 'Modeling' },
  Modelagem: { pt: 'Modelagem', en: 'Modeling' },
  'Games & Loops': { pt: 'Jogos & Loops', en: 'Games & Loops' },
  'Jogos & Loops': { pt: 'Jogos & Loops', en: 'Games & Loops' },
  'Career & Product': { pt: 'Carreira & Produto', en: 'Career & Product' },
  'Carreira & Produto': { pt: 'Carreira & Produto', en: 'Career & Product' },
  'Personal Development': { pt: 'Desenvolvimento Pessoal', en: 'Personal Development' },
  Fiction: { pt: 'Ficção', en: 'Fiction' },
  'Ficção': { pt: 'Ficção', en: 'Fiction' },
  Other: { pt: 'Outro', en: 'Other' },
  Outro: { pt: 'Outro', en: 'Other' },
};

const STATUS_MAP = {
  Reading: { pt: 'Lendo', en: 'Reading' },
  Lendo: { pt: 'Lendo', en: 'Reading' },
  Read: { pt: 'Lido', en: 'Read' },
  Lido: { pt: 'Lido', en: 'Read' },
  'Want to read': { pt: 'Quero ler', en: 'Want to read' },
  'Quero ler': { pt: 'Quero ler', en: 'Want to read' },
  Reference: { pt: 'Referência', en: 'Reference' },
  'Referência': { pt: 'Referência', en: 'Reference' },
  Shelf: { pt: 'Estante', en: 'Shelf' },
  Estante: { pt: 'Estante', en: 'Shelf' },
};

const ACCENT_PALETTE = [
  '#991b1b',
  '#1e3a8a',
  '#065f46',
  '#3730a3',
  '#92400e',
  '#6b21a8',
  '#155e75',
  '#3f6212',
];

function setOutput(key, value) {
  if (!GITHUB_OUTPUT) return;
  const safe = String(value ?? '').replace(/\r?\n/g, ' ');
  fs.appendFileSync(GITHUB_OUTPUT, `${key}=${safe}\n`, 'utf8');
}

/**
 * Parses GitHub Issue Form markdown sections (`### Heading\n\nvalue`).
 */
export function parseIssueForm(body) {
  const fields = {};
  const sections = String(body || '').split(/^###\s+/m).slice(1);
  for (const section of sections) {
    const newlineIdx = section.indexOf('\n');
    if (newlineIdx === -1) continue;
    const label = section.slice(0, newlineIdx).trim().toLowerCase();
    const rawValue = section.slice(newlineIdx + 1).trim();
    fields[label] = rawValue === '_No response_' ? '' : rawValue;
  }
  return fields;
}

function slugify(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function normalizeKey(title, author) {
  return `${slugify(title)}::${slugify(author)}`;
}

function safeHttpsUrl(value) {
  if (!value) return null;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function pickAccent(rawAccent, title) {
  const trimmed = String(rawAccent || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash * 31 + title.charCodeAt(i)) >>> 0;
  }
  return ACCENT_PALETTE[hash % ACCENT_PALETTE.length];
}

function escapeCell(value) {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

async function fetchOpenLibraryCover(title, author) {
  try {
    const query = new URLSearchParams({ title, author, limit: '1' });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(`https://openlibrary.org/search.json?${query.toString()}`, {
      signal: controller.signal,
      headers: { 'User-Agent': 'CarlosDanielSucre-BooksBot/1.0' },
    });
    clearTimeout(timer);
    if (!response.ok) return null;
    const data = await response.json();
    const coverId = data?.docs?.[0]?.cover_i;
    return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg` : null;
  } catch {
    return null;
  }
}

function updateReadme(books) {
  if (!fs.existsSync(README_PATH)) return;
  const readme = fs.readFileSync(README_PATH, 'utf8');
  const startMarker = '<!-- BOOKS:START -->';
  const endMarker = '<!-- BOOKS:END -->';
  const startIdx = readme.indexOf(startMarker);
  const endIdx = readme.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) return;

  const rows = books.map((book) => {
    const ratingText = book.rating ? `${'★'.repeat(book.rating)}${'☆'.repeat(5 - book.rating)}` : '—';
    const titleCell = book.link
      ? `[${escapeCell(book.title)}](${book.link})`
      : escapeCell(book.title);
    return `| ${titleCell} | ${escapeCell(book.author)} | ${escapeCell(book.category.en)} | ${escapeCell(book.status.en)} | ${ratingText} |`;
  });

  const table = [
    startMarker,
    '| Title | Author | Category | Status | Rating |',
    '| --- | --- | --- | --- | --- |',
    ...rows,
    endMarker,
  ].join('\n');

  const updated = readme.slice(0, startIdx) + table + readme.slice(endIdx + endMarker.length);
  fs.writeFileSync(README_PATH, updated, 'utf8');
}

async function main() {
  const issueBody = process.env.ISSUE_BODY || '';
  const fields = parseIssueForm(issueBody);

  const title = (fields['title'] || '').trim();
  const author = (fields['author'] || '').trim();
  if (!title || !author) {
    throw new Error('Both Title and Author fields are required in the issue form.');
  }

  const categoryRaw = (fields['category'] || 'Other').trim();
  const statusRaw = (fields['status'] || 'Shelf').trim();
  const ratingRaw = (fields['rating'] || '').trim();
  const singleNote = (fields['note'] || '').trim();
  const noteEn = singleNote || (fields['note (en)'] || '').trim() || (fields['note (pt)'] || '').trim() || `${title} — ${author}.`;
  const notePt = singleNote || (fields['note (pt)'] || '').trim() || noteEn;
  const singleReview = (fields['review'] || '').trim();
  const reviewEn = singleReview || (fields['review (en)'] || '').trim() || (fields['review (pt)'] || '').trim();
  const reviewPt = singleReview || (fields['review (pt)'] || '').trim() || reviewEn;
  const review = reviewEn ? { pt: reviewPt, en: reviewEn } : null;
  const link = safeHttpsUrl(fields['link']);

  const parsedRating = /^[1-5]$/.test(ratingRaw) ? Number(ratingRaw) : null;
  const accent = pickAccent(fields['accent color'], title);

  const existing = JSON.parse(fs.readFileSync(BOOKS_PATH, 'utf8'));
  const targetKey = normalizeKey(title, author);
  const duplicate = existing.find((book) => normalizeKey(book.title, book.author) === targetKey);

  if (duplicate) {
    setOutput('changed', 'false');
    setOutput('status', 'duplicate');
    setOutput('book_title', duplicate.title);
    setOutput('book_id', duplicate.id);
    setOutput('cover_url', duplicate.coverUrl || '');
    console.log(`Book already exists: ${duplicate.title} (${duplicate.id})`);
    return;
  }

  let coverUrl = safeHttpsUrl(fields['cover url']);
  if (!coverUrl && process.env.SKIP_COVER_LOOKUP !== 'true') {
    coverUrl = await fetchOpenLibraryCover(title, author);
  }

  const baseId = slugify(title) || `book-${Date.now()}`;
  const usedIds = new Set(existing.map((b) => b.id));
  let id = baseId;
  let suffix = 2;
  while (usedIds.has(id)) {
    id = `${baseId}-${suffix++}`;
  }

  const newBook = {
    id,
    title,
    author,
    category: CATEGORY_MAP[categoryRaw] || { pt: categoryRaw, en: categoryRaw },
    status: STATUS_MAP[statusRaw] || { pt: statusRaw, en: statusRaw },
    accent,
    coverUrl,
    rating: parsedRating,
    addedAt: new Date().toISOString().slice(0, 10),
    ...(link ? { link } : {}),
    note: { pt: notePt, en: noteEn },
    review,
  };

  const updatedBooks = [newBook, ...existing];
  fs.writeFileSync(BOOKS_PATH, `${JSON.stringify(updatedBooks, null, 2)}\n`, 'utf8');
  updateReadme(updatedBooks);

  setOutput('changed', 'true');
  setOutput('status', 'added');
  setOutput('book_title', newBook.title);
  setOutput('book_id', newBook.id);
  setOutput('cover_url', newBook.coverUrl || '');
  console.log(`Added book: ${newBook.title} (${newBook.id})`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
