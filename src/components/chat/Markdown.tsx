import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

/**
 * Just enough markdown for the assistant's answers: paragraphs, "- " bullets, **bold** and [links](…).
 * Site paths go through the router; everything else opens in a new tab. No raw HTML is ever rendered.
 */

const linkClass = 'font-medium text-deep-lavender underline decoration-deep-lavender/30 underline-offset-[3px] hover:decoration-deep-lavender';

const inline = (text: string, onNavigate?: () => void): ReactNode[] => {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s)]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      if (href.startsWith('/') && !href.startsWith('//') && !/\.(pdf|png|jpe?g|webp)$/i.test(href)) {
        out.push(
          <Link key={k++} to={href} onClick={onNavigate} className={linkClass}>
            {m[1]}
          </Link>,
        );
      } else if (/^(https?:|mailto:|\/)/.test(href)) {
        out.push(
          <a key={k++} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {m[1]}
          </a>,
        );
      } else {
        out.push(m[1]);
      }
    } else if (m[3]) {
      out.push(
        <strong key={k++} className="font-medium text-ink-text">
          {m[3]}
        </strong>,
      );
    } else if (m[4]) {
      out.push(
        <a key={k++} href={m[4]} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {m[4].replace(/^https?:\/\/(www\.)?/, '')}
        </a>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

interface Props {
  text: string;
  onNavigate?: () => void;
}

const Markdown = ({ text, onNavigate }: Props) => {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let para: string[] = [];

  const flushPara = () => {
    if (para.length) {
      blocks.push(<p key={blocks.length}>{inline(para.join(' '), onNavigate)}</p>);
      para = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      blocks.push(
        <ul key={blocks.length} className="space-y-1.5">
          {list.map((item, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-ink-muted" aria-hidden />
              <span>{inline(item, onNavigate)}</span>
            </li>
          ))}
        </ul>,
      );
      list = [];
    }
  };

  for (const rawLine of text.split('\n')) {
    const line = rawLine.trim();
    const bullet = line.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
    if (bullet) {
      flushPara();
      list.push(bullet[1]);
    } else if (!line) {
      flushPara();
      flushList();
    } else {
      flushList();
      // Headings aren't wanted in a chat bubble; keep the words.
      para.push(line.replace(/^#{1,6}\s+/, ''));
    }
  }
  flushPara();
  flushList();

  return <div className="space-y-2.5">{blocks.map((b, i) => <Fragment key={i}>{b}</Fragment>)}</div>;
};

export default Markdown;
