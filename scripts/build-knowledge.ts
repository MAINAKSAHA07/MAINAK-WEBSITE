/**
 * Builds backend/src/knowledge.md from the site's own data, so the chat assistant knows exactly what
 * the site says: every case study, project, role, skill and blog post.
 *
 * Run: npm run knowledge   (also runs before `npm run build`)
 * Commit the output: the chat server on Render reads it from the repo.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { archive, caseStudies, clientWork } from '../src/data/projects.ts';
import { education, experience, leadership, links, skillGroups } from '../src/data/profile.ts';
import { blogs } from '../src/data/blogs.ts';
import { faqs } from '../src/data/faq.ts';

const slugify = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

const lines: string[] = [];
const out = (s = '') => lines.push(s);

out('# Knowledge base (generated from the site; do not edit by hand)');
out();
out('## Contact');
out(`- Email: ${links.email}`);
out(`- LinkedIn: ${links.linkedin}`);
out(`- GitHub: ${links.github}`);
out(`- GitScore 90/100 across 68 repos: ${links.gitscore}`);
out('- Résumé PDF: [/assets/MAINAKSAHA.pdf](/assets/MAINAKSAHA.pdf)');
out('- Contact form: [/#contact](/#contact)');
out();

out('## Experience (newest first)');
for (const r of experience) {
  out(`### ${r.role}, ${r.company} (${r.period})${r.current ? ' (current role)' : ''}`);
  out(r.summary);
  for (const p of r.points) out(`- ${p}`);
  out();
}

out('## Case studies (each has its own page)');
for (const c of caseStudies) {
  out(`### ${c.title}, page [/work/${c.slug}](/work/${c.slug})`);
  out(`- Kind: ${c.kind}`);
  out(`- Role: ${c.role}`);
  out(`- Stack: ${c.stack.join(', ')}`);
  out(`- Summary: ${c.tagline}`);
  out(`- Overview: ${c.overview}`);
  out(`- Problem: ${c.problem}`);
  out('- What he built:');
  for (const b of c.built) out(`  - ${b}`);
  out('- Architecture:');
  for (const a of c.architecture) out(`  - ${a}`);
  if (c.links.length) out(`- Links: ${c.links.map((l) => `[${l.label}](${l.href})`).join(', ')}`);
  out();
}

out('## Client work at Cetana (listed at /#work; client names are withheld, never guess them)');
for (const p of clientWork) out(`- ${p.title}: ${p.description} Stack: ${p.tags.join(', ')}.`);
out();

out('## Other projects (listed under "More work" at /#work)');
for (const p of archive) {
  const l = p.links.length ? ` Links: ${p.links.map((x) => `[${x.label}](${x.href})`).join(', ')}` : '';
  out(`- ${p.title}: ${p.description} Stack: ${p.tags.join(', ')}.${l}`);
}
out();

out('## Skills');
for (const g of skillGroups) out(`- ${g.label}: ${g.items.join(', ')}`);
out();

out('## Education');
for (const e of education) out(`- ${e.degree}, ${e.school}, ${e.detail} (${e.period})`);
out();

out('## Leadership');
for (const l of leadership) out(`- ${l.title}, ${l.org}: ${l.text}`);
out();

out('## Blog posts (on /blog)');
const posts = [...blogs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
for (const b of posts) out(`- [${b.title}](/blog/${slugify(b.title)}) (${b.category}, ${b.date}): ${b.excerpt}`);
out();

out('## Quick answers (also shown on the home page at /#faq)');
for (const f of faqs) out(`- Q: ${f.q}\n  A: ${f.a}`);
out();

const target = fileURLToPath(new URL('../backend/src/knowledge.md', import.meta.url));
writeFileSync(target, lines.join('\n'));
console.log(`knowledge: ${lines.length} lines → backend/src/knowledge.md`);
