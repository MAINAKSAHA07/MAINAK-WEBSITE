/**
 * Runs after `vite build`. The site is a client-rendered SPA, so crawlers that don't run JavaScript
 * (most AI crawlers) would otherwise see an empty <div id="root">. For every public route this writes
 * an HTML file with its own title, description, canonical URL, social tags, JSON-LD and a readable copy
 * of the page's text. It also writes robots.txt, sitemap.xml, llms.txt and llms-full.txt.
 *
 * Firebase serves dist/work/smono.html at /work/smono (cleanUrls), so no server is needed.
 * Run: npm run build   (postbuild)
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { archive, caseStudies, clientWork } from '../src/data/projects.ts';
import { education, experience, leadership, links, skillGroups } from '../src/data/profile.ts';
import { blogs } from '../src/data/blogs.ts';
import { faqs } from '../src/data/faq.ts';

const SITE = 'https://mainaksaha.in';
const NAME = 'Mainak Saha';
const TITLE = 'Mainak Saha · Backend & Applied AI Engineer';
const OG_IMAGE = `${SITE}/og.jpg`;
const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const TODAY = new Date().toISOString().slice(0, 10);

const slugify = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clip = (s: string, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);
const isoDate = (d: string) => {
  const t = new Date(d);
  return Number.isNaN(t.getTime()) ? TODAY : t.toISOString().slice(0, 10);
};
const absolute = (href: string) => (href.startsWith('/') ? `${SITE}${href}` : href);

// ---------- Structured data ----------

const PERSON_ID = `${SITE}/#person`;
const current = experience.find((r) => r.current) ?? experience[0];

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: NAME,
  alternateName: 'Mainak Malay Saha',
  url: `${SITE}/`,
  image: `${SITE}/mainak.webp`,
  email: `mailto:${links.email}`,
  jobTitle: 'Backend & Applied AI Engineer',
  description:
    'Backend and applied-AI engineer who builds multi-tenant APIs, AI agent systems and the cloud infrastructure under them.',
  worksFor: { '@type': 'Organization', name: current.company.replace(/,.*$/, '') },
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
  hasCredential: education.map((e) => ({
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'degree',
    name: e.degree,
    recognizedBy: { '@type': 'CollegeOrUniversity', name: e.school },
  })),
  knowsAbout: [
    'Backend engineering',
    'Applied AI',
    'AI agents',
    'Multi-tenant SaaS',
    'Cloud infrastructure',
    ...skillGroups.flatMap((g) => g.items),
    'Amazon Bedrock',
    'Terraform',
    'Kubernetes (EKS)',
  ],
  sameAs: [links.linkedin, links.github, links.gitscore],
  address: { '@type': 'PostalAddress', addressCountry: 'US' },
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: NAME,
  description: TITLE,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

const breadcrumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE}${path}`,
  })),
});

const graph = (...nodes: object[]) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')}</script>`;

// ---------- Page shell ----------

interface Page {
  path: string; // '/', '/work/smono'
  title: string;
  description: string;
  type?: 'website' | 'article' | 'profile';
  image?: string;
  jsonld: string;
  body: string;
  published?: string;
}

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
if (!template.includes('<!-- seo:start')) throw new Error('index.html is missing the seo:start/seo:end markers');

function render(p: Page): string {
  const url = `${SITE}${p.path === '/' ? '/' : p.path}`;
  const image = p.image ?? OG_IMAGE;
  const head = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta property="og:site_name" content="${NAME}" />`,
    `<meta property="og:type" content="${p.type ?? 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    image === OG_IMAGE ? `<meta property="og:image:width" content="1200" />\n  <meta property="og:image:height" content="630" />` : '',
    `<meta property="og:image:alt" content="${esc(p.title)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    p.published ? `<meta property="article:published_time" content="${p.published}" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<link rel="alternate" type="text/plain" title="LLM summary" href="${SITE}/llms.txt" />`,
    p.jsonld,
  ]
    .filter(Boolean)
    .join('\n  ');

  return template
    .replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->/, head)
    .replace('<div id="root"></div>', `<div id="root"><div class="prerender">${p.body}</div></div>`);
}

function write(path: string, html: string) {
  // '/' -> index.html, '/work/smono' -> work/smono.html (served at /work/smono via cleanUrls)
  const file = path === '/' ? join(DIST, 'index.html') : join(DIST, `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const nav = `<nav><a href="/">Home</a> · <a href="/#work">Work</a> · <a href="/#experience">Experience</a> · <a href="/blog">Writing</a> · <a href="/#faq">Quick answers</a> · <a href="/#contact">Contact</a></nav>`;
const contactLine = `<p>Contact: <a href="mailto:${links.email}">${links.email}</a> · <a href="${links.linkedin}">LinkedIn</a> · <a href="${links.github}">GitHub</a> · <a href="/assets/MAINAKSAHA.pdf">Résumé (PDF)</a></p>`;
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

// ---------- Pages ----------

const pages: Page[] = [];

// Home
pages.push({
  path: '/',
  title: TITLE,
  description:
    'Mainak Saha, backend and applied-AI engineer at Cetana, builds multi-tenant APIs, AI agent systems and cloud infrastructure. M.S. from Arizona State University.',
  type: 'profile',
  jsonld: graph(person, website, {
    '@type': 'ProfilePage',
    '@id': `${SITE}/#profile`,
    url: `${SITE}/`,
    name: TITLE,
    mainEntity: { '@id': PERSON_ID },
    isPartOf: { '@id': `${SITE}/#website` },
    dateModified: TODAY,
  }, {
    '@type': 'FAQPage',
    '@id': `${SITE}/#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }),
  body: [
    nav,
    `<header><h1>${NAME}</h1><p><strong>Backend &amp; Applied AI Engineer at Cetana.</strong> Mainak builds multi-tenant APIs, AI agent systems and the infrastructure under them, and owns them all the way to production.</p>${contactLine}</header>`,
    `<section id="work"><h2>Selected work</h2>${caseStudies
      .map((c) => `<article><h3><a href="/work/${c.slug}">${esc(c.title)}</a></h3><p>${esc(c.tagline)}</p><p>Stack: ${esc(c.stack.join(', '))}</p></article>`)
      .join('')}</section>`,
    `<section><h2>Client work at Cetana</h2>${clientWork.map((p) => `<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>`).join('')}</section>`,
    `<section id="experience"><h2>Experience</h2>${experience
      .map((r) => `<h3>${esc(r.role)}, ${esc(r.company)} (${esc(r.period)})</h3><p>${esc(r.summary)}</p>${list(r.points)}`)
      .join('')}<h3>Leadership</h3>${list(leadership.map((l) => `${l.title}, ${l.org}: ${l.text}`))}</section>`,
    `<section id="about"><h2>Education and skills</h2>${list(education.map((e) => `${e.degree}, ${e.school} (${e.period}), ${e.detail}`))}${list(
      skillGroups.map((g) => `${g.label}: ${g.items.join(', ')}`),
    )}</section>`,
    `<section><h2>More work</h2>${list(archive.map((p) => `${p.title}: ${p.description}`))}</section>`,
    `<section id="writing"><h2>Writing</h2><ul>${blogs
      .map((b) => `<li><a href="/blog/${slugify(b.title)}">${esc(b.title)}</a>: ${esc(b.excerpt)}</li>`)
      .join('')}</ul></section>`,
    `<section id="faq"><h2>Quick answers</h2>${faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>`,
    `<section id="contact"><h2>Contact</h2><p>Open to backend, applied-AI and forward-deployed roles in San Francisco, New York or remote.</p>${contactLine}</section>`,
  ].join('\n'),
});

// Case studies
for (const c of caseStudies) {
  const path = `/work/${c.slug}`;
  pages.push({
    path,
    title: `${c.title} · ${NAME}`,
    description: clip(`${c.tagline} ${c.overview}`),
    type: 'article',
    jsonld: graph(
      {
        '@type': 'CreativeWork',
        '@id': `${SITE}${path}#work`,
        name: c.title,
        headline: c.title,
        description: c.overview,
        url: `${SITE}${path}`,
        image: OG_IMAGE,
        author: { '@id': PERSON_ID },
        creator: { '@id': PERSON_ID },
        keywords: c.stack.join(', '),
        genre: c.kind,
        isPartOf: { '@id': `${SITE}/#website` },
      },
      person,
      breadcrumbs([
        ['Home', '/'],
        ['Work', '/#work'],
        [c.name, path],
      ]),
    ),
    body: [
      nav,
      `<article><h1>${esc(c.title)}</h1><p><strong>${esc(c.tagline)}</strong></p><p>${esc(c.kind)} · Role: ${esc(c.role)}</p>`,
      `<h2>Overview</h2><p>${esc(c.overview)}</p>`,
      `<h2>The problem</h2><p>${esc(c.problem)}</p>`,
      `<h2>What I built</h2>${list(c.built)}`,
      `<h2>How it fits together</h2>${list(c.architecture)}`,
      `<h2>Stack</h2><p>${esc(c.stack.join(', '))}</p>`,
      c.links.length ? `<p>${c.links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join(' · ')}</p>` : '',
      `<p>By <a href="/">${NAME}</a>, backend &amp; applied AI engineer.</p></article>`,
      contactLine,
    ].join('\n'),
  });
}

// Blog index
pages.push({
  path: '/blog',
  title: `Writing · ${NAME}`,
  description: 'Notes and essays by Mainak Saha on AI, robotics, backend engineering and technology.',
  jsonld: graph(
    {
      '@type': 'Blog',
      '@id': `${SITE}/blog#blog`,
      url: `${SITE}/blog`,
      name: `Writing by ${NAME}`,
      author: { '@id': PERSON_ID },
      blogPost: blogs.map((b) => ({ '@type': 'BlogPosting', headline: b.title, url: `${SITE}/blog/${slugify(b.title)}` })),
    },
    person,
    breadcrumbs([
      ['Home', '/'],
      ['Writing', '/blog'],
    ]),
  ),
  body: `${nav}<h1>Writing</h1><ul>${blogs
    .map((b) => `<li><a href="/blog/${slugify(b.title)}">${esc(b.title)}</a> (${esc(b.category)}, ${esc(b.date)}): ${esc(b.excerpt)}</li>`)
    .join('')}</ul>`,
});

// Blog posts
for (const b of blogs) {
  const path = `/blog/${slugify(b.title)}`;
  const published = isoDate(b.date);
  pages.push({
    path,
    title: `${b.title} · ${NAME}`,
    description: clip(b.excerpt),
    type: 'article',
    image: b.image,
    published,
    jsonld: graph(
      {
        '@type': 'BlogPosting',
        '@id': `${SITE}${path}#post`,
        headline: b.title,
        description: b.excerpt,
        image: b.image,
        datePublished: published,
        dateModified: published,
        articleSection: b.category,
        url: `${SITE}${path}`,
        mainEntityOfPage: `${SITE}${path}`,
        author: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
        inLanguage: 'en',
      },
      person,
      breadcrumbs([
        ['Home', '/'],
        ['Writing', '/blog'],
        [b.title, path],
      ]),
    ),
    // Post bodies are the site's own trusted HTML (src/data/blogs.ts).
    body: `${nav}<article><h1>${esc(b.title)}</h1><p>By <a href="/">${NAME}</a> · ${esc(b.date)} · ${esc(b.readTime)}</p>${b.content}</article>`,
  });
}

for (const p of pages) write(p.path, render(p));

// ---------- Crawl files ----------

writeFileSync(
  join(DIST, 'robots.txt'),
  `# Everyone is welcome, including AI search and assistant crawlers.
User-agent: *
Allow: /
Disallow: /games/

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE}/sitemap.xml
`,
);

const sitemapEntries = pages.map((p) => {
  const lastmod = p.published ?? TODAY;
  const priority = p.path === '/' ? '1.0' : p.path.startsWith('/work/') ? '0.8' : '0.6';
  return `  <url><loc>${SITE}${p.path === '/' ? '/' : p.path}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`;
});
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`,
);

const llms = [
  `# ${NAME}`,
  '',
  `> Backend and applied-AI engineer at ${current.company.replace(/,.*$/, '')} (US). Builds multi-tenant APIs, AI agent systems and the cloud infrastructure under them. M.S. Robotics & Autonomous Systems (AI), Arizona State University. Open to backend, applied-AI and forward-deployed roles in San Francisco, New York or remote.`,
  '',
  `Contact: ${links.email} · LinkedIn ${links.linkedin} · GitHub ${links.github}`,
  '',
  '## Key pages',
  `- [Home](${SITE}/): profile, experience, skills and quick answers`,
  `- [Résumé (PDF)](${SITE}/assets/MAINAKSAHA.pdf)`,
  `- [Full profile for LLMs](${SITE}/llms-full.txt): everything on the site as plain text`,
  '',
  '## Case studies',
  ...caseStudies.map((c) => `- [${c.title}](${SITE}/work/${c.slug}): ${c.tagline}`),
  '',
  '## Quick answers',
  ...faqs.map((f) => `- ${f.q} ${f.a}`),
  '',
  '## Writing',
  ...blogs.map((b) => `- [${b.title}](${SITE}/blog/${slugify(b.title)})`),
  '',
];
writeFileSync(join(DIST, 'llms.txt'), llms.join('\n'));

// The chat assistant's knowledge base is already a complete plain-text profile; publish it with absolute links.
const knowledge = readFileSync(fileURLToPath(new URL('../backend/src/knowledge.md', import.meta.url)), 'utf8')
  .replace(/^# Knowledge base.*$/m, `# ${NAME}: full profile`)
  .replace(/\]\((\/[^)]*)\)/g, (_m, p: string) => `](${absolute(p)})`);
writeFileSync(join(DIST, 'llms-full.txt'), knowledge);

console.log(`prerender: ${pages.length} pages, robots.txt, sitemap.xml, llms.txt, llms-full.txt`);
