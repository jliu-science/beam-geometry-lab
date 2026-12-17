/* Crystallography & Diffraction Suite — shared theme color palette switcher (zero dependencies) */
(() => {
  'use strict';

  const PALETTE_KEY = 'jliu-suite-palette';
  const DEFAULT_ID = 'mineral-jade';

  const hexRgb = h => {
    const n = parseInt(String(h || '').replace('#', ''), 16);
    return Number.isNaN(n) ? [0, 120, 110] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const rgbaOf = (h, a) => { const [r, g, b] = hexRgb(h); return `rgba(${r}, ${g}, ${b}, ${a})`; };
  const mixHex = (a, b, t) => {
    const [r1, g1, b1] = hexRgb(a), [r2, g2, b2] = hexRgb(b);
    const c = (x, y) => Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
    return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`;
  };
  const lumOf = h => {
    const s = hexRgb(h).map(v => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const PALETTES = [
    // Default (original Mineral Jade)
    {
      id: 'mineral-jade', group: 'default', name: 'Default (Mineral Jade)', surface: 'light', plotMode: 'dark',
      swatches: ['#f3f6f7', '#122739', '#00786e', '#52d3bd', '#c2afff'],
      vars: {
        '--paper': '#f4f6f5', '--band': '#ffffff', '--paper-2': '#e7efee', '--subtle': '#f2f7f6',
        '--line': '#d8e2e4', '--line-strong': '#aac1c8',
        '--ink': '#12283e', '--ink-2': '#364d61', '--muted': '#526779', '--faint': '#57707e',
        '--jade': '#00786e', '--jade-2': '#005f57', '--jade-soft': '#e1f3ee', '--on-accent': '#ffffff',
        '--accent': '#9e3e2a', '--amber': '#a66a1e', '--prussian': '#24527a',
        '--vp-bg': 'radial-gradient(ellipse at 50% 76%, #142c3d, #0b1520 78%)',
        '--vp-hero': 'radial-gradient(ellipse at 50% 65%, #153449, #091521 78%)',
        '--vp-bar': '#0e2030', '--vp-ctl-bg': 'rgba(8, 20, 31, 0.38)', '--vp-line': '#273d4d',
        '--o-metal': '#91a6bc', '--o-safe': '#48ceb8', '--o-beam': '#f4bc54', '--o-over': '#ed8974', '--o-sample': '#b4a1e8',
        '--o-ink': '#edf5fa', '--o-ink-2': '#dee9ef', '--o-muted': '#b2c5d2', '--o-faint': '#536b7c',
        '--scan-btn-bg': '#48ceb8', '--scan-btn-fg': '#08252c', '--scan-sel-bg': '#102d37', '--scan-sel-fg': '#94ecdc', '--scan-sel-line': '#386061',
        '--footer-ink': '#586878', '--footer-link': '#37556b', '--copy-bg': '#ffffff', '--copy-border': '#b8c6cf', '--footer-fade': '#a6b6bf',
      }
    },

    // Daylight (light workspace + bright daylight schematics)
    {
      id: 'paper-editorial', group: 'daylight', name: 'Paper Editorial', surface: 'light', plotMode: 'light',
      swatches: ['#faf9f5', '#eeece5', '#1e4b7a', '#1d64a8', '#c24136'],
      vars: {
        '--paper': '#faf9f5', '--band': '#ffffff', '--paper-2': '#f1eee6', '--subtle': '#f6f4ee',
        '--line': '#e2dfd5', '--line-strong': '#c6c1b4',
        '--ink': '#182230', '--ink-2': '#3f4958', '--muted': '#616b79', '--faint': '#808996',
        '--jade': '#1e4b7a', '--jade-2': '#16385c', '--jade-soft': '#e8eff7', '--on-accent': '#ffffff',
        '--accent': '#b83b2e', '--amber': '#9a6412', '--prussian': '#1e4b7a',
        '--vp-bg': 'linear-gradient(180deg, #ffffff 0%, #f8f6f0 100%)',
        '--vp-hero': 'linear-gradient(180deg, #ffffff 0%, #f6f4ec 100%)',
        '--vp-bar': '#f0ede4', '--vp-ctl-bg': '#f5f3ec', '--vp-line': '#d6d1c4',
        '--o-metal': '#64748b', '--o-safe': '#1d64a8', '--o-beam': '#b85d14', '--o-over': '#c24136', '--o-sample': '#6d4aff',
        '--o-ink': '#182230', '--o-ink-2': '#2c3747', '--o-muted': '#5c6675', '--o-faint': 'rgba(24, 34, 48, 0.22)',
        '--scan-btn-bg': '#1e4b7a', '--scan-btn-fg': '#ffffff', '--scan-sel-bg': '#ffffff', '--scan-sel-fg': '#182230', '--scan-sel-line': '#c6c1b4',
        '--footer-ink': '#616b79', '--footer-link': '#1e4b7a', '--copy-bg': '#ffffff', '--copy-border': '#c6c1b4', '--footer-fade': '#b9b3a4',
      }
    },
    {
      id: 'arctic-slate', group: 'daylight', name: 'Arctic Daylight', surface: 'light', plotMode: 'light',
      swatches: ['#f4f7fb', '#e5eef6', '#1b5fb8', '#0284c7', '#6d28d9'],
      vars: {
        '--paper': '#f4f7fb', '--band': '#ffffff', '--paper-2': '#e8eff7', '--subtle': '#f3f8fd',
        '--line': '#dbe5f0', '--line-strong': '#bacbdf',
        '--ink': '#0f233c', '--ink-2': '#354b66', '--muted': '#556c86', '--faint': '#788ea7',
        '--jade': '#1b5fb8', '--jade-2': '#144991', '--jade-soft': '#e5effc', '--on-accent': '#ffffff',
        '--accent': '#c23b3b', '--amber': '#b45309', '--prussian': '#1b5fb8',
        '--vp-bg': 'linear-gradient(180deg, #ffffff 0%, #f3f8fd 100%)',
        '--vp-hero': 'linear-gradient(180deg, #ffffff 0%, #eef5fc 100%)',
        '--vp-bar': '#e6eff8', '--vp-ctl-bg': '#eff5fb', '--vp-line': '#c5d6e8',
        '--o-metal': '#5b728c', '--o-safe': '#0284c7', '--o-beam': '#c2610c', '--o-over': '#6d28d9', '--o-sample': '#6d28d9',
        '--o-ink': '#0f233c', '--o-ink-2': '#253c59', '--o-muted': '#556c86', '--o-faint': 'rgba(15, 35, 60, 0.20)',
        '--scan-btn-bg': '#1b5fb8', '--scan-btn-fg': '#ffffff', '--scan-sel-bg': '#ffffff', '--scan-sel-fg': '#0f233c', '--scan-sel-line': '#bacbdf',
        '--footer-ink': '#556c86', '--footer-link': '#1b5fb8', '--copy-bg': '#ffffff', '--copy-border': '#bacbdf', '--footer-fade': '#b2c3d6',
      }
    },
    {
      id: 'botanical-light', group: 'daylight', name: 'Sage Daylight', surface: 'light', plotMode: 'light',
      swatches: ['#f4f7f5', '#e4efe9', '#00786e', '#0d7a6f', '#b45309'],
      vars: {
        '--paper': '#f4f7f5', '--band': '#ffffff', '--paper-2': '#e7f0eb', '--subtle': '#f3f9f5',
        '--line': '#d6e5dd', '--line-strong': '#b2cbbd',
        '--ink': '#132a24', '--ink-2': '#355149', '--muted': '#516e66', '--faint': '#739088',
        '--jade': '#00786e', '--jade-2': '#005e56', '--jade-soft': '#dff2ec', '--on-accent': '#ffffff',
        '--accent': '#b83e2c', '--amber': '#b45309', '--prussian': '#0f6a60',
        '--vp-bg': 'linear-gradient(180deg, #ffffff 0%, #f3f8f5 100%)',
        '--vp-hero': 'linear-gradient(180deg, #ffffff 0%, #eef6f1 100%)',
        '--vp-bar': '#e4efe9', '--vp-ctl-bg': '#eef6f2', '--vp-line': '#bed6ca',
        '--o-metal': '#5b766e', '--o-safe': '#00786e', '--o-beam': '#b45309', '--o-over': '#c24136', '--o-sample': '#6d48b5',
        '--o-ink': '#132a24', '--o-ink-2': '#26443c', '--o-muted': '#516e66', '--o-faint': 'rgba(19, 42, 36, 0.20)',
        '--scan-btn-bg': '#00786e', '--scan-btn-fg': '#ffffff', '--scan-sel-bg': '#ffffff', '--scan-sel-fg': '#132a24', '--scan-sel-line': '#b2cbbd',
        '--footer-ink': '#516e66', '--footer-link': '#006b61', '--copy-bg': '#ffffff', '--copy-border': '#b2cbbd', '--footer-fade': '#a8c1b4',
      }
    },
    {
      id: 'monochrome-lab', group: 'daylight', name: 'Grayscale Print', surface: 'light', plotMode: 'light',
      swatches: ['#f6f6f7', '#e6e7ea', '#1f2328', '#111317', '#6e7781'],
      vars: {
        '--paper': '#f6f6f7', '--band': '#ffffff', '--paper-2': '#ececef', '--subtle': '#f5f6f7',
        '--line': '#dfe1e5', '--line-strong': '#c2c5cb',
        '--ink': '#14161a', '--ink-2': '#3f444c', '--muted': '#626872', '--faint': '#858b95',
        '--jade': '#1f2328', '--jade-2': '#0d0f12', '--jade-soft': '#eceef1', '--on-accent': '#ffffff',
        '--accent': '#3f444c', '--amber': '#57606a', '--prussian': '#24292f',
        '--vp-bg': 'linear-gradient(180deg, #ffffff 0%, #f7f7f8 100%)',
        '--vp-hero': 'linear-gradient(180deg, #ffffff 0%, #f5f5f7 100%)',
        '--vp-bar': '#eceef1', '--vp-ctl-bg': '#f3f4f6', '--vp-line': '#c9cdd4',
        '--o-metal': '#6e7781', '--o-safe': '#24292f', '--o-beam': '#14161a', '--o-over': '#57606a', '--o-sample': '#57606a',
        '--o-ink': '#14161a', '--o-ink-2': '#2d3239', '--o-muted': '#57606a', '--o-faint': 'rgba(20, 22, 26, 0.22)',
        '--scan-btn-bg': '#1f2328', '--scan-btn-fg': '#ffffff', '--scan-sel-bg': '#ffffff', '--scan-sel-fg': '#14161a', '--scan-sel-line': '#c2c5cb',
        '--footer-ink': '#626872', '--footer-link': '#1f2328', '--copy-bg': '#ffffff', '--copy-border': '#c2c5cb', '--footer-fade': '#b8bcc4',
      }
    },

    // Dark Optics (light workspace × themed deep optical chamber)
    {
      id: 'nordic-pine', group: 'optics', name: 'Nordic Pine', surface: 'light', plotMode: 'dark',
      swatches: ['#f4f6f3', '#10241b', '#1a6b4e', '#4ade80', '#f5b841'],
      vars: {
        '--paper': '#f4f6f3', '--band': '#ffffff', '--paper-2': '#e8eee9', '--subtle': '#f3f7f4',
        '--line': '#d7e2da', '--line-strong': '#b6c9bc',
        '--ink': '#13261d', '--ink-2': '#354b40', '--muted': '#52695d', '--faint': '#758c80',
        '--jade': '#1a6b4e', '--jade-2': '#12503a', '--jade-soft': '#e1f2e8', '--on-accent': '#ffffff',
        '--accent': '#a8422d', '--amber': '#b46914', '--prussian': '#1a6b4e',
        '--vp-bg': 'radial-gradient(ellipse at 50% 76%, #163326, #09150f 78%)',
        '--vp-hero': 'radial-gradient(ellipse at 50% 65%, #183a2b, #08130e 78%)',
        '--vp-bar': '#0d1f17', '--vp-ctl-bg': 'rgba(7, 20, 14, 0.42)', '--vp-line': '#244535',
        '--o-metal': '#8fb09c', '--o-safe': '#4ade80', '--o-beam': '#f5b841', '--o-over': '#f28b73', '--o-sample': '#a7f3d0',
        '--o-ink': '#effaf3', '--o-ink-2': '#d7ebdf', '--o-muted': '#accab8', '--o-faint': '#51705e',
        '--scan-btn-bg': '#4ade80', '--scan-btn-fg': '#072414', '--scan-sel-bg': '#143023', '--scan-sel-fg': '#86efac', '--scan-sel-line': '#2f5945',
        '--footer-ink': '#52695d', '--footer-link': '#1a6b4e', '--copy-bg': '#ffffff', '--copy-border': '#b6c9bc', '--footer-fade': '#a8bdb0',
      }
    },
    {
      id: 'copper-amber', group: 'optics', name: 'Copper Amber', surface: 'light', plotMode: 'dark',
      swatches: ['#f8f5f0', '#1e1714', '#b04a26', '#f5a623', '#5bc0be'],
      vars: {
        '--paper': '#f8f5f0', '--band': '#ffffff', '--paper-2': '#efeae3', '--subtle': '#faf7f3',
        '--line': '#e5ded4', '--line-strong': '#cbc1b4',
        '--ink': '#241a15', '--ink-2': '#4d3e36', '--muted': '#726158', '--faint': '#918279',
        '--jade': '#b04a26', '--jade-2': '#8d381a', '--jade-soft': '#faece6', '--on-accent': '#ffffff',
        '--accent': '#b04a26', '--amber': '#b46212', '--prussian': '#8f3f23',
        '--vp-bg': 'radial-gradient(ellipse at 50% 76%, #2c201b, #120d0b 78%)',
        '--vp-hero': 'radial-gradient(ellipse at 50% 65%, #32241e, #110c0a 78%)',
        '--vp-bar': '#1a1310', '--vp-ctl-bg': 'rgba(18, 12, 10, 0.42)', '--vp-line': '#3d2f28',
        '--o-metal': '#b39f92', '--o-safe': '#5bc0be', '--o-beam': '#f5a623', '--o-over': '#f28482', '--o-sample': '#f6bd60',
        '--o-ink': '#faf6f2', '--o-ink-2': '#eee2d7', '--o-muted': '#ccbcb0', '--o-faint': '#6e5c52',
        '--scan-btn-bg': '#f5a623', '--scan-btn-fg': '#241504', '--scan-sel-bg': '#2b201a', '--scan-sel-fg': '#f8c672', '--scan-sel-line': '#574137',
        '--footer-ink': '#726158', '--footer-link': '#9e4120', '--copy-bg': '#ffffff', '--copy-border': '#cbc1b4', '--footer-fade': '#c4b9ab',
      }
    },
    {
      id: 'royal-plum', group: 'optics', name: 'Fluorite Plum', surface: 'light', plotMode: 'dark',
      swatches: ['#f6f5fa', '#1b152c', '#6938a8', '#a78bfa', '#f4a261'],
      vars: {
        '--paper': '#f6f5fa', '--band': '#ffffff', '--paper-2': '#ece9f5', '--subtle': '#f8f6fc',
        '--line': '#e0dceb', '--line-strong': '#c3bcd6',
        '--ink': '#1f1833', '--ink-2': '#463c61', '--muted': '#675d82', '--faint': '#887fa3',
        '--jade': '#6938a8', '--jade-2': '#522988', '--jade-soft': '#efe9fa', '--on-accent': '#ffffff',
        '--accent': '#b84258', '--amber': '#b46218', '--prussian': '#6938a8',
        '--vp-bg': 'radial-gradient(ellipse at 50% 76%, #261d40, #0f0b1a 78%)',
        '--vp-hero': 'radial-gradient(ellipse at 50% 65%, #2c214a, #0e0a18 78%)',
        '--vp-bar': '#161126', '--vp-ctl-bg': 'rgba(15, 11, 26, 0.42)', '--vp-line': '#382d57',
        '--o-metal': '#a397c4', '--o-safe': '#a78bfa', '--o-beam': '#f4a261', '--o-over': '#f472b6', '--o-sample': '#c4b5fd',
        '--o-ink': '#f7f5fc', '--o-ink-2': '#e5dff7', '--o-muted': '#c1b7db', '--o-faint': '#635785',
        '--scan-btn-bg': '#a78bfa', '--scan-btn-fg': '#190d33', '--scan-sel-bg': '#251c3d', '--scan-sel-fg': '#ddd6fe', '--scan-sel-line': '#4a3c73',
        '--footer-ink': '#675d82', '--footer-link': '#6938a8', '--copy-bg': '#ffffff', '--copy-border': '#c3bcd6', '--footer-fade': '#b8b0cc',
      }
    },

    // Full Dark (dark-room workstation)
    {
      id: 'midnight-carbon', group: 'dark', name: 'Midnight Carbon', surface: 'dark', plotMode: 'dark',
      swatches: ['#0c1219', '#15202d', '#0ea5e9', '#38bdf8', '#fbbf24'],
      vars: {
        '--paper': '#0c1219', '--band': '#131c26', '--paper-2': '#182432', '--subtle': '#1a2736',
        '--line': '#243241', '--line-strong': '#364a5e',
        '--ink': '#edf3f8', '--ink-2': '#c2d0dc', '--muted': '#91a5b7', '--faint': '#6a7f92',
        '--jade': '#38bdf8', '--jade-2': '#0ea5e9', '--jade-soft': 'rgba(56, 189, 248, 0.16)', '--on-accent': '#071420',
        '--accent': '#f87171', '--amber': '#fbbf24', '--prussian': '#38bdf8',
        '--vp-bg': 'radial-gradient(ellipse at 50% 76%, #142435, #070c12 78%)',
        '--vp-hero': 'radial-gradient(ellipse at 50% 65%, #16283b, #070b11 78%)',
        '--vp-bar': '#0b141e', '--vp-ctl-bg': 'rgba(7, 12, 18, 0.46)', '--vp-line': '#243648',
        '--o-metal': '#8ea4b8', '--o-safe': '#38bdf8', '--o-beam': '#fbbf24', '--o-over': '#fb7185', '--o-sample': '#c084fc',
        '--o-ink': '#f1f7fc', '--o-ink-2': '#d8e6f2', '--o-muted': '#9db2c4', '--o-faint': '#556a7d',
        '--scan-btn-bg': '#38bdf8', '--scan-btn-fg': '#071521', '--scan-sel-bg': '#162636', '--scan-sel-fg': '#7dd3fc', '--scan-sel-line': '#2e4459',
        '--footer-ink': '#8ea2b4', '--footer-link': '#b9cad8', '--copy-bg': '#17222e', '--copy-border': '#35485b', '--footer-fade': '#35485b',
      }
    },
    {
      id: 'obsidian-jade', group: 'dark', name: 'Obsidian Jade', surface: 'dark', plotMode: 'dark',
      swatches: ['#0b1115', '#121f27', '#14b8a6', '#5eead4', '#c4b5fd'],
      vars: {
        '--paper': '#0b1115', '--band': '#121c22', '--paper-2': '#16242c', '--subtle': '#192831',
        '--line': '#22333d', '--line-strong': '#344b57',
        '--ink': '#ecf5f6', '--ink-2': '#bfd2d6', '--muted': '#8da6ac', '--faint': '#667f85',
        '--jade': '#2dd4bf', '--jade-2': '#14b8a6', '--jade-soft': 'rgba(45, 212, 191, 0.16)', '--on-accent': '#051917',
        '--accent': '#f87171', '--amber': '#f5c568', '--prussian': '#5eead4',
        '--vp-bg': 'radial-gradient(ellipse at 50% 76%, #132832, #070d11 78%)',
        '--vp-hero': 'radial-gradient(ellipse at 50% 65%, #152d38, #060c10 78%)',
        '--vp-bar': '#0b161c', '--vp-ctl-bg': 'rgba(6, 12, 16, 0.46)', '--vp-line': '#223944',
        '--o-metal': '#8ba8b0', '--o-safe': '#5eead4', '--o-beam': '#f5c568', '--o-over': '#fda4af', '--o-sample': '#c4b5fd',
        '--o-ink': '#eff9fa', '--o-ink-2': '#d5eaec', '--o-muted': '#9cb7bd', '--o-faint': '#536e74',
        '--scan-btn-bg': '#2dd4bf', '--scan-btn-fg': '#051917', '--scan-sel-bg': '#152b35', '--scan-sel-fg': '#99f6e4', '--scan-sel-line': '#2a4954',
        '--footer-ink': '#8da6ac', '--footer-link': '#b9cfd4', '--copy-bg': '#16232b', '--copy-border': '#334955', '--footer-fade': '#334955',
      }
    },
  ];

  const ALL_KEYS = [...new Set(PALETTES.flatMap(p => Object.keys(p.vars)))];

  const CSS = `
/* Theme overrides & PowerPoint-style Colors popover */
body[data-surface="dark"] { color-scheme: dark; }
.topbar .inner .theme-wrap { position: relative; margin-left: auto; flex-shrink: 0; }
.topbar .inner .theme-wrap + .gh-pill { margin-left: -26px; }
@media (max-width: 700px) { .topbar .inner .theme-wrap + .gh-pill { margin-left: 0; } }
.color-btn { display: inline-flex; align-items: center; gap: 7px; height: 28px; padding: 0 10px; background: var(--band); border: 1px solid var(--line-strong); border-radius: 7px; font: 500 12.5px/1 var(--sans); color: var(--ink); cursor: pointer; white-space: nowrap; transition: border-color .15s, background .15s; }
.color-btn:hover, .color-btn[aria-expanded="true"] { border-color: var(--jade); background: var(--paper-2); }
.color-btn:focus-visible { outline: 2px solid var(--jade); outline-offset: 2px; }
.color-quad { display: grid; grid-template-columns: repeat(2, 1fr); width: 14px; height: 14px; border-radius: 3px; overflow: hidden; border: 1px solid rgba(120, 135, 150, 0.35); flex: none; }
.color-quad i { display: block; width: 100%; height: 100%; }
.color-caret { font-size: 9px; color: var(--muted); transition: transform .15s; }
.color-btn[aria-expanded="true"] .color-caret { transform: rotate(180deg); }
.color-menu { position: absolute; top: calc(100% + 8px); right: 0; width: 286px; max-height: min(84vh, 690px); overflow-y: auto; z-index: 120; background: var(--band); border: 1px solid var(--line-strong); border-radius: 12px; box-shadow: 0 16px 40px rgba(10, 20, 32, 0.22), 0 2px 8px rgba(10, 20, 32, 0.08); padding: 8px; color: var(--ink); font-family: var(--sans); }
.pal-group-label { font-size: 11px; font-weight: 600; color: var(--muted); padding: 4px 8px 3px; letter-spacing: 0.01em; }
.pal-list { display: flex; flex-direction: column; gap: 1px; }
.pal-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 5px 8px; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--ink); cursor: pointer; text-align: left; font: 500 12.5px/1.3 var(--sans); transition: background .1s, border-color .1s; }
.pal-item:hover, .pal-item:focus-visible { background: var(--paper-2); border-color: var(--line); outline: none; }
.pal-item.selected { background: var(--jade-soft); border-color: rgba(0, 120, 110, 0.28); font-weight: 600; }
.pal-swatches { display: inline-flex; height: 15px; border-radius: 4px; overflow: hidden; border: 1px solid rgba(120, 130, 145, 0.28); flex: none; }
.pal-swatches i { display: block; width: 12px; height: 100%; border-right: 1px solid rgba(120, 130, 145, 0.14); }
.pal-swatches i:last-child { border-right: 0; }
.pal-name { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pal-check { font-size: 12px; color: var(--jade); font-weight: 700; opacity: 0; }
.pal-item.selected .pal-check { opacity: 1; }
.pal-sep { height: 1px; background: var(--line); margin: 5px 4px; }
.pal-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2px 4px; }
.pal-custom-btn { display: inline-flex; align-items: center; gap: 6px; padding: 5px 8px; border: 0; border-radius: 6px; background: transparent; color: var(--ink); font: 500 12.5px/1.2 var(--sans); cursor: pointer; }
.pal-custom-btn:hover { background: var(--paper-2); }
.pal-reset-btn { border: 0; background: transparent; padding: 5px 8px; border-radius: 6px; font: 400 12px/1.2 var(--sans); color: var(--muted); cursor: pointer; }
.pal-reset-btn:hover { color: var(--ink); background: var(--paper-2); }
.custom-panel { margin-top: 6px; padding: 10px; border: 1px solid var(--line); border-radius: 8px; background: var(--paper); display: flex; flex-direction: column; gap: 10px; }
.cp-seg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; padding: 3px; background: var(--paper-2); border: 1px solid var(--line); border-radius: 7px; }
.cp-seg button { border: 0; border-radius: 5px; background: transparent; padding: 5px 4px; font: 500 11px/1.2 var(--sans); color: var(--muted); cursor: pointer; white-space: nowrap; }
.cp-seg button.on { background: var(--band); color: var(--ink); font-weight: 600; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08); }
.cp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.cp-field { display: flex; flex-direction: column; gap: 4px; font: 500 11px/1.2 var(--sans); color: var(--muted); }
.cp-input { display: flex; align-items: center; gap: 5px; padding: 3px 5px; border: 1px solid var(--line-strong); border-radius: 6px; background: var(--band); }
.cp-input input[type="color"] { width: 20px; height: 20px; padding: 0; border: 0; background: transparent; cursor: pointer; flex: none; }
.cp-input span { font-family: var(--mono); font-size: 10px; color: var(--ink-2); overflow: hidden; text-overflow: ellipsis; }
@media (max-width: 560px) {
  .color-btn { height: 26px; padding: 0 7px; gap: 5px; }
  .color-btn .color-label { display: none; }
  .color-menu { width: min(286px, calc(100vw - 20px)); right: -4px; }
}

