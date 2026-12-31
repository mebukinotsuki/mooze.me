'use strict';

/**
 * GitHub Pages：把这个文件夹当作站点根目录发布即可。
 * 改 GitHub 按钮：修改 GITHUB_URL。
 * 改作品：修改 PROJECTS。images 是每个项目的多图数组。
 * 音乐外链：把 music.href 的 "#" 替换成真实地址即可，不上传音频文件。
 */
const GITHUB_URL = 'https://github.com/';

const PROJECTS = [
  {
    title: '新芽之月 / mebukinotsuki',
    summary: '这是我的个人作品集项目，记录我各种各样的想法与世界观。我很喜欢看月亮，也很喜欢植物，所以把这两个意象融合在一起。月光是日光的反射，本身不直接发光，非常柔和。',
    images: [
      { src: 'images/01moon.png', alt: '新芽之月：白底黑色月相与枝叶插画' },
      { src: 'images/02moon.png', alt: '新芽之月：黑底白色月相与枝叶插画' }
    ],
    music: {
      note: '本项目约了两首音乐（非我制作，发布在网易云，我有使用权）。',
      label: '网易云音乐',
      href: '#' // 占位：替换为网易云音乐外链；当前不播放、不上传任何音频文件。
    }
  },
  {
    title: '关于我 / 原创 OC 与甜点',
    summary: '用原创 OC 形象介绍我自己。我是金融专业，绘画是爱好，平时喜欢做甜点和小手工。后两张是我做的食物照片。',
    images: [
      { src: 'images/03aboutme.png', alt: '原创 OC 形象插画' },
      { src: 'images/03.1food.png', alt: '自制甜点照片：烤盘中的点心' },
      { src: 'images/03.2food.png', alt: '自制甜点照片：分装的甜品' }
    ]
  },
  {
    title: 'OC 创作记录',
    summary: '我创造 OC 的图片记录，其中 06oc.png 是 Procreate 界面展示。',
    images: [
      { src: 'images/04oc.png', alt: 'OC 创作记录：新年主题双人插画' },
      { src: 'images/05oc.jpg', alt: 'OC 创作记录：带手写文字的横版双人插画' },
      { src: 'images/06oc.png', alt: 'Procreate 界面中的双人 OC 插画展示' },
      { src: 'images/07her.png', alt: 'OC 创作记录：植物背景中的角色立绘' }
    ]
  },
  {
    title: '可互动式桌宠（准备制作）',
    summary: '接下来准备做的可互动式桌宠项目，敬请期待。',
    images: [
      { src: 'images/08work.png', alt: '可互动式桌宠项目剪影插画' }
    ]
  },
  {
    title: '工事中 / 待定',
    summary: '还没想好具体内容，先放工事中占位。',
    images: [
      { src: 'images/09notready.png', alt: '工事中占位图：绘图软件界面与手写文字' }
    ]
  }
];

// 项目索引（part1 = 0 … part5 = 4）→ 可点击月亮的 data-id。
// part2 / part4 没有专属月亮，改下面两项即可调整它们跟随哪一枚月亮。
const PROJECT_MOON_MAP = [
  'waxing-gibbous', // part1 新芽之月 → 左边月亮
  'waxing-gibbous', // part2 关于我 → 跟随左边月亮（可改为 'full'）
  'full',           // part3 OC 创作记录 → 中间月亮
  'full',           // part4 可互动式桌宠 → 跟随中间月亮（可改为 'waning-gibbous'）
  'waning-gibbous'  // part5 工事中 / 待定 → 右边月亮
];

// start 是点击月亮时反向跳转的主项目索引，与上面的主要映射保持一致。
const PHASES = [
  { id: 'waxing-crescent', name: '蛾眉月' },
  { id: 'first-quarter', name: '上弦月' },
  { id: 'waxing-gibbous', name: '盈凸月', start: 0 },
  { id: 'full', name: '满月', start: 2 },
  { id: 'waning-gibbous', name: '亏凸月', start: 4 },
  { id: 'last-quarter', name: '下弦月' },
  { id: 'waning-crescent', name: '残月' }
];

