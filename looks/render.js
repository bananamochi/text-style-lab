/* Draws a look recipe in the browser. Shared by the app (index.html) and the review board (design/look-review.html),
   so a look looks the same in both. Recipe fields are described in looks/food.js and docs/design/03-look-recipes.md. */
window.TSL = (() => {
  const FIXED = { white: '#ffffff', ink: '#1d1915', cream: '#f6efe3' };
  const LIGHT = ['white', 'cream', 'tint'];
  /* Handwritten and script fonts: outlines fill in their thin joins. */
  const SCRIPT = ['Caveat', 'Great Vibes', 'Yellowtail', 'Petit Formal Script', 'Aguafina Script', 'Kalam', 'Permanent Marker', 'Dr Sugiyama', 'Engagement', 'Parisienne', 'Caveat Brush'];
  /* Heavy display fonts can take an outline. Thinner or elegant letters (serifs, italics, light weights) look
     cheap with one, so on busy footage they get a soft dark halo instead. */
  const HEAVY = ['Anton', 'Bangers', 'Bebas Neue', 'Bungee', 'Chela One', 'Climate Crisis', 'Danfo', 'Lilita One', 'Shrikhand', 'Knewave', 'Abril Fatface', 'Creepster', 'Fruktur', 'Doto'];
  const heavy = sp => HEAVY.includes(sp.font) || (sp.w >= 700 && !sp.i);
  const lum = h => { const n = parseInt(h.slice(1), 16); const c = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) };
  /* A color is a role (white, ink, cream, accent, tint, deep) or a hex color the creator picked. */
  const col = (role, s) => !role ? null : role[0] === '#' ? role : FIXED[role] || s.pal[role] || '#ffffff';
  /* shk scales the shadow or glow (1 = normal), wvk scales the wave height.
     fx can hold several effects separated by spaces, e.g. 'marker hard wave'. Highlighter color is hl (or fxc),
     retro/long/glow shadow color is shc (or fxc), the double outline uses fxc. */
  const fxs = spec => String(spec.fx || '').split(' ').filter(Boolean);
  const has = (spec, k) => fxs(spec).includes(k);
  const swapFx = (spec, from, to) => fxs(spec).map(f => f === from ? to : f).filter(Boolean).join(' ') || null;
  const isLight = c => c && (c[0] === '#' ? lum(c) > .45 : LIGHT.includes(c));

  /* The version of a line for light, dark or busy footage. A look can give its own; otherwise a line with
     no box or outline turns dark on light footage. On busy footage heavy fonts get an outline and a soft shadow,
     thinner and handwritten fonts a soft dark halo, and hollow letters a rounded box. */
  function adapt(r, line, kind) {
    const base = r[line], own = (r[kind] || {})[line];
    /* A panel behind both lines is the background, so the footage doesn't change the text. */
    if (r.panel) return base;
    if (own) return Object.assign({}, base, own);
    /* An outlined look with a white or cream fill: on light footage the fill vanishes into it, so it takes the accent color. */
    if (base.stroke && kind === 'light' && isLight(base.color)) return Object.assign({}, base, { color: 'accent' });
    if (base.box || base.stroke || kind === 'dark') return base;
    const lc = isLight(base.color);
    if (kind === 'light') {
      const o = { shadow: false }; if (lc) o.color = line === 'title' && !base.acc ? 'deep' : 'ink';
      /* An accent word keeps standing out on light footage: dark text, with the accent in the video's deep color. */
      if (base.acc && !base.acc.hl && isLight(base.acc.color || base.color)) o.acc = Object.assign({}, base.acc, { color: 'deep' });
      if (has(base, 'glow') || has(base, 'hard') || has(base, 'long')) { o.fx = swapFx(base, 'glow', 'hard'); o.shc = 'accent'; o.color = 'ink' }
      if (has(base, 'marker')) { o.color = 'ink'; o.hl = 'tint' }
      return Object.assign({}, base, o);
    }
    if (kind === 'busy') {
      if (has(base, 'marker')) return Object.assign({}, base, { fx: swapFx(base, 'marker', ''), box: 'tint', color: 'ink', shadow: false });
      /* Busy footage: an outline plus a soft shadow keeps letters clear without a box. Handwritten fonts can't
         take an outline (it fills in their joins), so they get the soft dark halo too, a little stronger.
         Hollow letters have no fill to wrap, so they still sit on a rounded ink box. */
      if (has(base, 'hollow')) return Object.assign({}, base, { box: 'ink', color: lc ? base.color : 'cream', shadow: false });
      if (SCRIPT.includes(base.font)) return Object.assign({}, base, { fx: [...fxs(base).filter(f => !['glow', 'hard', 'long'].includes(f)), 'glow'].join(' '), shc: 'ink', shk: .85, color: lc ? base.color : 'cream', shadow: false });
      if (heavy(base)) return Object.assign({}, base, { stroke: 'ink', strokeW: .05, color: lc ? base.color : 'white', shadow: true });
      return Object.assign({}, base, { fx: [...fxs(base).filter(f => !['glow', 'hard', 'long'].includes(f)), 'glow'].join(' '), shc: 'ink', shk: .7, color: lc ? base.color : 'white', shadow: false });
    }
    return base;
  }

  /* One line of text as a span, sized for a 1080 x 1920 frame. s = { pal, bg: [colors behind the text] }.
     el._cr is the weakest contrast; call el._set(text) to fill it (the wave needs one span per letter). */
  function lineEl(spec, s) {
    const el = document.createElement('span'), px = spec.px;
    el.style.fontFamily = `"${spec.font}"`; el.style.fontWeight = spec.w; el.style.fontStyle = spec.i ? 'italic' : 'normal'; el.style.fontSize = px + 'px';
    /* Locked: script letters join up, so they are never set in all caps or spaced out. */
    const scr = SCRIPT.includes(spec.font);
    el.style.color = col(spec.color, s); el.style.letterSpacing = (scr ? 0 : spec.track || 0) + 'em';
    el.style.textTransform = spec.caps && !scr ? 'uppercase' : spec.lower ? 'lowercase' : 'none';
    const pd = spec.pad || 1;
    if (spec.box) { el.style.background = col(spec.box, s); el.style.padding = `${Math.round(px * .06 * pd)}px ${Math.round(px * .3 * pd)}px`; el.style.borderRadius = Math.round(px * .3 * pd) + 'px' }
    /* The outline sits outside the letters, as in Resolve: drawn under the fill, at twice the width so the outside half shows. */
    if (spec.stroke) { el.style.webkitTextStroke = `${Math.round(px * (spec.strokeW || .08)) * 2}px ${col(spec.stroke, s)}`; el.style.paintOrder = 'stroke fill' }
    else if (spec.bold) { el.style.webkitTextStroke = `${Math.max(1, Math.round(px * spec.bold))}px ${col(spec.color, s)}` }
    const fc = spec.fxc ? col(spec.fxc, s) : '#000', hc = col(spec.shc || spec.fxc || 'accent', s), mc = col(spec.hl || spec.fxc || 'accent', s), o = n => Math.max(1, Math.round(px * n)), F = fxs(spec), ts = [], k = spec.shk || 1;
    if (spec.shadow) ts.push(`0 ${Math.round(px * .06 * k)}px ${Math.round(px * .22 * k)}px rgba(0,0,0,.6)`);
    if (spec.box && spec.round) { el.style.borderRadius = '999px'; el.style.padding = `${Math.round(px * .12)}px ${Math.round(px * .5)}px` }
    if (F.includes('hollow')) { el.style.color = 'transparent'; el.style.webkitTextStroke = `${o(spec.strokeW || .035)}px ${col(spec.color, s)}` }
    if (F.includes('sticker')) el.style.filter = `drop-shadow(0 ${o(.05)}px ${o(.06)}px rgba(0,0,0,.45))`;
    if (F.includes('double')) { const r = px * .12; ts.push(...Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `${(Math.cos(a) * r).toFixed(1)}px ${(Math.sin(a) * r).toFixed(1)}px 0 ${fc}` })) }
    if (F.includes('hard')) ts.push(`${o(.06 * k)}px ${o(.06 * k)}px 0 ${hc}`);
    if (F.includes('long')) { const n = o(.12 * k); ts.push(...Array.from({ length: n }, (_, i) => `${i + 1}px ${i + 1}px 0 ${hc}`)) }
    if (F.includes('glow')) ts.push(`0 0 ${o(.05 * k)}px ${hc}`, `0 0 ${o(.16 * k)}px ${hc}`, `0 0 ${o(.3 * k)}px ${hc}`);
    if (ts.length) el.style.textShadow = ts.join(',');
    if (F.includes('marker')) { const t = ['ink', 'deep'].includes(spec.color) || (spec.color && spec.color[0] === '#' && lum(spec.color) < .2) ? 14 : 36; el.style.background = `linear-gradient(transparent 0 ${t}%,${mc} ${t}% 94%,transparent 94%)`; el.style.padding = `0 ${o(.14)}px` }
    /* A dark halo (an ink glow) wraps every letter, so it counts as the color behind the text. */
    const halo = F.includes('glow') && spec.shc === 'ink';
    const fg = col(spec.color, s), behind = spec.box ? [col(spec.box, s)] : spec.stroke ? [col(spec.stroke, s)] : F.includes('marker') ? [mc] : halo ? [hc] : s.bg;
    el._cr = Math.min(...behind.map(b => ratio(fg, b))); el._font = spec.font; el._own = !!(spec.box || spec.stroke || F.includes('marker') || halo);
    /* acc: one word or phrase of the title in its own color, font or highlight, e.g.
       { text: 'skincare', font: 'Yellowtail', color: '#ffd84d', scale: 1.15 } or { text: 'smart', color: 'ink', hl: '#ffd84d' }. */
    const A = spec.acc;
    if (A) { const ac = col(A.color || spec.color, s); el._cr = Math.min(el._cr, ...(A.hl ? [col(A.hl, s)] : behind).map(b => ratio(ac, b))) }
    const accEl = txt => {
      const a = document.createElement('span'); a.className = 'acc'; a.textContent = txt; a._font = A.font || spec.font; a.style.whiteSpace = 'inherit';
      if (A.font) a.style.fontFamily = `"${A.font}"`; if (A.w) a.style.fontWeight = A.w; if (A.i != null) a.style.fontStyle = A.i ? 'italic' : 'normal';
      a.style.fontSize = (A.scale || 1) + 'em'; a.style.color = col(A.color || spec.color, s);
      if (SCRIPT.includes(A.font)) {
        a.style.textTransform = 'none'; a.style.letterSpacing = '0';
        /* An outline fills in script joins: a script accent in an outlined title gets the dark halo instead. */
        if (spec.stroke) { a.style.webkitTextStroke = '0'; a.style.textShadow = `0 0 ${o(.05)}px #1d1915,0 0 ${o(.16)}px #1d1915` }
        /* A hard or long offset shadow muddies thin script strokes: a soft one instead. */
        else if (F.includes('hard') || F.includes('long')) a.style.textShadow = `0 ${o(.03)}px ${o(.1)}px rgba(0,0,0,.45)`;
      }
      if (A.hl) { a.style.background = `linear-gradient(transparent 0 12%,${col(A.hl, s)} 12% 96%,transparent 96%)`; a.style.padding = `0 ${o(.1)}px`; a.style.textShadow = 'none'; a.style.webkitTextStroke = '0'; a.style.borderRadius = o(.08) + 'px' }
      return a;
    };
    el._set = t => {
      el.textContent = '';
      /* Titles can run over several lines: a line break in the words starts a new line. */
      if (t.includes('\n')) { el.style.whiteSpace = 'pre'; el.style.lineHeight = spec.lh || 1.04 }
      /* perLine: a box hugs each line of words instead of one block behind them all (the caption-sticker look). */
      if (spec.box && spec.perLine && t.includes('\n')) {
        el.style.display = 'inline-flex'; el.style.flexDirection = 'column'; el.style.alignItems = 'inherit';
        ['background', 'padding', 'borderRadius'].forEach(k => { el.style[k] = '' });
        const pd2 = spec.pad || 1;
        t.split('\n').forEach((line, i) => { const l = document.createElement('span'); l.className = 'ln'; l.textContent = line;
          l.style.cssText = `background:${col(spec.box, s)};padding:${Math.round(px * .08 * pd2)}px ${Math.round(px * .28 * pd2)}px;border-radius:${Math.round(px * .26 * pd2)}px;line-height:1.1;align-self:center`;
          if (i) l.style.marginTop = Math.round(-px * .04) + 'px'; el.appendChild(l) });
        return;
      }
      /* The wave sets each letter on its own; it works on one line of one font, so a title with a line break or an
         accent word is drawn flat (the app greys out Wave then and says why). */
      if (!F.includes('wave') || t.includes('\n') || (A && A.text && t.toLowerCase().includes(A.text.toLowerCase()))) {
        const at = A && A.text ? t.toLowerCase().indexOf(A.text.toLowerCase()) : -1;
        if (at < 0) { el.textContent = t; return }
        el.append(t.slice(0, at), accEl(t.slice(at, at + A.text.length)), t.slice(at + A.text.length)); return;
      }
      if (spec.box) { el.style.paddingTop = Math.round(px * .16) + 'px'; el.style.paddingBottom = Math.round(px * .2) + 'px' }
      [...t].forEach((ch, i) => { const l = document.createElement('span'); l.className = 'ch'; l.textContent = ch === ' ' ? ' ' : ch; l.style.transform = `translateY(${(Math.sin(i * 1.1) * px * .17 * (spec.wvk || 1)).toFixed(1)}px)`; el.appendChild(l) });
    };
    return el;
  }
  /* At most 2 fonts per video. A title with an accent in its own font (the script accent) already uses 2,
     so the subtext switches to the title's font, at the title's weight (always loaded), with capitals at least 50 px. */
  const fontsOf = (T, S) => [...new Set([T.font, T.acc && T.acc.font, S && S.font].filter(Boolean))];
  const twoFonts = (T, S) => {
    if (!S || fontsOf(T, S).length <= 2) return S;
    const cap = (window.CAPS || {})[T.font] || .7;
    return Object.assign({}, S, { font: T.font, w: T.w, i: T.i || 0, px: Math.max(S.px, Math.ceil(50 / cap)), caps: SCRIPT.includes(T.font) ? 0 : S.caps, track: SCRIPT.includes(T.font) ? 0 : S.track, _two: 1 });
  };
  return { HEAVY, heavy, FIXED, LIGHT, SCRIPT, lum, ratio, col, isLight, adapt, lineEl, fxs, has, fontsOf, twoFonts };
})();