/* Connect Beam Geometry Lab hardcoded rules to theme tokens */
body[data-palette] #beam-path { background: var(--vp-hero, var(--vp-bg)) !important; border-color: var(--vp-line) !important; }
body[data-palette] #beam-path .vp-tag { color: var(--o-ink) !important; font-size: 14px !important; }
body[data-palette] .vp .vp-hint { font-size: 12.5px !important; color: var(--o-ink-2) !important; }
body[data-palette] .vp .vp-tag { font-size: 15px !important; }
body[data-palette] #bp-svg [data-comp="sample"] .m { fill: var(--o-sample, #b4a1e8) !important; }
body[data-palette] .scan, body[data-palette] .parts { background: var(--vp-bar) !important; border-top-color: var(--vp-line) !important; }
body[data-palette] .scan output { color: var(--o-ink) !important; }
body[data-palette] .scan .rate { color: var(--o-muted) !important; }
body[data-palette] .scan select { background: var(--scan-sel-bg) !important; color: var(--scan-sel-fg) !important; border-color: var(--scan-sel-line) !important; }
body[data-palette] .scan button, body[data-palette] .sweep, body[data-palette] .ray-tools button { background: var(--scan-btn-bg) !important; color: var(--scan-btn-fg) !important; border-color: transparent !important; }
body[data-palette] .ray-tools { background: var(--vp-bar) !important; color: var(--o-ink-2) !important; border-top: 1px solid var(--vp-line) !important; font-size: 13px !important; }
body[data-palette] .ray-tools select { background: var(--scan-sel-bg) !important; color: var(--scan-sel-fg) !important; border-color: var(--scan-sel-line) !important; }
body[data-palette] .calc-feature .qs a:hover, body[data-palette] .calc-feature .qs a:focus-visible { background: var(--paper-2) !important; }
body[data-palette] .parts a { background: var(--scan-sel-bg) !important; color: var(--scan-sel-fg) !important; border-color: var(--scan-sel-line) !important; }
body[data-palette] figure.vp > .vp-ctl,
body[data-palette] main figure.vp:has(.vp-ctl) > .vp-ctl { background: var(--vp-ctl-bg) !important; border-color: var(--vp-line) !important; }
body[data-palette] .calc-feature .cf-body { background: var(--band) !important; border-color: var(--line) !important; }
body[data-palette] .calc-feature .vp { background: var(--vp-bg) !important; box-shadow: inset 0 -1px 0 var(--vp-line) !important; }
body[data-palette] .calc-feature .btn { background: var(--jade) !important; color: var(--on-accent) !important; }
body[data-palette] footer.site .colophon,
body[data-palette] footer.site .colophon > * { color: var(--footer-ink) !important; }
body[data-palette] footer.site .colophon::before { background: linear-gradient(90deg, transparent, var(--footer-fade), transparent) !important; }
body[data-palette] footer.site .colophon a { color: var(--footer-link) !important; }
body[data-palette] footer.site .colophon .cite-copy { background: var(--copy-bg) !important; border-color: var(--copy-border) !important; color: var(--footer-link) !important; }

