(() => {
  'use strict';

  // Common fractional DS openings (degrees). The sizes fitted to a given instrument vary.
  const openings = [
    { degrees: 0.03125, label: '1/32°' },
    { degrees: 0.0625, label: '1/16°' },
    { degrees: 0.125, label: '1/8°' },
    { degrees: 0.25, label: '1/4°' },
    { degrees: 0.5, label: '1/2°' },
    { degrees: 1, label: '1°' }
  ];
  const $ = id => document.getElementById(id);
  const rad = d => d * Math.PI / 180;
  const E = UI.el, P = UI.path, n = UI.n;
  const f2 = v => v.toFixed(2);

  // Landing distances of the two limiting rays from the goniometer centre: point source at R,
  // flat sample on the axis, opening alpha (deg), incidence omega (deg). near = source side.
  function ends(alpha, omega, R) {
    const c = 1 / Math.tan(rad(alpha / 2)), s = Math.sin(rad(omega)), k = Math.cos(rad(omega));
    const near = R / (s * c + k), far = R / (s * c - k);
    return { near, far: far > 0 && Number.isFinite(far) ? far : Infinity };
  }

  let selected = 0.125;
  const seg = $('ds-fixed');
  seg.innerHTML = openings.map(o => `<button type="button" role="radio" data-v="${o.degrees}">${o.label.replace('°', '')}</button>`).join('');
  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { selected = Number(b.dataset.v); render(); } });

  function render() {
    const twoTheta = Number($('ds-angle').value), R = Number($('ds-radius').value), S = Number($('ds-sample').value);
    const omega = twoTheta / 2;
    $('ds-angle-out').textContent = twoTheta;
    $('ds-radius-out').textContent = R;
    $('ds-sample-out').textContent = S.toFixed(1);
    $('ds-table-angle').textContent = `2θ = ${twoTheta}°`;
    const cur = openings.find(o => o.degrees === selected);
    $('ds-fixed-out').textContent = `${cur.label} · ${cur.degrees}°`;
    seg.querySelectorAll('button').forEach(b => { const on = Number(b.dataset.v) === selected; b.classList.toggle('active', on); b.setAttribute('aria-checked', on); });

    // table of every opening
    const rows = openings.map(o => { const e = ends(o.degrees, omega, R); return { o, L: e.near + e.far }; });
    const maxL = Math.max(...rows.filter(r => Number.isFinite(r.L)).map(r => r.L), 1);
    $('ds-rows').innerHTML = rows.map(r => `<tr data-v="${r.o.degrees}"${r.o.degrees === selected ? ' class="sel" aria-current="true"' : ''}>
      <th scope="row">${r.o.label}</th><td class="n">${Number.isFinite(r.L) ? f2(r.L) : '—'}</td>
      <td class="bar"><span class="b" style="width:${Number.isFinite(r.L) ? Math.max(2, 100 * r.L / maxL) : 100}%"></span></td></tr>`).join('');

    const e = ends(selected, omega, R), L = e.near + e.far, finite = Number.isFinite(L);
    $('ds-omega').innerHTML = `${omega.toFixed(2)}<small>°</small>`;
    $('ds-length').innerHTML = finite ? `${f2(L)}<small>mm</small>` : 'not intercepted';
    $('ds-sample-v').innerHTML = `${S.toFixed(1)}<small>mm</small>`;
    const oNear = Math.max(0, e.near - S / 2), oFar = Math.max(0, e.far - S / 2);
    $('ds-over').innerHTML = finite ? `${f2(oNear)} / ${f2(oFar)}<small>mm</small>` : '—';
    $('ds-over').className = finite && (oNear > 0 || oFar > 0) ? 'over' : '';

    const status = $('status');
    status.className = 'status';
    if (!finite) {
      status.classList.add('bad');
      $('status-text').textContent = 'Beam not intercepted';
      $('message').textContent = 'At or below half the opening, the shallowest ray does not intersect the sample plane.';
    } else if (oNear > 0 || oFar > 0) {
      status.classList.add('bad');
      $('status-text').textContent = `Beyond the sample by ${f2(oNear + oFar)} mm`;
      $('message').textContent = 'The beam reaches the holder at this angle. Use a smaller DS or start higher.';
    } else {
      status.classList.add('ok');
      $('status-text').textContent = 'Fits along the beam';
      $('message').textContent = `L ${f2(L)} mm ≤ ${S.toFixed(1)} mm · weak tails may extend farther`;
    }
    draw(e, S, omega, finite);
  }

  function draw(e, S, omega, finite) {
    const svg = $('ds-svg');
    svg.querySelectorAll(':scope > :not(title):not(desc)').forEach(x => x.remove());
    const cx = 330, Y0 = 232, TY = 410, hs = S / 2;
    // Fit the full sample slider range, never the current sample. Leave
    // clearance between the near edge and the fixed slit plane.
    const maxHalfSample = Number($('ds-sample').max) / 2;
    const k = Math.min(92 / maxHalfSample, 120 / e.near, finite ? 286 / e.far : Infinity);
    const xN = cx - e.near * k, xF = finite ? cx + e.far * k : 640;
    const w = (6 + 0.85 * omega) * Math.PI / 180, Dp = 300;   // incidence drawn exaggerated; lengths to scale
    const src = [cx - Dp * Math.cos(w), Y0 - Dp * Math.sin(w)];
    const o = [];

    // ── side view ──
    o.push(E('text', { x: 24, y: 40, class: 't-dim' }, 'Side view · scattering plane'));
    o.push(E('path', { d: P([src, [xN, Y0], [Math.min(xF, 640), Y0]], true), class: 'f-beam', opacity: .16 }));
    o.push(E('path', { d: P([src, [xN, Y0]]) + P([src, [Math.min(xF, 640), Y0]]), class: 's-beam', 'stroke-width': 1.3 }));
    o.push(E('path', { d: P([src, [cx, Y0]]), class: 's-beam', 'stroke-width': 1, 'stroke-dasharray': '4 4', opacity: .6 }));
    // Intersect each drawn ray with a plane normal to the central ray.
    // The exaggerated side view makes the two offsets asymmetric.
    const c = Math.cos(w), s = Math.sin(w);
    const depth = Dp * 0.33;
    const px = src[0] + depth * c, py = src[1] + depth * s;
    const point = offset => [px + s * offset, py - c * offset];
    const edge = x => depth * (x - cx) * s / (Dp + (x - cx) * c);
    // Include the rounded cap and ray width, measured normal to each ray.
    const tip = (x, sign) => {
      const offset = edge(x);
      return offset + sign * 4.5 * Math.hypot(1, offset / depth);
    };
    const upper = tip(Math.min(xF, 640), 1), lower = tip(xN, -1);
    const length = Math.min(12, (Y0 - py - 6) / c + lower);
    const blades = P([point(upper), point(upper + 12)]) + P([point(lower), point(lower - length)]);
    o.push(E('path', { d: blades, class: 's-metal', 'stroke-width': 6, 'stroke-linecap': 'round' }));
    const label = point(upper + 12);
    o.push(E('text', { x: n(label[0]), y: n(label[1] - 8), 'text-anchor': 'middle' }, 'DS'));
    o.push(E('circle', { cx: n(src[0]), cy: n(src[1]), r: 5, class: 'f-beam' }));
    o.push(E('text', { x: n(src[0] + 10), y: n(src[1] - 10) }, 'source'));
    // holder and sample along the surface
    o.push(E('path', { d: `M14 ${Y0}H626`, class: 's-metal', 'stroke-width': 4 }));
    o.push(E('path', { d: `M${n(cx - hs * k)} ${Y0}H${n(cx + hs * k)}`, class: 's-safe', 'stroke-width': 4 }));
    if (xN < cx - hs * k) o.push(E('path', { d: `M${n(xN)} ${Y0}H${n(cx - hs * k)}`, class: 's-over', 'stroke-width': 4 }));
    if (xF > cx + hs * k) o.push(E('path', { d: `M${n(cx + hs * k)} ${Y0}H${n(Math.min(xF, 626))}`, class: 's-over', 'stroke-width': 4 }));
    o.push(E('text', { x: 626, y: Y0 - 10, 'text-anchor': 'end', class: 't-dim' }, 'holder'));
    o.push(E('text', { x: cx, 'text-anchor': 'middle', y: Y0 + 17, class: 't-safe', style: 'font-size:11px' }, 'sample'));
    // ω arc
    const ar = 46, farX = Math.min(xF, 640);
    o.push(E('path', { d: `M${cx - ar} ${Y0}A${ar} ${ar} 0 0 1 ${n(cx - ar * Math.cos(w))} ${n(Y0 - ar * Math.sin(w))}`, class: 's-dim' }));
    o.push(E('text', { x: cx - ar - 8, y: n(Y0 - 10 - (Y0 - src[1]) * (farX - cx + 68) / (farX - src[0])), 'text-anchor': 'end', class: 't-sym', style: 'font-size:14px' }, 'ω'));
    // L dimension
    if (finite) {
      o.push(UI.dim(xN, Y0 + 30, xF, Y0 + 30));
      o.push(E('text', { x: n((xN + xF) / 2), y: Y0 + 50, 'text-anchor': 'middle' }, `<tspan class="t-sym" style="font-size:15px">L</tspan><tspan dx="6" class="t-num">${f2(e.near + e.far)} mm</tspan>`));
    }

    // ── top view ──
    o.push(E('path', { d: 'M24 298H616', class: 's-hair' }));
    o.push(E('text', { x: 24, y: 322, class: 't-dim' }, 'Top view · round sample'));
    const r = hs * k, hw = 3 * k;
    o.push(`<defs><clipPath id="tv-in"><circle cx="${cx}" cy="${TY}" r="${n(r)}"/></clipPath><mask id="tv-out"><rect width="640" height="540" fill="#fff"/><circle cx="${cx}" cy="${TY}" r="${n(r)}" fill="#000"/></mask></defs>`);
    o.push(E('rect', { x: n(cx - r - 26), y: n(TY - r - 14), width: n(2 * r + 52), height: n(2 * r + 28), rx: 8, fill: '#1e2026', stroke: '#2c2f37' }));
    o.push(E('circle', { cx, cy: TY, r, fill: '#2a2d35', stroke: '#4a4e58' }));
    const pr = { x: n(xN), y: n(TY - hw), width: n(Math.min(xF, 640) - xN), height: n(2 * hw) };
    o.push(E('rect', Object.assign({ class: 'f-beam', opacity: .34, 'clip-path': 'url(#tv-in)' }, pr)));
    o.push(E('rect', Object.assign({ class: 'f-over', opacity: .55, mask: 'url(#tv-out)' }, pr)));
    o.push(E('rect', Object.assign({ class: finite && xN >= cx - r - 0.5 && xF <= cx + r + 0.5 ? 's-beam' : 's-over', fill: 'none', 'stroke-width': 1.2 }, pr)));
    o.push(E('path', { d: `M${n(xN)} ${n(TY - hw)}V${n(TY + hw)}`, class: 's-hair' }));
    const leftEdge = cx - r - 26;
    const ax2 = Math.max(96, leftEdge - 16), ax1 = Math.max(20, ax2 - 68);
    o.push(E('path', { d: `M${n(ax1)} ${TY}H${n(ax2 - 9)}`, class: 's-beam', 'stroke-width': 2.6, 'stroke-linecap': 'round' }),
           E('path', { d: `M${n(ax2)} ${TY}l-12 -5v10z`, class: 'f-beam' }));
    o.push(E('text', { x: n((ax1 + ax2) / 2), y: TY - 14, 'text-anchor': 'middle', class: 't-beam-lbl', style: 'font-size:16px;font-weight:600' }, 'beam'));
    o.push(UI.dim(n(cx + r + 40), n(TY - hw), n(cx + r + 40), n(TY + hw)));
    o.push(E('text', { x: n(cx + r + 48), y: TY + 4 }, '<tspan class="t-sym" style="font-size:14px">W</tspan><tspan dx="5" class="t-dim">beam mask</tspan>'));
    o.push(E('text', { x: cx, y: n(TY + r + 32), 'text-anchor': 'middle', class: 't-dim' }, `sample ${S.toFixed(1)} mm`));
    svg.insertAdjacentHTML('beforeend', o.join(''));
  }

  $('ds-rows').addEventListener('click', e => { const tr = e.target.closest('tr[data-v]'); if (tr) { selected = Number(tr.dataset.v); render(); } });
  for (const id of ['ds-angle', 'ds-radius', 'ds-sample']) $(id).addEventListener('input', render);
  render();
})();
