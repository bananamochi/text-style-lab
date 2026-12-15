/* Draws a look recipe in the browser. Shared by the app (index.html) and the review board (design/look-review.html),
   so a look looks the same in both. Recipe fields are described in looks/food.js and docs/design/03-look-recipes.md. */
window.TSL = (() => {
  const FIXED = { white: '#ffffff', ink: '#1d1915', cream: '#f6efe3' };
  const LIGHT = ['white', 'cream', 'tint'];
  const lum = h => { const n = parseInt(h.slice(1), 16); const c = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) };
  /* A color is a role (white, ink, cream, accent, tint, deep) or a hex color the creator picked. */
  const col = (role, s) => !role ? null : role[0] === '#' ? role : FIXED[role] || s.pal[role] || '#ffffff';
  const isLight = c => c && (c[0] === '#' ? lum(c) > .45 : LIGHT.includes(c));

  /* The version of a line for light, dark or busy footage. A look can give its own; otherwise a line with
     no box or outline turns dark on light footage, and sits on an ink box on busy footage. */
  function adapt(r, line, kind) {
    const base = r[line], own = (r[kind] || {})[line];
    if (own) return Object.assign({}, base, own);
    if (base.box || base.stroke || kind === 'dark') return base;
    const lc = isLight(base.color);
    if (kind === 'light') {
      const o = { shadow: false }; if (lc) o.color = line === 'title' ? 'deep' : 'ink';
      if (base.fx === 'glow' || base.fx === 'hard' || base.fx === 'long') { o.fx = base.fx === 'glow' ? 'hard' : base.fx; o.fxc = 'accent'; o.color = 'ink' }
      if (base.fx === 'marker') { o.color = 'ink'; o.fxc = 'tint' }
      return Object.assign({}, base, o);
    }
    if (kind === 'busy') {
      if (base.fx === 'marker') return Object.assign({}, base, { fx: null, box: 'tint', color: 'ink', shadow: false });
      return Object.assign({}, base, { box: 'ink', color: lc ? base.color : 'cream', shadow: false });
    }
    return base;
  }

  /* One line of text as a span, sized for a 1080 x 1920 frame. s = { pal, bg: [colors behind the text] }.
     el._cr is the weakest contrast; call el._set(text) to fill it (the wave needs one span per letter). */
  function lineEl(spec, s) {
    const el = document.createElement('span'), px = spec.px;
    el.style.fontFamily = `"${spec.font}"`; el.style.fontWeight = spec.w; el.style.fontStyle = spec.i ? 'italic' : 'normal'; el.style.fontSize = px + 'px';
    el.style.color = col(spec.color, s); el.style.letterSpacing = (spec.track || 0) + 'em';
    el.style.textTransform = spec.caps ? 'uppercase' : spec.lower ? 'lowercase' : 'none';
    const pd = spec.pad || 1;
    if (spec.box) { el.style.background = col(spec.box, s); el.style.padding = `${Math.round(px * .06 * pd)}px ${Math.round(px * .3 * pd)}px`; el.style.borderRadius = Math.round(px * .16 * pd) + 'px' }
    if (spec.stroke) { el.style.webkitTextStroke = `${Math.round(px * (spec.strokeW || .08)) * 2}px ${col(spec.stroke, s)}` }
    else if (spec.bold) { el.style.webkitTextStroke = `${Math.max(1, Math.round(px * spec.bold))}px ${col(spec.color, s)}` }
    if (spec.shadow) { el.style.textShadow = `0 ${Math.round(px * .06)}px ${Math.round(px * .22)}px rgba(0,0,0,.6)` }
    if (spec.box && spec.round) { el.style.borderRadius = '999px'; el.style.padding = `${Math.round(px * .12)}px ${Math.round(px * .5)}px` }
    const fc = spec.fxc ? col(spec.fxc, s) : '#000', o = n => Math.max(1, Math.round(px * n));
    switch (spec.fx) {
      case 'hollow': el.style.color = 'transparent'; el.style.webkitTextStroke = `${o(spec.strokeW || .035)}px ${col(spec.color, s)}`; break;
      case 'sticker': el.style.filter = `drop-shadow(0 ${o(.05)}px ${o(.06)}px rgba(0,0,0,.45))`; break;
      case 'hard': el.style.textShadow = `${o(.06)}px ${o(.06)}px 0 ${fc}`; break;
      case 'long': { const n = o(.12); el.style.textShadow = Array.from({ length: n }, (_, i) => `${i + 1}px ${i + 1}px 0 ${fc}`).join(','); break }
      case 'glow': el.style.textShadow = `0 0 ${o(.05)}px ${fc},0 0 ${o(.16)}px ${fc},0 0 ${o(.3)}px ${fc}`; break;
      case 'double': { const r = px * .12; el.style.textShadow = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `${(Math.cos(a) * r).toFixed(1)}px ${(Math.sin(a) * r).toFixed(1)}px 0 ${fc}` }).join(','); break }
      case 'marker': { const t = ['ink', 'deep'].includes(spec.color) || (spec.color && spec.color[0] === '#' && lum(spec.color) < .2) ? 14 : 36; el.style.background = `linear-gradient(transparent 0 ${t}%,${fc} ${t}% 94%,transparent 94%)`; el.style.padding = `0 ${o(.14)}px`; break }
    }
    const fg = col(spec.color, s), behind = spec.box ? [col(spec.box, s)] : spec.stroke ? [col(spec.stroke, s)] : spec.fx === 'marker' ? [fc] : s.bg;
    el._cr = Math.min(...behind.map(b => ratio(fg, b))); el._font = spec.font; el._own = !!(spec.box || spec.stroke || spec.fx === 'marker');
    el._set = t => {
      el.textContent = '';
      if (spec.fx !== 'wave') { el.textContent = t; return }
      if (spec.box) { el.style.paddingTop = Math.round(px * .16) + 'px'; el.style.paddingBottom = Math.round(px * .2) + 'px' }
      [...t].forEach((ch, i) => { const l = document.createElement('span'); l.className = 'ch'; l.textContent = ch === ' ' ? ' ' : ch; l.style.transform = `translateY(${(Math.sin(i * 1.1) * px * .17).toFixed(1)}px)`; el.appendChild(l) });
    };
    return el;
  }
  return { FIXED, LIGHT, lum, ratio, col, isLight, adapt, lineEl };
})();