const ILLUSTRATIONS = [
  `<svg viewBox="0 0 250 200" aria-hidden="true">
    <circle cx="96" cy="102" r="40" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <circle cx="146" cy="96" r="40" fill="currentColor"/>
    <circle cx="112" cy="132" r="11" fill="none" stroke="currentColor" stroke-width="2"/>
  </svg>`,
  `<svg viewBox="0 0 250 200" aria-hidden="true">
    <rect x="78" y="26" width="94" height="140" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M125 26v140M78 96h94" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M125 122c0-18-17-22-21-34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="98" cy="84" rx="12" ry="6" transform="rotate(-28 98 84)" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <ellipse cx="146" cy="98" rx="13" ry="6" transform="rotate(22 146 98)" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M112 132h26v16h-26z" fill="none" stroke="currentColor" stroke-width="1.6"/>
  </svg>`,
  `<svg viewBox="0 0 250 200" aria-hidden="true">
    <rect x="46" y="30" width="158" height="140" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="62" y="48" width="86" height="16" fill="currentColor"/>
    <rect x="62" y="76" width="126" height="7" fill="currentColor"/>
    <rect x="62" y="92" width="104" height="7" fill="currentColor"/>
    <rect x="62" y="108" width="72" height="7" fill="currentColor"/>
    <circle cx="170" cy="142" r="16" fill="currentColor"/>
  </svg>`,
  `<svg viewBox="0 0 250 200" aria-hidden="true">
    <path d="M38 154c42-8 52-70 92-64 40 6 48-36 86-46" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M128 92c-12-16-28-12-32-26" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
    <g fill="none" stroke="currentColor" stroke-width="1.2">
      <g transform="translate(96 64)">
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5"/>
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5" transform="rotate(72)"/>
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5" transform="rotate(144)"/>
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5" transform="rotate(216)"/>
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5" transform="rotate(288)"/>
      </g>
      <g transform="translate(164 70)">
        <ellipse cx="0" cy="-8" rx="2.4" ry="5"/>
        <ellipse cx="0" cy="-8" rx="2.4" ry="5" transform="rotate(72)"/>
        <ellipse cx="0" cy="-8" rx="2.4" ry="5" transform="rotate(144)"/>
        <ellipse cx="0" cy="-8" rx="2.4" ry="5" transform="rotate(216)"/>
        <ellipse cx="0" cy="-8" rx="2.4" ry="5" transform="rotate(288)"/>
      </g>
      <g transform="translate(210 46) scale(0.82)">
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5"/>
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5" transform="rotate(72)"/>
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5" transform="rotate(144)"/>
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5" transform="rotate(216)"/>
        <ellipse cx="0" cy="-7" rx="2.2" ry="4.5" transform="rotate(288)"/>
      </g>
    </g>
    <g fill="currentColor">
      <circle cx="96" cy="64" r="1.5"/>
      <circle cx="164" cy="70" r="1.6"/>
      <circle cx="210" cy="46" r="1.3"/>
    </g>
  </svg>`,
  `<svg viewBox="0 0 250 200" aria-hidden="true">
    <rect x="58" y="34" width="134" height="132" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="168" cy="60" r="10" fill="currentColor"/>
    <rect x="76" y="80" width="78" height="12" fill="currentColor"/>
    <rect x="76" y="104" width="98" height="6" fill="currentColor"/>
    <rect x="76" y="118" width="84" height="6" fill="currentColor"/>
    <rect x="76" y="140" width="36" height="10" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/>
  </svg>`,
  `<svg viewBox="0 0 250 200" aria-hidden="true">
    <path d="M48 52h154M48 76h154M48 100h154M48 124h154M48 148h154M48 172h154" stroke="currentColor" stroke-width="1.35"/>
    <text x="60" y="44" fill="currentColor" font-family="Archivo Black, Impact, sans-serif" font-size="20">12</text>
    <rect x="158" y="128" width="30" height="30" fill="currentColor"/>
  </svg>`
];