/* Upgraded diagram & readout typography for crystal-clear legibility across ALL themes */
body[data-palette] .vp svg text { font-size: 14px; font-weight: 500; }
body[data-palette] .vp svg text.t-dim { font-size: 13px; font-weight: 500; }
body[data-palette] .vp svg text.t-num,
body[data-palette] .vp svg tspan.t-num { font-size: 13.5px; font-weight: 600; }
body[data-palette] .vp svg text.t-sym,
body[data-palette] .vp svg tspan.t-sym { font-size: 17.5px !important; font-weight: 600; }
body[data-palette] .vp svg text.t-beam-lbl { font-size: 16px !important; font-weight: 600 !important; fill: var(--o-ink-2) !important; letter-spacing: 0.01em; }
body[data-plot-mode="light"] .vp svg text.t-beam-lbl { fill: var(--ink) !important; }
body[data-palette] .vp svg text[style*="font-size:10.5px"],
body[data-palette] .vp svg text[style*="font-size:11px"] { font-size: 13px !important; font-weight: 500; }
body[data-palette] .vp svg text[style*="font-size:12px"] { font-size: 13.5px !important; font-weight: 600; }
body[data-palette] .vp svg text[style*="font-size:13px"] { font-size: 14.5px !important; font-weight: 600; }
body[data-palette] .vp svg text[style*="font-size:14px"],
body[data-palette] .vp svg tspan[style*="font-size:14px"],
body[data-palette] .vp svg text[style*="font-size:15px"],
body[data-palette] .vp svg tspan[style*="font-size:15px"] { font-size: 16.5px !important; }
body[data-palette] #bp-svg text:not(.t-sym) { font-size: 15.5px; }
body[data-palette] #bp-svg text[style*="font-size:10.5px"] { font-size: 12.5px !important; }
@media (max-width: 700px) {
  body[data-palette] #bp-svg text:not(.t-sym) { font-size: 23px !important; }
}
body[data-palette] .calc-feature .vp svg text.t-dim { font-size: 12px !important; }
body[data-palette] .calc-feature .vp svg text.t-num { font-size: 13px !important; }
body[data-palette] .readout dt, body[data-palette] .readout .k { font-size: 12px !important; font-weight: 500; }
body[data-palette] .readout.fine dd { font-size: 15px !important; }
body[data-palette] .vp-foot { font-size: 12.5px !important; line-height: 1.55 !important; }
body[data-palette] .field-ends { font-size: 11.5px !important; }

