// =====================================================================================
// Danloud Labs website: the WarDecks: Leagues page as views (/ios/wardecks).
// The page opens on a compact Overview: the game's six Campaign heroes take turns in a
// spotlight over their battlefields (slow zoom, crossfade, a tilt that follows the
// pointer), the numbers count up, and every tab waits as a tile. Each tab is its own view
// (#modes, #campaign…): the bar switches views with a zoom-and-fade instead of scrolling
// one long page, and the address keeps the view so links and Back work.
// Everything animates on transform and opacity only, pauses when the tab is hidden and
// stops with "reduce motion".
// =====================================================================================

import { esc } from './site-layout.js';

// The six Campaign heroes (fighter art) and the battlefield behind each one.
const STAGE = [
    ['red-pyromaniac', 'Ignis', 'Pyromaniac', 'Crimson Vanguard', '#e5484d', 'volcanic'],
    ['blue-knight', 'Gideon', 'Knight', 'Azure Order', '#3f8cff', 'castle'],
    ['green-archer', 'Lyra', 'Archer', 'Verdant League', '#3ccf6e', 'woods'],
    ['yellow-whitemage', 'Elara', 'White Mage', 'Solar Citadel', '#f5c542', 'field'],
    ['orange-crusader', 'Theodric', 'Crusader', 'Amber Dominion', '#ff9838', 'autumnforest'],
    ['black-tactician', 'Seraphina', 'Tactician', 'Obsidian Shadow', '#b48cff', 'throneroom'],
];

/** The tiles on the Overview, one per view. [view, title, line, image path] */
const TILES = [
    ['trailer', 'Trailer', 'Six kingdoms, 48 fighters, one deck in your hands.', 'trailer-poster'],
    ['campaign', 'Campaign', 'Six heroes, six stories, a warband to recruit.', 'campaign/region-theodric'],
    ['power-duels', 'Power Duels', 'Every round charges something.', 'screens/power-splash'],
    ['fighters', 'Fighters', 'Forty-eight, each with their own powers.', 'fighters/black-blackmage-power'],
    ['modes', 'Modes', 'Pass & Play, vs CPU and online duels.', 'screens/battle-mode'],
    ['rules', 'Rules', 'Traditional War or Power Duels.', 'rules/powerduels'],
    ['roles', 'Roles', 'Eight classes, eight ways to win.', 'roles/crusader'],
    ['factions', 'Kingdoms', 'Six banners to fight under.', 'crests/red'],
    ['battlefields', 'Battlefields', 'Twelve arenas and four card decks.', 'battlefields/cristalcave'],
    ['screens', 'Screenshots', 'iPhone, iPad, iPhone Duo and videos.', 'screens/war-clash'],
];

