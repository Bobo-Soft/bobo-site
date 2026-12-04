// Convertor Markdown minimal (fără dependențe), suficient pentru manual, noutăți și textele legale.
// Suportă: titluri (#..####, cu id pentru ancore; `## Titlu {#id}` pentru id explicit), paragrafe,
// liste (ordonate/neordonate, un nivel de imbricare), citate, tabele, linie orizontală, blocuri de cod,
// **bold**, *italic*, `cod`, [link](url), <kbd>/HTML brut pe linie proprie.

export function slugify(s) {
  return s
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function inline(s) {
  // codul inline se protejează întâi
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(`<code>${escapeHtml(c)}</code>`); return `\u0000${codes.length - 1}\u0000`; });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
    const ext = /^https?:/.test(u) && !u.includes('{{');
    return `<a href="${u}"${ext ? ' rel="noopener"' : ''}>${t}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[+i]);
  return s;
}

export function markdown(src, { headingOffset = 0, toc = null } = {}) {
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  const usedIds = new Set();
  let i = 0;

  const uniqueId = (base) => {
    let id = base || 'sectiune', n = 2;
    while (usedIds.has(id)) id = `${base}-${n++}`;
    usedIds.add(id);
    return id;
  };

  const isBlockStart = (l) =>
    /^#{1,6}\s/.test(l) || /^\s*([-*]|\d+\.)\s+/.test(l) || /^>/.test(l) || /^```/.test(l) ||
    /^\|/.test(l) || /^(-{3,}|\*{3,})\s*$/.test(l) || /^</.test(l);

  while (i < lines.length) {
    const line = lines[i];

    if (/^\s*$/.test(line)) { i++; continue; }

    // bloc de cod
    if (/^```/.test(line)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${escapeHtml(buf.join('\n'))}</code></pre>`);
      continue;
    }

    // titlu
    const h = line.match(/^(#{1,6})\s+(.*?)\s*(?:\{#([a-z0-9-]+)\})?\s*$/);
    if (h) {
      const level = Math.min(6, h[1].length + headingOffset);
      const text = h[2];
      const id = uniqueId(h[3] || slugify(text));
      if (toc && level === 2 + headingOffset) toc.push({ id, text: inline(text) });
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    // linie orizontală
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) { out.push('<hr>'); i++; continue; }

    // HTML brut
    if (/^</.test(line)) {
      const buf = [];
      while (i < lines.length && !/^\s*$/.test(lines[i])) buf.push(lines[i++]);
      out.push(buf.join('\n'));
      continue;
    }

    // citat
    if (/^>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${markdown(buf.join('\n'))}</blockquote>`);
      continue;
    }

    // tabel
    if (/^\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push('<div class="table-wrap"><table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') +
        '</tr></thead><tbody>' + body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table></div>');
      continue;
    }

    // liste
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      out.push(parseList());
      continue;
    }

    // paragraf
    const buf = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !(buf.length && isBlockStart(lines[i]))) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' ').trim())}</p>`);
  }

  function parseList() {
    const indentOf = (l) => l.match(/^\s*/)[0].length;
    const baseIndent = indentOf(lines[i]);
    const ordered = /^\s*\d+\./.test(lines[i]);
    const items = [];
    while (i < lines.length) {
      const l = lines[i];
      if (/^\s*$/.test(l)) {
        // listă continuă după rând gol doar dacă urmează alt element la același nivel
        if (i + 1 < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i + 1]) && indentOf(lines[i + 1]) >= baseIndent) { i++; continue; }
        break;
      }
      const m = l.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
      if (m && m[1].length === baseIndent) {
        items.push({ text: m[3], sub: '' });
        i++;
      } else if (m && m[1].length > baseIndent) {
        items[items.length - 1].sub += parseList();
      } else if (!m && indentOf(l) > baseIndent && items.length) {
        items[items.length - 1].text += ' ' + l.trim();
        i++;
      } else break;
    }
    const tag = ordered ? 'ol' : 'ul';
    return `<${tag}>` + items.map((it) => `<li>${inline(it.text)}${it.sub}</li>`).join('') + `</${tag}>`;
  }

  return out.join('\n');
}
