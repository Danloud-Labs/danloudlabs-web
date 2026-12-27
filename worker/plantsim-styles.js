// =====================================================================================
// Danloud Labs website: My Plant Simulator CSS (cream paper, garden greens, terracotta and wood,
// like the game). Everything is scoped to .ps so the shared dark shell stays as it is.
// =====================================================================================

import { asset } from './site-data.js';

const art = (name) => asset(`apps/plantsim/${name}.webp`);

export const PLANTSIM_CSS = `
@font-face { font-family: "Lilita One"; src: url("${asset('fonts/lilita-one.woff2')}") format("woff2"); font-display: swap; }
.ps { --ink: #4a2a14; --soft: #7b5b42; --paper: #fdf6e6; --paper2: #f6e9cd; --card: #fffdf6; --line: #ead9b8; --green: #3f8f22; --terra: #c4582a; --title: "Lilita One", var(--round);
    background: var(--paper); color: var(--ink); overflow: hidden; font-family: var(--round); }
.ps section { padding: 84px 0; position: relative; }
.ps h1, .ps h2, .ps h3 { font-family: var(--title); font-weight: 400; letter-spacing: 0; text-wrap: balance; }
.ps h2 { font-size: clamp(34px, 4.6vw, 54px); line-height: 1.06; margin: 12px 0 14px; }
.ps h3 { font-size: 22px; line-height: 1.15; }
.ps p { margin: 0; text-wrap: balance; }
.ps .lead { color: var(--soft); font-size: clamp(16.5px, 1.6vw, 19px); max-width: none; }
.ps .eye { display: inline-block; font-size: 13px; font-weight: 800; letter-spacing: .4px; color: #2f6f18; background: #e2f0cd; border: 1px solid #c8e0a8; padding: 6px 14px; border-radius: 999px; }
.ps-head { text-align: center; max-width: 760px; margin: 0 auto 44px; }
.ps .tint { background: var(--paper2); }

/* Buttons: the game's candy buttons */
.ps .btn { min-width: 236px; padding: 15px 24px; border-radius: 18px; font-size: 17px; font-weight: 800; border: 0; }
.ps .btn-go { color: #fff; background: linear-gradient(180deg, #62b534, #3f8f22); box-shadow: 0 5px 0 #2a6614, 0 16px 26px -10px rgba(42, 80, 14, .6); text-shadow: 0 1px 2px rgba(20, 50, 5, .5); }
.ps .btn-wood { color: var(--ink); background: linear-gradient(180deg, #fffaf0, #f6e3bd); box-shadow: 0 5px 0 #c79a5f, 0 16px 26px -10px rgba(74, 42, 20, .5); }
.ps .btn:active { transform: translateY(3px); }
.ps .btn-store .two { text-align: left; line-height: 1.15; } .ps .btn-store small { display: block; font-size: 11.5px; font-weight: 600; }
.ps a:focus-visible, .ps button:focus-visible, .ps summary:focus-visible { outline: 3px solid #2f7fd0; outline-offset: 3px; }

/* Outlined game lettering */
.pop { position: relative; display: block; width: fit-content; margin: 0 auto; line-height: 1.04; }
.pop .o { position: absolute; inset: 0; color: var(--ink); -webkit-text-stroke: .17em var(--ink); stroke-linejoin: round; text-shadow: 0 .07em 0 #2c1608; }
.pop .f { position: relative; display: block; background: var(--g); -webkit-background-clip: text; background-clip: text; color: transparent; }

/* Hero */
.ps .ps-hero { padding: 22px 0 0; text-align: center; background: linear-gradient(180deg, #7cc6f8, #b8e6fd 58%); }
.ps-garden { position: absolute; left: 0; right: 0; bottom: 0; height: clamp(400px, 45vw, 660px); background: url("${art('scene/garden')}") center bottom / auto 100% repeat-x; -webkit-mask-image: linear-gradient(180deg, transparent, #000 16%); mask-image: linear-gradient(180deg, transparent, #000 16%); }
.ps-hero .wrap { position: relative; }
.ps-logo { width: min(244px, 54vw); height: auto; margin: 0 auto 8px; filter: drop-shadow(0 14px 18px rgba(40, 60, 20, .3)); }
.ps-hero h1 { font-size: clamp(44px, 7vw, 88px); }
.ps-hero h1 .pop:first-child { font-size: .56em; margin-bottom: .16em; }
.ps-hero .copy { max-width: 640px; margin: 24px auto 0; padding: 20px 28px 22px; border-radius: 24px; background: rgba(255, 252, 242, .9); box-shadow: 0 18px 40px -18px rgba(50, 60, 20, .5); }
.ps-hero .copy .lead { color: var(--ink); }
.ps-hero .copy small { display: block; margin-top: 8px; color: var(--soft); font-size: 14px; font-weight: 700; }
.ps .cta-row { margin-top: 24px; gap: 16px; }
.ps-row { --u: min(.031vw, .46px); display: flex; justify-content: center; align-items: flex-end; gap: clamp(2px, .5vw, 8px); padding: 44px 0 26px; }
.ps-row span { flex: none; width: calc(268 * var(--u)); display: flex; justify-content: center; }
.ps-row img { flex: none; max-width: none; width: calc(var(--w) * var(--u)); height: auto; filter: drop-shadow(0 9px 6px rgba(40, 50, 10, .38)); transform-origin: 50% 100%; animation: ps-sway 5.5s ease-in-out infinite alternate; }
.ps-row span:nth-child(even) img { animation-delay: -2.6s; }
@keyframes ps-sway { from { transform: rotate(-1.3deg); } to { transform: rotate(1.3deg); } }
.ps-fly { position: absolute; width: 46px; animation: ps-fly 7s ease-in-out infinite alternate; }
.ps-fly.a { left: 13%; top: 200px; } .ps-fly.b { right: 13%; top: 200px; animation-delay: -3.5s; }
.ps-fly.b img { transform: scaleX(-1); }
@keyframes ps-fly { from { transform: translate(0, 0) rotate(-8deg); } to { transform: translate(18px, -34px) rotate(10deg); } }

/* Wooden plank with the numbers */
.ps .ps-plank { padding: 0; z-index: 2; background: linear-gradient(180deg, #b97a45, #96592c); border-top: 4px solid #d79a63; border-bottom: 5px solid #6d3d1b; box-shadow: 0 14px 26px -14px rgba(74, 42, 20, .7); }
.ps-plank .wrap { display: grid; grid-template-columns: repeat(4, 1fr); }
.ps-plank div div { text-align: center; padding: 20px 10px; color: #fff3d8; }
.ps-plank div div + div { border-left: 2px solid rgba(74, 42, 20, .35); }
.ps-plank b { display: block; font: 400 clamp(28px, 3.4vw, 40px)/1.05 var(--title); color: #fff; text-shadow: 0 2px 0 #5b3216; }
.ps-plank span { font-size: 14.5px; font-weight: 700; }

/* Seed to bloom */
.ps-tabs { display: grid; grid-template-columns: repeat(6, 1fr); grid-auto-rows: 1fr; gap: 12px; margin-bottom: 18px; }
.ps button { font: inherit; color: inherit; cursor: pointer; }
.ps-tabs button { padding: 13px 6px; border-radius: 16px; font-weight: 800; font-size: 15.5px; background: var(--card); border: 2px solid var(--line); transition: background .2s, border-color .2s; }
.ps-tabs button:hover { border-color: #b7d68f; }
.ps-tabs button.on { background: #e2f0cd; border-color: #62a83a; color: #2f6f18; }
.ps-grow { display: grid; grid-template-columns: 1fr 1fr; border-radius: 30px; overflow: hidden; background: var(--card); border: 2px solid var(--line); box-shadow: 0 26px 50px -30px rgba(74, 42, 20, .55); }
.ps-pot { position: relative; height: 480px; background: radial-gradient(circle at 50% 46%, #fffbe9, #e6f2d2 72%); }
.ps-pot::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 62px; background: linear-gradient(180deg, #d79a63, #b97a45 26%, #a5683a); border-top: 3px solid #e9b984; }
.ps-pot img { position: absolute; z-index: 1; left: 0; right: 0; bottom: 34px; margin: 0 auto; width: 88%; height: 400px; object-fit: contain; object-position: 50% 100%; opacity: 0; transition: opacity .45s; filter: drop-shadow(0 8px 6px rgba(74, 42, 20, .35)); }
.ps-pot img.on { opacity: 1; }
.ps-info { padding: 44px; display: flex; flex-direction: column; justify-content: center; }
.ps-info h3 { font-size: 38px; }
.ps-info .sci { font-style: italic; color: var(--soft); font-size: 17px; margin-top: 4px; }
.ps-info .fact { margin: 18px 0 26px; font-size: 17px; }
.ps-steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.ps-steps button { position: relative; padding: 42px 2px 10px; border-radius: 14px; background: var(--paper); border: 2px solid var(--line); font-size: 13.5px; font-weight: 800; }
.ps-steps button::before { content: attr(data-n); position: absolute; left: 50%; top: 9px; width: 28px; height: 28px; margin-left: -14px; border-radius: 50%; background: var(--paper2); display: grid; place-items: center; font: 400 15px var(--title); }
.ps-steps button.on { background: #e2f0cd; border-color: #62a83a; color: #2f6f18; }
.ps-steps button.on::before { background: #4d9d2b; color: #fff; }

/* Care: three cards, the phone, three cards */
.ps .phone { padding: 10px; border-radius: 48px; background: linear-gradient(135deg, #8a5a34, #5b3719 45%, #a06c40); border: 0; box-shadow: 0 0 0 3px #3a200e, 0 34px 50px -20px rgba(74, 42, 20, .65); }
.ps .phone img { border-radius: 39px; }
.ps-care { display: grid; grid-template-columns: 1fr 300px 1fr; gap: 28px; align-items: stretch; }
.ps-care .col { display: grid; grid-template-rows: repeat(3, 1fr); gap: 16px; }
.ps-card { background: var(--card); border: 2px solid var(--line); border-radius: 24px; padding: 22px; }
.ps-care .ps-card { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.ps-card img.ic { width: 58px; height: 58px; object-fit: contain; margin-bottom: 10px; }
.ps-card p { color: var(--soft); font-size: 15.5px; margin-top: 6px; }

/* Day and night */
.ps-sky { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
.ps-scene { position: relative; aspect-ratio: 1290 / 1594; border-radius: 30px; overflow: hidden; border: 8px solid #96592c; box-shadow: 0 0 0 3px #5b3216, 0 34px 50px -24px rgba(74, 42, 20, .7); background: #cfe6e6; }
.ps-scene .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 1s; }
.ps-scene .bg.on { opacity: 1; }
.ps-scene .pl { position: absolute; width: calc(var(--w) * var(--s) * 1%); left: calc(var(--x) * 1%); bottom: calc(100% - var(--y) * 1%); transform: translateX(-50%); transition: filter 1s; filter: drop-shadow(0 4px 3px rgba(40, 25, 10, .35)); }
.ps-scene[data-time="night"] .pl { filter: brightness(.66) saturate(.85) hue-rotate(8deg); }
.ps-scene[data-time="sunset"] .pl { filter: brightness(.94) sepia(.22); }
.ps-scene[data-time="sunrise"] .pl { filter: brightness(1.02) sepia(.1); }
.ps-times { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 28px; }
.ps-times button { padding: 13px 4px; border-radius: 16px; font-weight: 800; font-size: 15.5px; background: var(--card); border: 2px solid var(--line); }
.ps-times button.on { background: #ffedc2; border-color: #e6a52c; color: #7a4a00; }

/* Homes, plants, produce */
.ps-homes { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.ps-homes figure { display: flex; flex-direction: column; align-items: center; text-align: center; background: var(--card); border: 2px solid var(--line); border-radius: 22px; padding: 16px 10px 14px; transition: transform .25s; }
.ps-homes figure:hover { transform: translateY(-5px); }
.ps-homes img { width: 100%; aspect-ratio: 1; object-fit: contain; }
.ps-homes figcaption { font-weight: 800; font-size: 15px; line-height: 1.25; margin-top: 8px; }
.ps-farm { display: grid; grid-template-columns: 1fr 300px; gap: 64px; align-items: center; }
.ps-farm .phone, .ps-care .phone { width: 300px; align-self: center; }
.ps-produce { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; gap: 12px; margin-top: 30px; }
.ps-produce div { background: var(--card); border: 2px solid var(--line); border-radius: 20px; padding: 14px 6px 12px; text-align: center; font-weight: 800; font-size: 14.5px; }
.ps-produce img { width: 64px; height: 64px; object-fit: contain; margin: 0 auto 6px; }
.ps-wall { display: grid; grid-template-columns: repeat(8, 1fr); gap: 22px 12px; }
.ps-wall figure { text-align: center; }
.ps-wall img { width: 100%; aspect-ratio: 1; object-fit: contain; filter: drop-shadow(0 6px 5px rgba(74, 42, 20, .22)); }
.ps-wall figcaption { font-weight: 700; font-size: 14px; line-height: 1.25; margin-top: 4px; }
.ps-four { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.ps-four .ps-card { text-align: center; }
.ps-four img.ic { margin: 0 auto 10px; }

/* Store cards */
.ps-shots { display: flex; gap: 16px; overflow-x: auto; padding: 6px 20px 20px; scroll-snap-type: x proximity; scroll-padding: 20px; scrollbar-color: #c79a5f transparent; }
.ps-shots button { flex: none; width: 262px; padding: 0; border: 0; background: none; border-radius: 26px; scroll-snap-align: start; cursor: zoom-in; }
.ps-shots button:first-child { margin-left: auto; } .ps-shots button:last-child { margin-right: auto; }
.ps-shots img { width: 100%; height: auto; border-radius: 26px; box-shadow: 0 14px 24px -14px rgba(74, 42, 20, .6); }

/* Questions */
.ps-faq { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: start; }
.ps-faq details { background: var(--card); border: 2px solid var(--line); border-radius: 20px; }
.ps-faq summary { display: flex; align-items: center; justify-content: space-between; gap: 14px; list-style: none; cursor: pointer; padding: 18px 20px; font-weight: 800; font-size: 17px; }
.ps-faq summary::-webkit-details-marker { display: none; }
.ps-faq summary::after { content: "+"; flex: none; font: 400 26px/1 var(--title); color: var(--green); }
.ps-faq details[open] summary::after { content: "–"; }
.ps-faq details p { padding: 0 20px 20px; color: var(--soft); }
.ps-faq a { color: #2f6f18; font-weight: 700; }

/* Closing garden */
.ps .ps-end { padding: 70px 0 300px; text-align: center; background: linear-gradient(180deg, #f0925a, #f7b56f 50%); }
.ps-end .ps-garden { height: 420px; background-image: url("${art('scene/garden-sunset')}"); }
.ps-end .wrap { position: relative; }
.ps-end h2 { font-size: clamp(38px, 6vw, 72px); }
.ps-end p { font-weight: 700; font-size: 18px; color: var(--ink); margin-top: 18px; }
body:has(.ps) footer { margin-top: 0; }

@media (max-width: 1020px) {
    .ps-care { grid-template-columns: 1fr 1fr; gap: 16px; }
    .ps-care .ps-card { justify-content: flex-start; }
    .ps-care .phone { grid-column: 1 / -1; grid-row: 1; justify-self: center; margin-bottom: 20px; }
    .ps-wall { grid-template-columns: repeat(6, 1fr); }
    .ps-four { grid-template-columns: 1fr 1fr; }
    .ps-farm { gap: 36px; }
    .ps-sky { gap: 32px; }
    .ps-info { padding: 30px 26px; }
}
@media (max-width: 820px) {
    .ps section { padding: 60px 0; }
    .ps-head { margin-bottom: 30px; }
    .ps-tabs { grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .ps-grow, .ps-sky, .ps-farm, .ps-faq { grid-template-columns: 1fr; }
    .ps-pot { height: 380px; } .ps-pot img { height: 310px; }
    .ps-farm .phone { justify-self: center; }
    .ps-sky > div:first-child, .ps-farm > div:first-child { text-align: center; }
    .ps-homes { grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .ps-homes figure:last-child { grid-column: 2; }
    .ps-wall { grid-template-columns: repeat(4, 1fr); }
    .ps-row { --u: .046vw; padding-top: 70px; }
    .ps-row .x1 { display: none; }
    .ps-fly.a { left: 5%; top: 120px; } .ps-fly.b { right: 5%; top: 120px; }
}
@media (max-width: 560px) {
    .ps-plank .wrap { grid-template-columns: 1fr 1fr; }
    .ps-plank div div:nth-child(3) { border-left: 0; }
    .ps-plank div div:nth-child(n + 3) { border-top: 2px solid rgba(74, 42, 20, .35); }
    .ps-row .x2 { display: none; }
    .ps-row { --u: .062vw; }
    .ps-info { padding: 26px 16px; text-align: center; }
    .ps-steps { gap: 5px; } .ps-steps button { font-size: 12.5px; border-radius: 12px; }
    .ps-homes { grid-template-columns: 1fr 1fr; }
    .ps-homes figure:last-child { grid-column: 1 / -1; } .ps-homes figure:last-child img { width: 50%; }
    .ps-times { gap: 6px; } .ps-times button { font-size: 14px; }
    .ps-care .ps-card { padding: 18px 10px; } .ps-care h3 { font-size: 19px; } .ps-care p { font-size: 14.5px; }
    .ps-four .ps-card { padding: 20px 12px; }
    .ps-wall { grid-template-columns: repeat(3, 1fr); }
    .ps .btn { width: 100%; }
    .ps .ps-end { padding-bottom: 260px; } .ps-end .ps-garden { height: 340px; }
}
@media (prefers-reduced-motion: reduce) { .ps-row img, .ps-fly { animation: none; } .ps-pot img, .ps-scene .bg, .ps-scene .pl { transition: none; } }
`;