export function overviewView(img, { stats, primaryButton, appStore }) {
    const slides = STAGE.map(([key, name, role, kingdom, color, field], i) => `
            <figure class="wv-slide${i ? '' : ' on'}" style="--fc:${color}" data-i="${i}">
                <img class="wv-field" src="${img(`battlefields/${field}`)}" alt="" ${i ? 'loading="lazy"' : ''}>
                <img class="wv-hero" src="${img(`fighters/${key}-power`)}" alt="${esc(`${name}, ${role}`)}" ${i ? 'loading="lazy"' : ''}>
                <figcaption><small>${esc(kingdom)}</small><b>${esc(name)}</b><span>${esc(role)}</span></figcaption>
            </figure>`).join('');
    const dots = STAGE.map(([, name], i) => `<button type="button" aria-label="${esc(name)}" data-i="${i}"${i ? '' : ' class="on"'}></button>`).join('');
    const tiles = TILES.map(([view, title, line, path], i) => `
            <a class="wv-tile reveal" href="#${view}" style="--d:${i * 40}ms">
                <img src="${img(path)}" alt="" loading="lazy">
                <span><b>${esc(title)}</b><small>${esc(line)}</small></span>
            </a>`).join('');
    return `
<section class="wd-view wv-overview" id="overview" data-view="overview">
    <div class="wrap wv-hero-wrap">
        <div class="wv-copy">
            <img class="game-logo" src="${img('logo')}" alt="WarDecks: Leagues">
            <h1>A deck of cards. <span class="hot">An army at war.</span></h1>
            <p class="lead">The classic card game of War, reborn as a medieval battle. 48 fighters, six kingdoms, and powers that charge as every round is won and lost.</p>
            <div class="badges"><span class="hot">${appStore ? 'Out now' : 'Public beta'}</span><span>iPhone &amp; iPad</span><span>Online</span><span>Pass &amp; Play</span><span>vs CPU</span></div>
            <div class="cta-row">${primaryButton}<a class="btn btn-ghost" href="#trailer">Watch the trailer</a></div>
        </div>
        <div class="wv-stage" id="wv-stage" aria-roledescription="carousel" aria-label="Campaign heroes">
            <div class="wv-tilt">${slides}</div>
            <div class="wv-dots">${dots}</div>
        </div>
    </div>
    <div class="wrap">
        <div class="p-stats wv-stats">${stats.map(([n, t]) => `<div><b data-count="${n}">${n}</b><span>${t}</span></div>`).join('')}</div>
        <div class="wv-tiles">${tiles}</div>
    </div>
</section>`;
}

