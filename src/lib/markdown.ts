// Chuyển nội dung bài viết (Markdown đơn giản) sang HTML cho bài lưu trong database.
// Hỗ trợ: tiêu đề ##/###, đoạn văn, **đậm**, *nghiêng*, [liên kết](url), ![ảnh](url), danh sách -, 1., trích dẫn >.
// Mọi ký tự HTML trong bài đều được thoát, nên người sửa không chèn được mã lạ vào trang.

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const safeUrl = (u: string) => (/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(u.trim()) ? u.trim() : '#');

function inline(s: string) {
  let out = esc(s);
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, url) => `<img src="${esc(safeUrl(url))}" alt="${alt}" loading="lazy" decoding="async" />`);
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => {
    const href = safeUrl(url);
    const ext = /^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${esc(href)}"${ext}>${text}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return out;
}

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function markdownToHtml(md: string): string {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const html: string[] = [];
  let para: string[] = [];
  let list: { tag: 'ul' | 'ol'; items: string[] } | null = null;
  let quote: string[] = [];
  const flush = () => {
    if (para.length) html.push(`<p>${inline(para.join(' '))}</p>`), (para = []);
    if (list) html.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.tag}>`), (list = null);
    if (quote.length) html.push(`<blockquote><p>${inline(quote.join(' '))}</p></blockquote>`), (quote = []);
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    let m: RegExpMatchArray | null;
    if (!line.trim()) { flush(); continue; }
    if ((m = line.match(/^(#{2,4})\s+(.*)$/))) {
      flush();
      const n = m[1].length;
      html.push(`<h${n} id="${slugify(m[2])}">${inline(m[2])}</h${n}>`);
    } else if ((m = line.match(/^\s*[-*]\s+(.*)$/))) {
      if (para.length || quote.length || list?.tag === 'ol') flush();
      (list ??= { tag: 'ul', items: [] }).items.push(m[1]);
    } else if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      if (para.length || quote.length || list?.tag === 'ul') flush();
      (list ??= { tag: 'ol', items: [] }).items.push(m[1]);
    } else if ((m = line.match(/^>\s?(.*)$/))) {
      if (para.length || list) flush();
      quote.push(m[1]);
    } else {
      if (list || quote.length) flush();
      para.push(line.trim());
    }
  }
  flush();
  return html.join('\n');
}

/** Lấy các tiêu đề ## để làm mục lục (giống headings của bài Markdown) */
export function markdownHeadings(md: string) {
  return [...md.matchAll(/^(#{2,3})\s+(.*)$/gm)].map((m) => ({ depth: m[1].length, text: m[2].replace(/\*\*/g, ''), slug: slugify(m[2]) }));
}