const sheet = document.getElementById('sheet');
const orbit = document.getElementById('orbit');
const stage = document.getElementById('stage');
const frame = document.getElementById('frame');
const track = document.getElementById('track');
const dots = document.getElementById('dots');
const viewport = document.getElementById('viewport');
const vine = document.getElementById('vine');
const anchor = document.getElementById('anchor');
const live = document.getElementById('live');
const githubLink = document.getElementById('githubLink');
const themeToggle = document.getElementById('themeToggle');
const themeColor = document.getElementById('themeColor');

const THEME_KEY = 'moon-portfolio-theme';

let index = 0;
let panelOpen = false;
let activeBtn = null;
let token = 0;
let lastWidth = 0;
let theme = 'day';

function prefersReduce() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function loadTheme() {
  try {
    return window.localStorage.getItem(THEME_KEY) === 'night' ? 'night' : 'day';
  } catch (error) {
    return 'day';
  }
}

function applyTheme(next, { persist = false } = {}) {
  theme = next === 'night' ? 'night' : 'day';
  const night = theme === 'night';
  const label = night ? '切换到日间模式' : '切换到夜间模式';
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
  themeColor.setAttribute('content', night ? '#14171a' : '#f7f6f2');
  if (!persist) return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // 隐私模式或禁用存储时，主题仍在当前会话生效。
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function moonSVG(id) {
  if (id === 'full') {
    return '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="27" fill="currentColor"/></svg>';
  }
  const holes = {
    'waxing-crescent': '<circle cx="29" cy="40" r="24" fill="#000"/>',
    'first-quarter': '<rect x="0" y="0" width="40" height="80" fill="#000"/>',
    'waxing-gibbous': '<circle cx="12" cy="40" r="22" fill="#000"/>',
    'waning-gibbous': '<circle cx="68" cy="40" r="22" fill="#000"/>',
    'last-quarter': '<rect x="40" y="0" width="40" height="80" fill="#000"/>',
    'waning-crescent': '<circle cx="51" cy="40" r="24" fill="#000"/>'
  };
  const maskId = `mask-${id}`;
  return `<svg viewBox="0 0 80 80" aria-hidden="true">
    <mask id="${maskId}" maskUnits="userSpaceOnUse">
      <circle cx="40" cy="40" r="27" fill="#fff"/>
      ${holes[id]}
    </mask>
    <circle cx="40" cy="40" r="27" fill="currentColor" mask="url(#${maskId})"/>
  </svg>`;
}

function renderMoons() {
  orbit.innerHTML = PHASES.map((phase) => {
    const liveMoon = phase.start != null;
    const cls = ['moon', liveMoon ? 'is-live' : '', phase.id === 'full' ? 'is-full' : ''].filter(Boolean).join(' ');
    const start = liveMoon ? ` data-start="${phase.start}" aria-expanded="false" aria-controls="stage"` : '';
    const label = liveMoon ? `${phase.name}，展开作品` : phase.name;
    return `<button type="button" class="${cls}" data-id="${phase.id}" aria-label="${label}"${start}>${moonSVG(phase.id)}</button>`;
  }).join('');
}

function layoutMoons() {
  const buttons = [...orbit.querySelectorAll('.moon')];
  const w = orbit.clientWidth;
  if (!w || buttons.length < 2) return;
  const half = (100 * Math.PI) / 180;
  const leftA = -Math.PI / 2 - half;
  const xFactor = Math.abs(Math.cos(leftA)) || 1;
  const r = Math.min((w / 2 - 34) / xFactor, 176);
  const cx = w / 2;
  const topPad = 4;
  let maxBottom = 0;

  buttons.forEach((btn, i) => {
    const a = -Math.PI / 2 - half + (2 * half) * (i / (buttons.length - 1));
    const x = cx + r * Math.cos(a);
    const y = topPad + btn.offsetHeight / 2 + r * (1 + Math.sin(a));
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    maxBottom = Math.max(maxBottom, y + btn.offsetHeight / 2);
  });

  orbit.style.height = `${Math.ceil(maxBottom + 6)}px`;
}

function renderCards() {
  track.innerHTML = PROJECTS.map((project, i) => {
    const no = String(i + 1).padStart(2, '0');
    const images = project.images || [];
    const hasGallery = images.length > 1;
    const figure = images.length
      ? `<img class="gallery-photo" alt="${escapeHtml(images[0].alt || `${project.title} 第 1 张图片`)}" loading="lazy" decoding="async" draggable="false">`
      : ILLUSTRATIONS[i % ILLUSTRATIONS.length];
    const gallery = hasGallery
      ? `<button type="button" class="gallery-arrow gallery-prev" data-gallery-step="-1" aria-label="${escapeHtml(project.title)}，上一张图片">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.2 2.8 5 8l5.2 5.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button type="button" class="gallery-arrow gallery-next" data-gallery-step="1" aria-label="${escapeHtml(project.title)}，下一张图片">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.8 2.8 11 8l-5.2 5.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <span class="gallery-count" aria-hidden="true">1 / ${images.length}</span>`
      : '';
    const music = project.music
      ? `<div class="music">
          <p class="music-note">${escapeHtml(project.music.note)}</p>
          <a class="music-link" href="${escapeHtml(project.music.href)}"${project.music.href === '#' ? ' data-placeholder="true" aria-disabled="true" title="链接待补充"' : ' target="_blank" rel="noopener noreferrer"'}>${escapeHtml(project.music.label)}</a>
        </div>`
      : '';
    return `<article class="card" data-project="${i}" data-gallery-index="0" aria-hidden="true">
      <div class="figure${hasGallery ? ' has-gallery' : ''}">${figure}${gallery}</div>
      <div class="copy">
        <div class="kicker"><span class="num">${no}</span><span class="rule" aria-hidden="true"></span></div>
        <h2>${escapeHtml(project.title)}</h2>
        <p>${escapeHtml(project.summary)}</p>
        ${music}
      </div>
    </article>`;
  }).join('');
}

function renderDots() {
  dots.innerHTML = PROJECTS.map((project, i) => {
    const no = String(i + 1).padStart(2, '0');
    return `<button type="button" class="dot" data-i="${i}" aria-label="作品 ${no} ${escapeHtml(project.title)}"></button>`;
  }).join('');
}

function loadGallery(card, requestedIndex = 0) {
  const project = PROJECTS[Number(card.dataset.project)];
  if (!project || !project.images || !project.images.length) return;
  const total = project.images.length;
  const current = ((requestedIndex % total) + total) % total;
  card.dataset.galleryIndex = String(current);
  const photo = card.querySelector('.gallery-photo');
  if (photo) {
    const image = project.images[current];
    if (photo.getAttribute('src') !== image.src) photo.src = image.src;
    photo.alt = image.alt || `${project.title} 第 ${current + 1} 张图片`;
  }
  const count = card.querySelector('.gallery-count');
  if (count) count.textContent = `${current + 1} / ${total}`;
}

function stepGallery(card, step) {
  const project = PROJECTS[Number(card.dataset.project)];
  if (!project || !project.images || project.images.length < 2) return;
  const total = project.images.length;
  const current = Number(card.dataset.galleryIndex) || 0;
  const next = ((current + step) % total + total) % total;
  loadGallery(card, next);
  live.textContent = `${project.title}，第 ${next + 1} 张图片，共 ${total} 张`;
}

function syncViewportHeight(animate) {
  const card = track.querySelectorAll('.card')[index];
  if (!card) return;
  const height = `${card.offsetHeight}px`;
  if (!animate || prefersReduce()) {
    viewport.style.transition = 'none';
    viewport.style.height = height;
    void viewport.offsetWidth;
    viewport.style.transition = '';
    return;
  }
  viewport.style.height = height;
}

function goTo(next, { animate = true, silent = false } = {}) {
  const total = PROJECTS.length;
  const previousIndex = index;
  index = (next + total) % total;
  if (!animate) {
    track.style.transition = 'none';
    viewport.style.transition = 'none';
  }
  track.style.transform = `translate3d(${-index * 100}%,0,0)`;
  syncViewportHeight(animate);
  if (!animate) {
    void track.offsetWidth;
    track.style.transition = '';
    viewport.style.transition = '';
  }
  dots.querySelectorAll('.dot').forEach((dot, i) => {
    const on = i === index;
    dot.classList.toggle('is-on', on);
    if (on) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
  const cards = track.querySelectorAll('.card');
  cards.forEach((card, i) => {
    const on = i === index;
    card.toggleAttribute('aria-hidden', !on);
    card.inert = !on;
  });
  const activeCard = cards[index];
  if (activeCard && panelOpen) loadGallery(activeCard, Number(activeCard.dataset.galleryIndex) || 0);
  if (!silent) {
    live.textContent = `${PROJECTS[index].title}，第 ${index + 1} 个，共 ${total} 个`;
  }
  if (panelOpen && (previousIndex !== index || !activeBtn || activeBtn.dataset.id !== PROJECT_MOON_MAP[index])) {
    syncMoonToProject(index);
  }
}

function relativeBox(el) {
  const a = el.getBoundingClientRect();
  const b = sheet.getBoundingClientRect();
  return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
}

function pointAt(path, len, t) {
  const at = Math.max(0, Math.min(len, len * t));
  return path.getPointAtLength(at);
}

function angleAt(path, len, t) {
  const a = pointAt(path, len, Math.max(0, t - 0.012));
  const b = pointAt(path, len, Math.min(1, t + 0.012));
  return Math.atan2(b.y - a.y, b.x - a.x);
}

function flowerMarkup(x, y, rot, scale) {
  let petals = '';
  for (let k = 0; k < 5; k += 1) {
    petals += `<ellipse cx="0" cy="-7.2" rx="2.05" ry="4.35" transform="rotate(${k * 72})" fill="none" stroke="currentColor" stroke-width="1.15"/>`;
  }
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(1)}) scale(${scale})"><g class="bloom-pop">${petals}<circle r="1.45" fill="currentColor"/></g></g>`;
}

function leafMarkup(x, y, rot, scale) {
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(1)}) scale(${scale})"><g class="bloom-pop"><path d="M0 0 C 10 -7 16 -2 18 1.5 C 11 3.2 5 2.2 0 0 Z" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M1.2 0.2 C 8 -1.2 13 0 16.5 1.2" fill="none" stroke="currentColor" stroke-width="0.7"/></g></g>`;
}

function budMarkup(x, y, rot, scale) {
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(1)}) scale(${scale})"><g class="bloom-pop"><ellipse cx="0" cy="-1" rx="2.5" ry="4.2" fill="none" stroke="currentColor" stroke-width="1.15"/><path d="M0 3.2 V 7" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></g></g>`;
}