/* Daylight plot adjustments: synchronize ALL embedded SVG housings, sample holders, discs & calculator preview! */
body[data-plot-mode="light"] .vp text,
body[data-plot-mode="light"] .vp text.t-dim { fill: var(--ink-2) !important; }
body[data-plot-mode="light"] .vp text.t-ink,
body[data-plot-mode="light"] .vp text.t-num,
body[data-plot-mode="light"] .vp text.t-sym,
body[data-plot-mode="light"] .vp tspan.t-num,
body[data-plot-mode="light"] .vp tspan.t-sym { fill: var(--ink) !important; }
body[data-plot-mode="light"] .vp text.t-beam { fill: var(--o-beam) !important; }
body[data-plot-mode="light"] .vp text.t-safe { fill: var(--o-safe) !important; }
body[data-plot-mode="light"] .vp text.t-over { fill: var(--o-over) !important; }
body[data-plot-mode="light"] .vp [fill="#1a1c21"],
body[data-plot-mode="light"] .vp [fill="#1e2026"],
body[data-plot-mode="light"] .vp [fill="#262930"] { fill: var(--paper-2) !important; stroke: var(--line-strong) !important; }
body[data-plot-mode="light"] .vp [fill="#2a2d35"] { fill: var(--band) !important; stroke: var(--o-metal) !important; stroke-width: 1.5px; }
body[data-plot-mode="light"] .vp [fill="#131519"] { fill: var(--line) !important; opacity: 0.62 !important; }
body[data-plot-mode="light"] .calc-feature .vp #cf-stage stop:first-child { stop-color: var(--band) !important; }
body[data-plot-mode="light"] .calc-feature .vp #cf-stage stop:last-child { stop-color: var(--paper-2) !important; }
body[data-plot-mode="light"] .calc-feature .vp circle[stroke="#3a3f4a"] { stroke: var(--line-strong) !important; }
body[data-plot-mode="light"] .calc-feature .vp #cf-grid path { stroke: var(--ink) !important; stroke-opacity: 0.05 !important; }
body[data-plot-mode="light"] .calc-feature .vp g[stroke="#ebe8e0"] { stroke: var(--ink-2) !important; stroke-opacity: 0.65 !important; }
body[data-plot-mode="light"] .calc-feature .vp [stroke="#e5b567"] { stroke: var(--o-beam) !important; }
body[data-plot-mode="light"] .calc-feature .vp [fill="#e5b567"] { fill: var(--o-beam) !important; }
body[data-plot-mode="light"] #mk-svg .ray[stroke="#ffcf70"] { stroke: var(--o-beam) !important; }
body[data-plot-mode="light"] #mk-svg .ray[stroke="#ff967c"] { stroke: var(--o-over) !important; }
body[data-plot-mode="light"] .vp-ctl input[type=range].range::-webkit-slider-runnable-track { background: linear-gradient(to right, var(--fill) 0 var(--pct), var(--line-strong) var(--pct) 100%); }
body[data-plot-mode="light"] .vp-ctl input[type=range].range::-moz-range-track { background: var(--line-strong); }
body[data-plot-mode="light"] .vp-ctl input[type=range].range::-webkit-slider-thumb { background: #ffffff; }
body[data-plot-mode="light"] .vp-ctl input[type=range].range::-moz-range-thumb { background: #ffffff; }
body[data-plot-mode="light"] .vp-ctl .seg { background: var(--band); border-color: var(--line-strong); }
body[data-plot-mode="light"] .vp-ctl .seg label, body[data-plot-mode="light"] .vp-ctl .seg button { color: var(--ink-2); border-left-color: var(--line); }
body[data-plot-mode="light"] .vp-ctl .seg label:hover, body[data-plot-mode="light"] .vp-ctl .seg button:hover { background: var(--paper); }
body[data-plot-mode="light"] .vp-ctl .seg label:has(input:checked), body[data-plot-mode="light"] .vp-ctl .seg button.active { background: var(--jade); color: var(--on-accent); }
body[data-plot-mode="light"] .bp.dim .comp:not(.hl):not(:hover) .m { fill: #cbd5e1; }
body[data-plot-mode="light"] .bp.dim .comp:not(.hl):not(:hover) .o { stroke: #cbd5e1; }
body[data-plot-mode="light"] #bp-svg > path.s-beam, body[data-plot-mode="light"] #bp-svg > path.f-beam { filter: none; }
body[data-plot-mode="light"] #bp-svg [data-comp="sample"] rect:first-child { fill: var(--paper-2) !important; stroke: var(--line-strong) !important; }

/* Full Dark chrome adjustments */
body[data-surface="dark"] .seg button.active,
body[data-surface="dark"] .seg label:has(input:checked),
body[data-surface="dark"] .pill.active { background: var(--jade); border-color: var(--jade); color: var(--on-accent); }
body[data-surface="dark"] input[type=range].range::-webkit-slider-thumb { background: var(--band); }
body[data-surface="dark"] input[type=range].range::-moz-range-thumb { background: var(--band); }
body[data-surface="dark"] .tip::after { background: #1e2c3b; color: #f1f5f9; border: 1px solid var(--line-strong); }
body[data-surface="dark"] .rotate-tip { background: var(--jade-soft); color: var(--jade); }
body[data-surface="dark"] .sd-trigger { border-color: var(--line-strong) !important; color: var(--muted) !important; }
body[data-surface="dark"] .sd-trigger:hover, body[data-surface="dark"] .sd-trigger:focus-visible { border-color: var(--ink) !important; color: var(--ink) !important; }
body[data-surface="dark"] .sd-trigger[aria-expanded="true"] { background: var(--paper-2) !important; border-color: var(--ink) !important; color: var(--ink) !important; }
body[data-surface="dark"] .sd-drawer { background: var(--band) !important; border-color: var(--line) !important; }
body[data-surface="dark"] .sd-card { background: var(--paper-2) !important; border-color: var(--line) !important; }
body[data-surface="dark"] .sd-title { color: var(--ink) !important; }
body[data-surface="dark"] .sd-sub, body[data-surface="dark"] .sd-no, body[data-surface="dark"] .sd-suite, body[data-surface="dark"] .sd-close { color: var(--muted) !important; }
body[data-surface="dark"] .sd-card.current { border-color: var(--jade) !important; }
`;

  let activeCfg = { id: DEFAULT_ID };
  let customDraft = { surface: 'optics', accent: '#00786e', trace: '#f4bc54', peak: '#48ceb8' };
  let customExpanded = false;

  function buildCustomPalette(cfg) {
    const surfaceMode = cfg.surface || 'optics';
    const baseId = surfaceMode === 'daylight' ? 'botanical-light' : surfaceMode === 'dark' ? 'midnight-carbon' : 'mineral-jade';
    const base = PALETTES.find(p => p.id === baseId) || PALETTES[0];
    const isFullDark = surfaceMode === 'dark';
    const isLightPlot = surfaceMode === 'daylight';
    const accent = cfg.accent || '#00786e';
    const trace = cfg.trace || '#52d3bd';
    const peak = cfg.peak || '#c2afff';
    const onAccent = lumOf(accent) > 0.42 ? '#0e141a' : '#ffffff';
    const onTrace = lumOf(trace) > 0.42 ? '#0e141a' : '#ffffff';
    const soft = isFullDark ? rgbaOf(accent, 0.18) : mixHex('#ffffff', accent, 0.12);
    const vars = {
      ...base.vars,
      '--jade': accent,
      '--jade-2': mixHex(accent, isFullDark ? '#ffffff' : '#000000', 0.16),
      '--jade-soft': soft,
      '--on-accent': onAccent,
      '--prussian': isFullDark ? mixHex(accent, '#ffffff', 0.25) : accent,
      '--o-beam': peak,
      '--o-safe': trace,
      '--scan-btn-bg': isLightPlot ? accent : trace,
      '--scan-btn-fg': isLightPlot ? onAccent : onTrace,
    };
    return {
      id: 'custom',
      name: 'Custom',
      surface: isFullDark ? 'dark' : 'light',
      plotMode: isLightPlot ? 'light' : 'dark',
      swatches: [vars['--paper'], isLightPlot ? vars['--vp-bar'] : '#122739', accent, trace, peak],
      vars,
    };
  }

  function resolvePalette(cfg) {
    if (cfg && cfg.id === 'custom') return buildCustomPalette(cfg);
    return PALETTES.find(p => p.id === (cfg && cfg.id)) || PALETTES[0];
  }

  function updateQuad(swatches) {
    const q = [swatches[0], swatches[1], swatches[2], swatches[3]];
    document.querySelectorAll('#colorBtn .color-quad i').forEach((el, i) => {
      el.style.backgroundColor = q[i] || swatches[0];
    });
  }

  function renderMenuState() {
    const menu = document.getElementById('colorMenu');
    if (!menu) return;
    menu.querySelectorAll('.pal-item').forEach(btn => {
      const on = btn.dataset.palId === activeCfg.id;
      btn.classList.toggle('selected', on);
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    const panel = document.getElementById('customPanel');
    if (panel) panel.hidden = !customExpanded;
    const customBtn = document.getElementById('palCustomBtn');
    if (customBtn) customBtn.setAttribute('aria-expanded', customExpanded ? 'true' : 'false');
    menu.querySelectorAll('.cp-seg button').forEach(b => b.classList.toggle('on', b.dataset.surfaceMode === customDraft.surface));
    const aEl = document.getElementById('cpAccent'), tEl = document.getElementById('cpTrace'), pEl = document.getElementById('cpPeak');
    if (aEl) { aEl.value = customDraft.accent; document.getElementById('cpAccentHex').textContent = customDraft.accent; }
    if (tEl) { tEl.value = customDraft.trace; document.getElementById('cpTraceHex').textContent = customDraft.trace; }
    if (pEl) { pEl.value = customDraft.peak; document.getElementById('cpPeakHex').textContent = customDraft.peak; }
  }

  function applyPalette(cfg, { persist = false, preview = false } = {}) {
    const pal = resolvePalette(cfg);
    const rootStyle = document.documentElement.style;
    ALL_KEYS.forEach(k => rootStyle.removeProperty(k));
    Object.entries(pal.vars).forEach(([k, v]) => rootStyle.setProperty(k, v));
    if (document.body) {
      document.body.dataset.surface = pal.surface;
      document.body.dataset.plotMode = pal.plotMode;
      document.body.dataset.palette = pal.id;
    }
    updateQuad(pal.swatches);
    if (!preview) {
      activeCfg = cfg && cfg.id === 'custom' ? { ...cfg } : { id: pal.id };
      if (persist) {
        try { localStorage.setItem(PALETTE_KEY, JSON.stringify(activeCfg)); } catch (e) {}
      }
      renderMenuState();
      if (customExpanded) document.getElementById('customPanel')?.scrollIntoView({ block: 'nearest' });
    }
    window.dispatchEvent(new CustomEvent('suite-theme-change', { detail: pal }));
  }

  function init() {
    const inner = document.querySelector('.topbar .inner');
    if (!inner || document.getElementById('themeWrap')) return;

    const style = document.createElement('style');
    style.id = 'suite-theme-css';
    style.textContent = CSS;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.className = 'theme-wrap';
    wrap.id = 'themeWrap';
    wrap.innerHTML = `
      <button type="button" id="colorBtn" class="color-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="colorMenu" title="Theme colors">
        <span class="color-quad" aria-hidden="true"><i data-q="0"></i><i data-q="1"></i><i data-q="2"></i><i data-q="3"></i></span>
        <span class="color-label">Colors</span>
        <span class="color-caret" aria-hidden="true">▾</span>
      </button>
      <div id="colorMenu" class="color-menu" role="menu" aria-label="Theme Colors" hidden></div>`;

    const gh = inner.querySelector('.gh-pill');
    if (gh) inner.insertBefore(wrap, gh);
    else inner.appendChild(wrap);

    const menu = document.getElementById('colorMenu');
    const groups = [
      ['default', 'Default'],
      ['daylight', 'Daylight'],
      ['optics', 'Dark Optics'],
      ['dark', 'Full Dark'],
    ];
    menu.innerHTML = groups.map(([key, label]) => {
      const items = PALETTES.filter(p => p.group === key).map(p => `
        <button type="button" class="pal-item" role="menuitemradio" aria-checked="false" data-pal-id="${p.id}">
          <span class="pal-swatches" aria-hidden="true">${p.swatches.map(c => `<i style="background:${c}"></i>`).join('')}</span>
          <span class="pal-name">${esc(p.name)}</span>
          <span class="pal-check" aria-hidden="true">✓</span>
        </button>`).join('');
      return `<div class="pal-group-label">${label}</div><div class="pal-list">${items}</div>`;
    }).join('<div class="pal-sep"></div>') + `
      <div class="pal-sep"></div>
      <div class="pal-foot">
        <button type="button" class="pal-custom-btn" id="palCustomBtn" aria-expanded="false">Customize Colors…</button>
        <button type="button" class="pal-reset-btn" id="palResetBtn">Reset</button>
      </div>
      <div class="custom-panel" id="customPanel" hidden>
        <div class="cp-seg" role="group" aria-label="Surface mode">
          <button type="button" data-surface-mode="daylight">Daylight</button>
          <button type="button" data-surface-mode="optics">Dark Optics</button>
          <button type="button" data-surface-mode="dark">Full Dark</button>
        </div>
        <div class="cp-grid">
          <label class="cp-field">Accent<span class="cp-input"><input type="color" id="cpAccent" /><span id="cpAccentHex"></span></span></label>
          <label class="cp-field">Signal<span class="cp-input"><input type="color" id="cpTrace" /><span id="cpTraceHex"></span></span></label>
          <label class="cp-field">Beam<span class="cp-input"><input type="color" id="cpPeak" /><span id="cpPeakHex"></span></span></label>
        </div>
      </div>`;

    const closeMenu = (restore = true) => {
      const btn = document.getElementById('colorBtn');
      if (!menu || menu.hidden) return;
      menu.hidden = true;
      btn?.setAttribute('aria-expanded', 'false');
      if (restore) applyPalette(activeCfg, { preview: true });
    };
    const openMenu = () => {
      renderMenuState();
      menu.hidden = false;
      document.getElementById('colorBtn')?.setAttribute('aria-expanded', 'true');
    };

    menu.querySelectorAll('.pal-item').forEach(btn => {
      btn.addEventListener('pointerenter', e => {
        if (e.pointerType === 'mouse') applyPalette({ id: btn.dataset.palId }, { preview: true });
      });
      btn.addEventListener('click', () => {
        applyPalette({ id: btn.dataset.palId }, { persist: true });
        closeMenu(false);
      });
    });
    menu.querySelectorAll('.pal-list').forEach(list => {
      list.addEventListener('pointerleave', e => {
        if (e.pointerType === 'mouse') applyPalette(activeCfg, { preview: true });
      });
    });

    document.getElementById('palCustomBtn').addEventListener('click', () => {
      customExpanded = !customExpanded;
      if (customExpanded && activeCfg.id !== 'custom') {
        const cur = resolvePalette(activeCfg);
        customDraft = {
          surface: cur.surface === 'dark' ? 'dark' : cur.plotMode === 'light' ? 'daylight' : 'optics',
          accent: cur.vars['--jade'] || '#00786e',
          trace: cur.vars['--o-safe'] || '#48ceb8',
          peak: cur.vars['--o-beam'] || '#f4bc54',
        };
      }
      renderMenuState();
      if (customExpanded) document.getElementById('customPanel')?.scrollIntoView({ block: 'nearest' });
    });

    document.getElementById('palResetBtn').addEventListener('click', () => {
      customExpanded = false;
      customDraft = { surface: 'optics', accent: '#00786e', trace: '#48ceb8', peak: '#f4bc54' };
      applyPalette({ id: DEFAULT_ID }, { persist: true });
      closeMenu(false);
    });

    menu.querySelectorAll('.cp-seg button').forEach(btn => {
      btn.addEventListener('click', () => {
        const prev = customDraft.surface;
        customDraft.surface = btn.dataset.surfaceMode;
        if (prev !== customDraft.surface) {
          if (customDraft.surface === 'daylight' && lumOf(customDraft.trace) > 0.52) {
            customDraft.trace = customDraft.accent;
            customDraft.peak = '#b45309';
          } else if (customDraft.surface !== 'daylight' && lumOf(customDraft.trace) < 0.22) {
            customDraft.trace = '#48ceb8';
            customDraft.peak = '#f4bc54';
          }
        }
        applyPalette({ id: 'custom', ...customDraft }, { persist: true });
      });
    });

    [['cpAccent', 'accent'], ['cpTrace', 'trace'], ['cpPeak', 'peak']].forEach(([id, field]) => {
      document.getElementById(id).addEventListener('input', e => {
        customDraft[field] = e.target.value;
        applyPalette({ id: 'custom', ...customDraft }, { persist: true });
      });
    });

    document.getElementById('colorBtn').addEventListener('click', e => {
      e.stopPropagation();
      if (menu.hidden) openMenu(); else closeMenu();
    });
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

    let saved = null;
    try { const raw = localStorage.getItem(PALETTE_KEY); if (raw) saved = JSON.parse(raw); } catch (e) {}
    if (saved && saved.id === 'custom') {
      customDraft = {
        surface: saved.surface || 'optics',
        accent: saved.accent || '#00786e',
        trace: saved.trace || '#48ceb8',
        peak: saved.peak || '#f4bc54',
      };
    }
    applyPalette(saved || { id: DEFAULT_ID }, { persist: false });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