export const VIEWS_CSS = `
/* Views: one at a time */
.wd-view { padding-top: 26px; }
.wd-view[hidden] { display: none; }
.wd-view.entering { animation: wvIn .5s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes wvIn { from { opacity: 0; transform: scale(.975) translateY(10px); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }
.wd .wd-nav { top: 62px; }
.wd .wd-nav a.home { color: var(--fg); }
.wd .wd-nav a.home svg { width: 14px; height: 14px; vertical-align: -2px; margin-right: 4px; }
.wd-viewfoot { display: flex; justify-content: space-between; gap: 10px; margin-top: 34px; padding-top: 18px; border-top: 1px solid var(--line); }
.wd-viewfoot a { text-decoration: none; color: var(--muted); font-size: 14px; font-weight: 600; padding: 9px 14px; border-radius: 12px; border: 1px solid var(--line2); transition: .2s; }
.wd-viewfoot a:hover { color: var(--fg); border-color: color-mix(in srgb, var(--c) 50%, var(--line2)); transform: translateY(-2px); }
.wd-viewfoot a b { color: var(--gold); }

/* Overview: compact hero */
.wv-overview { padding-top: 8px; }
.wv-hero-wrap { display: grid; grid-template-columns: 1fr minmax(320px, 470px); gap: 36px; align-items: center; }
.wv-copy h1 { font-size: clamp(30px, 4.4vw, 50px); line-height: 1.04; margin: 12px 0 0; }
.wv-copy .game-logo { max-width: min(360px, 80%); height: auto; animation: wvLogo 1s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes wvLogo { from { opacity: 0; transform: scale(1.15); filter: blur(8px) brightness(2); } to { opacity: 1; transform: none; filter: none; } }
.wv-copy .lead { margin-top: 12px; }
.wv-copy .badges { margin-top: 16px; }
.wv-copy .cta-row { margin-top: 20px; justify-content: flex-start; }

.wv-stage { position: relative; perspective: 1100px; }
.wv-tilt { position: relative; aspect-ratio: 4 / 4.6; border-radius: 28px; transform-style: preserve-3d; transition: transform .25s ease-out; will-change: transform; }
.wv-slide { --fc: var(--c); position: absolute; inset: 0; margin: 0; border-radius: 28px; overflow: hidden; border: 1px solid color-mix(in srgb, var(--fc) 50%, rgba(255, 255, 255, .12)); box-shadow: 0 40px 90px -40px color-mix(in srgb, var(--fc) 85%, transparent); opacity: 0; transition: opacity .9s ease; background: #08070c; }
.wv-slide.on { opacity: 1; z-index: 1; }
.wv-field { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .55; transform: scale(1.18); }
.wv-slide.on .wv-field { animation: wvKen 7s ease-out both; }
@keyframes wvKen { from { transform: scale(1.35) translate(2%, 2%); } to { transform: scale(1.12) translate(-1%, -1%); } }
.wv-slide::after { content: ""; position: absolute; inset: 0; background: radial-gradient(70% 60% at 50% 45%, color-mix(in srgb, var(--fc) 30%, transparent), transparent 70%), linear-gradient(180deg, transparent 50%, rgba(6, 5, 10, .92)); pointer-events: none; }
.wv-hero { position: absolute; left: 0; right: 0; bottom: 0; margin: auto; height: 96%; width: 100%; object-fit: contain; object-position: bottom; z-index: 1; filter: drop-shadow(0 0 30px color-mix(in srgb, var(--fc) 60%, transparent)); transform: translateZ(40px); }
.wv-slide.on .wv-hero { animation: wvHero 7s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes wvHero { 0% { opacity: 0; transform: translateX(8%) scale(1.12); } 12% { opacity: 1; } 100% { transform: translateX(0) scale(1); } }
.wv-slide figcaption { position: absolute; left: 20px; bottom: 18px; z-index: 2; }
.wv-slide figcaption small { display: block; font-size: 11px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: var(--fc); }
.wv-slide figcaption b { display: block; font-family: Georgia, "Times New Roman", serif; font-size: 34px; line-height: 1.05; }
.wv-slide figcaption span { color: var(--muted); font-size: 14px; }
.wv-slide.on figcaption { animation: wvCap .8s .25s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes wvCap { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.wv-dots { display: flex; justify-content: center; gap: 8px; margin-top: 14px; }
.wv-dots button { width: 9px; height: 9px; padding: 0; border-radius: 9px; border: 0; background: rgba(255, 255, 255, .22); cursor: pointer; transition: width .35s, background .35s; }
.wv-dots button.on { width: 28px; background: linear-gradient(90deg, var(--gold), var(--c)); }

.wd .wv-stats { margin-top: 26px; }
.wv-tiles { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-top: 18px; }
.wv-tile { position: relative; display: block; aspect-ratio: 4 / 3.3; border-radius: 20px; overflow: hidden; border: 1px solid var(--line); text-decoration: none; color: var(--fg); background: #0b0910; transition-delay: var(--d); }
.wv-tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; opacity: .7; transition: transform .7s cubic-bezier(.2, .8, .2, 1), opacity .4s; }
.wv-tile::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 30%, rgba(6, 5, 10, .95)); }
.wv-tile span { position: absolute; left: 14px; right: 14px; bottom: 12px; z-index: 1; }
.wv-tile b { display: block; font-size: 17px; }
.wv-tile small { display: block; font-size: 12.5px; color: var(--muted); line-height: 1.35; margin-top: 2px; }
.wv-tile:hover { border-color: color-mix(in srgb, var(--c) 60%, transparent); box-shadow: 0 22px 46px -24px var(--c); }
.wv-tile:hover img { transform: scale(1.12); opacity: .95; }

/* Lightbox zoom */
.wd ~ .lb.open img, .lb.open img { animation: wvZoom .35s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes wvZoom { from { opacity: 0; transform: scale(.88); } to { opacity: 1; transform: none; } }

@media (max-width: 980px) {
    .wv-hero-wrap { grid-template-columns: 1fr; gap: 22px; }
    .wv-stage { max-width: 420px; margin: 0 auto; width: 100%; }
    .wv-tiles { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 640px) {
    .wv-tiles { grid-template-columns: repeat(2, 1fr); }
    .wv-tilt { aspect-ratio: 4 / 4.4; }
    .wv-slide figcaption b { font-size: 28px; }
}
@media (prefers-reduced-motion: reduce) {
    .wd-view.entering, .wv-slide.on .wv-field, .wv-slide.on .wv-hero, .wv-slide.on figcaption, .wv-copy .game-logo { animation: none; }
}
`;