function animateStem(path, delay, instant) {
  const len = path.getTotalLength();
  path.style.strokeDasharray = `${len}px`;
  path.style.strokeDashoffset = instant ? '0px' : `${len}px`;
  if (instant) return;

  // 先让虚线状态真正落到首帧，再启动过渡，避免第一次绘制直接跳到终点。
  path.style.transition = 'none';
  void path.getBoundingClientRect();
  path.style.transition = `stroke-dashoffset 880ms cubic-bezier(.4,0,.15,1) ${delay}ms`;
  requestAnimationFrame(() => {
    path.style.strokeDashoffset = '0px';
  });
}

function drawVine(btn, { instant = false } = {}) {
  const w = sheet.clientWidth;
  const moon = relativeBox(btn);
  const anchorBox = relativeBox(anchor);
  // 枝条只需要覆盖月相到锚点之间的稳定区域。卡片展开会改变 sheet 高度，
  // 若把当时的整页高度写进 viewBox，SVG 随后被拉高时枝条就会被纵向拉伸。
  const h = Math.ceil(anchorBox.y + anchorBox.h + 16);
  vine.setAttribute('viewBox', `0 0 ${w} ${h}`);
  vine.setAttribute('preserveAspectRatio', 'none');
  vine.style.height = `${h}px`;
  const sx = moon.x + moon.w / 2;
  const sy = moon.y + moon.h / 2;
  const ex = anchorBox.x + anchorBox.w / 2;
  const ey = anchorBox.y + anchorBox.h;
  const bend = btn.dataset.id === 'waxing-gibbous' ? -26 : btn.dataset.id === 'waning-gibbous' ? 26 : 0;
  const dx = ex - sx;
  const dy = Math.max(ey - sy, 48);
  const c1x = sx + dx * 0.1 + bend;
  const c1y = sy + dy * 0.42;
  const c2x = ex - dx * 0.06 - bend * 0.35;
  const c2y = sy + dy * 0.78;
  const d = `M ${sx.toFixed(2)} ${sy.toFixed(2)} C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${ex.toFixed(2)} ${ey.toFixed(2)}`;

  vine.innerHTML = `<path class="stem stem-main" d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`;
  const main = vine.querySelector('.stem-main');
  const len = main.getTotalLength();
  if (!len) return;

  let blooms = '';
  [0.28, 0.46, 0.64, 0.82].forEach((t, i) => {
    const p = pointAt(main, len, t);
    const ang = angleAt(main, len, t);
    const side = i % 2 === 0 ? 1 : -1;
    const off = 12 + (i % 2) * 3;
    const x = p.x + Math.cos(ang + Math.PI / 2) * off * side;
    const y = p.y + Math.sin(ang + Math.PI / 2) * off * side;
    const rot = (ang * 180) / Math.PI + side * 18;
    if (i === 1) blooms += leafMarkup(x, y, rot, 0.95);
    else if (i === 2) blooms += budMarkup(x, y, rot + 20, 0.92);
    else blooms += flowerMarkup(x, y, rot, i === 3 ? 0.82 : 0.96);
  });

  const fork = pointAt(main, len, 0.52);
  const forkAng = angleAt(main, len, 0.52);
  const branchAng = forkAng + (bend <= 0 ? -1.02 : 1.02);
  const reach = 38;
  const x2 = fork.x + Math.cos(branchAng) * reach;
  const y2 = fork.y + Math.sin(branchAng) * reach;
  const mx = (fork.x + x2) / 2 + Math.cos(branchAng + Math.PI / 2) * 8;
  const my = (fork.y + y2) / 2 + Math.sin(branchAng + Math.PI / 2) * 8;
  const twig = `M ${fork.x.toFixed(2)} ${fork.y.toFixed(2)} Q ${mx.toFixed(2)} ${my.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  blooms += flowerMarkup(x2, y2, (branchAng * 180) / Math.PI + 24, 0.78);

  vine.innerHTML = `<path class="stem stem-main" d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path class="stem stem-twig" d="${twig}" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>${blooms}`;

  const reduce = instant || prefersReduce();
  animateStem(vine.querySelector('.stem-main'), 0, reduce);
  animateStem(vine.querySelector('.stem-twig'), 160, reduce);
  vine.querySelectorAll('.bloom-pop').forEach((el, i) => {
    if (reduce) {
      el.classList.add('shown');
      return;
    }
    el.style.animationDelay = `${220 + i * 120}ms`;
    el.classList.add('anim');
  });
}

function setActiveMoon(btn) {
  orbit.querySelectorAll('.moon').forEach((moon) => {
    const on = moon === btn;
    moon.classList.toggle('is-active', on);
    if (moon.dataset.start != null) moon.setAttribute('aria-expanded', on ? 'true' : 'false');
  });
}

function syncMoonToProject(projectIndex) {
  const moonId = PROJECT_MOON_MAP[projectIndex];
  const btn = [...orbit.querySelectorAll('.moon.is-live')].find((moon) => moon.dataset.id === moonId) || null;
  activeBtn = btn;
  setActiveMoon(btn);
  if (!btn) {
    vine.innerHTML = '';
    return;
  }
  token += 1;
  const mine = token;
  requestAnimationFrame(() => {
    if (mine !== token || !panelOpen || activeBtn !== btn) return;
    drawVine(btn, { instant: prefersReduce() });
  });
}

function openFrom(btn) {
  const project = Number(btn.dataset.start) || 0;
  if (activeBtn === btn && panelOpen && index === project) {
    closePanel();
    return;
  }
  const wasOpen = panelOpen;
  panelOpen = true;
  stage.inert = false;
  stage.classList.add('is-open');
  goTo(project, { animate: wasOpen });
  window.setTimeout(() => {
    if (!panelOpen) return;
    frame.scrollIntoView({ behavior: prefersReduce() ? 'auto' : 'smooth', block: 'nearest' });
  }, prefersReduce() ? 0 : 360);
}

function closePanel() {
  if (!panelOpen) return;
  token += 1;
  const mine = token;
  panelOpen = false;
  activeBtn = null;
  stage.classList.remove('is-open');
  setActiveMoon(null);
  const reduce = prefersReduce();
  vine.querySelectorAll('.stem').forEach((path) => {
    if (reduce) return;
    const len = path.getTotalLength();
    path.style.transition = 'stroke-dashoffset 420ms ease';
    path.style.strokeDashoffset = `${len}`;
  });
  vine.querySelectorAll('.bloom-pop').forEach((el) => {
    el.classList.remove('anim', 'shown');
    el.classList.add('out');
  });
  window.setTimeout(() => {
    if (mine !== token) return;
    stage.inert = true;
    vine.innerHTML = '';
  }, reduce ? 0 : 440);
}

function nudge(btn) {
  btn.classList.remove('is-nudging');
  void btn.offsetWidth;
  btn.classList.add('is-nudging');
}

function bindSwipe() {
  let startX = 0;
  let startY = 0;
  let galleryCard = null;
  viewport.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    const figure = event.target.closest ? event.target.closest('.card .figure') : null;
    galleryCard = figure ? figure.closest('.card') : null;
  }, { passive: true });
  viewport.addEventListener('touchend', (event) => {
    if (!panelOpen) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy)) return;
    if (galleryCard) {
      const project = PROJECTS[Number(galleryCard.dataset.project)];
      if (project && project.images && project.images.length > 1) {
        stepGallery(galleryCard, dx < 0 ? 1 : -1);
        return;
      }
    }
    goTo(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
  viewport.addEventListener('touchcancel', () => { galleryCard = null; }, { passive: true });
}

function init() {
  githubLink.href = GITHUB_URL;
  applyTheme(loadTheme());
  renderMoons();
  layoutMoons();
  lastWidth = orbit.clientWidth;
  renderCards();
  renderDots();
  goTo(0, { animate: false, silent: true });

  orbit.addEventListener('click', (event) => {
    const btn = event.target.closest('.moon');
    if (!btn) return;
    if (btn.dataset.start == null) {
      nudge(btn);
      return;
    }
    openFrom(btn);
  });

  themeToggle.addEventListener('click', () => {
    applyTheme(theme === 'night' ? 'day' : 'night', { persist: true });
  });

  document.getElementById('prev').addEventListener('click', () => goTo(index - 1));
  document.getElementById('next').addEventListener('click', () => goTo(index + 1));
  document.getElementById('fold').addEventListener('click', closePanel);
  track.addEventListener('click', (event) => {
    const placeholder = event.target.closest('.music-link[data-placeholder]');
    if (placeholder) {
      event.preventDefault();
      return;
    }
    const arrow = event.target.closest('.gallery-arrow');
    if (!arrow) return;
    stepGallery(arrow.closest('.card'), Number(arrow.dataset.galleryStep) || 0);
  });
  dots.addEventListener('click', (event) => {
    const dot = event.target.closest('.dot');
    if (!dot) return;
    goTo(Number(dot.dataset.i));
  });

  bindSwipe();

  document.addEventListener('keydown', (event) => {
    if (!panelOpen) return;
    if (event.key === 'ArrowRight') goTo(index + 1);
    if (event.key === 'ArrowLeft') goTo(index - 1);
    if (event.key === 'Escape') closePanel();
  });

  window.addEventListener('resize', () => {
    const w = orbit.clientWidth;
    if (w === lastWidth) return;
    lastWidth = w;
    layoutMoons();
    syncViewportHeight(false);
    if (panelOpen && activeBtn) drawVine(activeBtn, { instant: true });
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncViewportHeight(false));
  }

  orbit.querySelectorAll('.moon').forEach((btn) => {
    btn.addEventListener('animationend', () => btn.classList.remove('is-nudging'));
  });
}

init();