export const VIEWS_SCRIPT = `<script>
document.addEventListener('DOMContentLoaded', () => {
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const views = [...document.querySelectorAll('.wd-view')];
    const ids = views.map((v) => v.id);
    const nav = document.querySelector('.wd-nav');
    const links = [...nav.querySelectorAll('a')];
    let current = null;

    // Previous / next view at the foot of each view.
    const label = (id) => (links.find((a) => a.hash === '#' + id) || {}).textContent || id;
    views.forEach((v, k) => {
        if (v.id === 'overview') return;
        const prev = ids[k - 1], next = ids[k + 1];
        const foot = document.createElement('div');
        foot.className = 'wrap wd-viewfoot';
        foot.innerHTML = '<a href="#' + prev + '">&larr; <b>' + label(prev) + '</b></a>' + (next ? '<a href="#' + next + '"><b>' + label(next) + '</b> &rarr;</a>' : '<a href="#overview"><b>Overview</b> &rarr;</a>');
        v.appendChild(foot);
    });

    const reveal = (view) => view.querySelectorAll('.reveal').forEach((r) => r.classList.add('in'));
    const show = (id, scroll) => {
        if (!ids.includes(id)) id = 'overview';
        if (id === current) return;
        const next = document.getElementById(id);
        const swap = () => {
            views.forEach((v) => { v.hidden = v !== next; v.classList.remove('entering'); });
            if (!reduce) { void next.offsetWidth; next.classList.add('entering'); }
            setTimeout(() => reveal(next), 60);
            document.querySelectorAll('.wd video').forEach((v) => { if (!next.contains(v)) v.pause(); });
        };
        current = id;
        swap();
        links.forEach((a) => {
            const on = a.hash === '#' + id; a.classList.toggle('on', on);
            if (on) a.parentElement.scrollTo({ left: a.offsetLeft - (a.parentElement.clientWidth - a.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
        });
        // A new view starts at its top.
        if (scroll) window.scrollTo({ top: 0, behavior: 'auto' });
        document.dispatchEvent(new CustomEvent('wd:view', { detail: id }));
    };
    window.addEventListener('hashchange', () => show(location.hash.slice(1), true));
    show(location.hash.slice(1), false);

    // Overview: the hero spotlight.
    const stage = document.getElementById('wv-stage');
    if (stage) {
        const slides = [...stage.querySelectorAll('.wv-slide')];
        const dots = [...stage.querySelectorAll('.wv-dots button')];
        const tilt = stage.querySelector('.wv-tilt');
        let i = 0, timer = null;
        const go = (n) => {
            i = (n + slides.length) % slides.length;
            slides.forEach((s, k) => s.classList.toggle('on', k === i));
            dots.forEach((d, k) => d.classList.toggle('on', k === i));
        };
        const run = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => { if (!document.hidden && current === 'overview') go(i + 1); }, 6000); };
        dots.forEach((d) => d.addEventListener('click', () => { go(+d.dataset.i); run(); }));
        run();
        if (!reduce && window.matchMedia('(pointer: fine)').matches) {
            let raf = 0;
            stage.addEventListener('pointermove', (e) => {
                const r = stage.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
                cancelAnimationFrame(raf);
                raf = requestAnimationFrame(() => { tilt.style.transform = 'rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 8) + 'deg)'; });
            });
            stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
        }
        // Swipe on touch screens.
        let sx = null;
        stage.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
        stage.addEventListener('touchend', (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); run(); } sx = null; });
    }

    // Numbers count up the first time the Overview shows.
    const counted = new WeakSet();
    const count = () => {
        if (reduce) return;
        document.querySelectorAll('[data-count]').forEach((b) => {
            if (counted.has(b)) return; counted.add(b);
            const end = +b.dataset.count, t0 = performance.now();
            const step = (t) => { const k = Math.min(1, (t - t0) / 900); b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
            requestAnimationFrame(step);
        });
    };
    if (current === 'overview') count();
    document.addEventListener('wd:view', (e) => { if (e.detail === 'overview') count(); });
});
</script>`;
