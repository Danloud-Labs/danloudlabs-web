// =====================================================================================
// Danloud Labs website: Zombie Zone CSS (night street, ink outlines, slime green and moon yellow,
// like the game). Everything is scoped to .zz so the shared shell stays as it is.
// The lettering is Open Sans ExtraBold Italic, the one the game uses (SIL OFL).
// =====================================================================================

import { asset } from './site-data.js';

export const ZOMBIEZONE_CSS = `
@font-face { font-family: "ZZ"; src: url("${asset('fonts/open-sans-800-italic.woff2')}") format("woff2"); font-weight: 800; font-style: italic; font-display: swap; }
.zz { --ink: #0b0813; --night: #14101f; --night2: #1d1730; --text: #f3eefb; --soft: #b9afd0; --slime: #a6f03c; --moon: #ffe14d; --comic: "ZZ", var(--round, system-ui), sans-serif;
    background: var(--night); color: var(--text); overflow: hidden; }
.zz section { padding: 96px 0; position: relative; }
.zz h1, .zz h2, .zz h3 { font-family: var(--comic); font-weight: 800; font-style: italic; letter-spacing: -.01em; text-wrap: balance; margin: 0; }
.zz h1, .zz h2 { color: var(--moon); -webkit-text-stroke: .16em var(--ink); paint-order: stroke fill; line-height: 1.02; }
.zz h1 { font-size: clamp(38px, 6vw, 76px); }
.zz h2 { font-size: clamp(34px, 4.6vw, 58px); margin-bottom: 18px; }
.zz p { margin: 0; }
.zz .lead { color: var(--soft); font-size: clamp(17px, 1.6vw, 20px); line-height: 1.5; max-width: 38em; }
.zz a:focus-visible, .zz button:focus-visible, .zz-lb button:focus-visible { outline: 3px solid var(--moon); outline-offset: 3px; }

/* The game's slanted menu bars */
.zz .btn { position: relative; isolation: isolate; background: none; border: 0; border-radius: 0; box-shadow: none; padding: 17px 34px; font-family: var(--comic); font-style: italic; font-weight: 800; font-size: 18px; }
.zz .btn::before { content: ""; position: absolute; inset: 0; z-index: -1; transform: skewX(-14deg); border: 3px solid var(--ink); box-shadow: 6px 6px 0 var(--ink); transition: transform .15s; }
.zz .btn:hover::before { transform: skewX(-14deg) translate(-2px, -2px); }
.zz .zz-go { color: var(--ink); } .zz .zz-go::before { background: var(--moon); }
.zz .zz-alt { color: #fff; } .zz .zz-alt::before { background: #2f2450; }
.zz .cta-row { display: flex; flex-wrap: wrap; gap: 20px 28px; margin-top: 34px; }

/* Cover */
.zz .zz-hero { padding: 0 0 72px; background: var(--ink); text-align: center; }
.zz-hero .cover { display: block; width: 100%; height: clamp(400px, 56vw, 860px); object-fit: cover; object-position: 50% 20%; -webkit-mask-image: linear-gradient(#000 68%, transparent); mask-image: linear-gradient(#000 68%, transparent); }
.zz-hero .wrap { position: relative; margin-top: clamp(-330px, -21vw, -130px); display: flex; flex-direction: column; align-items: center; }
.zz-logo { width: clamp(230px, 34vw, 500px); height: auto; filter: drop-shadow(0 18px 30px rgba(0,0,0,.7)); }
.zz .tag { margin: 10px 0 26px; font-family: var(--comic); font-style: italic; font-weight: 800; font-size: 17px; color: var(--ink); background: var(--slime); padding: 7px 22px 8px; transform: skewX(-14deg); border: 3px solid var(--ink); outline: 2px solid var(--slime); }
.zz-hero .lead { margin-top: 20px; } .zz-hero .cta-row { justify-content: center; }

/* Heroes: one comic panel each */
.zz-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 40px; }
.zz-cards article { position: relative; background: var(--ink); border: 4px solid var(--ink); outline: 3px solid var(--c); display: flex; flex-direction: column; overflow: hidden; }
.zz-cards img { width: 100%; height: auto; aspect-ratio: 5 / 4; object-fit: cover; transition: transform .5s; }
.zz-cards article:hover img { transform: scale(1.03); }
.zz-cards .txt { position: relative; margin-top: -74px; padding: 0 30px 30px; background: linear-gradient(transparent, var(--ink) 74px); flex: 1; }
.zz-cards h3 { font-size: clamp(44px, 5vw, 66px); line-height: 1; color: var(--c); -webkit-text-stroke: .15em var(--ink); paint-order: stroke fill; }
.zz-cards .line { font-family: var(--comic); font-style: italic; font-weight: 800; font-size: 20px; margin: 6px 0 10px; }
.zz-cards p { color: var(--soft); line-height: 1.5; } .zz-cards .line { color: #fff; }
.zz ul { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 10px; }
.zz li { position: relative; padding-left: 28px; line-height: 1.4; }
.zz li::before { content: ""; position: absolute; left: 0; top: .36em; width: 15px; height: 11px; background: var(--c, var(--slime)); transform: skewX(-14deg); }

/* The main theme: a button in the corner; while it plays only the moving bars stay */
.zz-song { position: fixed; right: 20px; bottom: 20px; z-index: 60; display: inline-flex; align-items: center; gap: 12px; padding: 13px 16px; border: 3px solid var(--ink); background: #2f2450; color: #fff; font-family: var(--comic); font-style: italic; font-weight: 800; font-size: 16px; cursor: pointer; }
.zz-song:hover { background: #3d2f68; }
.zz-song:focus-visible { outline: 3px solid var(--moon); }
.zz-song.on span { display: none; }
.bars { display: inline-flex; align-items: flex-end; gap: 3px; width: 25px; height: 22px; }
.bars b { flex: 1; height: 100%; background: var(--slime, #a6f03c); transform: scaleY(.25); transform-origin: bottom; }
.bars b:nth-child(2) { transform: scaleY(.7); } .bars b:nth-child(3) { transform: scaleY(.45); }
.zz-song.on .bars b { animation: zz-bar .7s ease-in-out infinite alternate; }
.zz-song.on .bars b:nth-child(2) { animation-duration: .5s; } .zz-song.on .bars b:nth-child(3) { animation-duration: .85s; } .zz-song.on .bars b:nth-child(4) { animation-duration: .6s; }
@keyframes zz-bar { from { transform: scaleY(.2); } to { transform: scaleY(1); } }

/* The street: neighbors wave on the sidewalk, zombies walk on the road. Drawings of the game */
.zz .zz-street { padding: 96px 0 0; background: linear-gradient(var(--night), #1d2440); }
.spr { display: block; flex: none; --k: .82; width: calc(var(--w) * var(--k) * 1px); height: calc(var(--h) * var(--k) * 1px); background-size: 800% 100%; background-repeat: no-repeat; animation: zz-strip 1.3s steps(8) infinite; position: relative; }
/* The shadow lies on the ground, under the feet */
.spr::after { content: ""; position: absolute; z-index: -1; left: 14%; right: 14%; bottom: -5px; height: 20px; border-radius: 50%; background: rgba(20, 12, 34, .5); }
@keyframes zz-strip { from { background-position: 0 0; } to { background-position: calc(100% * 8 / 7) 0; } }
.belt { overflow: hidden; margin-top: 46px; padding-bottom: 20px; background: linear-gradient(var(--ink), var(--ink)) 0 calc(100% - 104px) / 100% 4px no-repeat, var(--walk) 0 100% / 208px 104px repeat-x; }
.belt .run { display: flex; width: max-content; animation: zz-belt 90s linear infinite; }
.belt:hover .run { animation-play-state: paused; }
@keyframes zz-belt { to { transform: translateX(-50%); } }
.belt .set { display: flex; align-items: flex-end; }
.belt figure { isolation: isolate; margin: 0 17px; display: flex; flex-direction: column; align-items: center; }
.belt figure:nth-child(even) .spr { animation-delay: -.6s; }
.belt figcaption { margin-top: 12px; font-family: var(--comic); font-style: italic; font-weight: 800; font-size: 14px; color: #fff; -webkit-text-stroke: 4px var(--ink); paint-order: stroke fill; white-space: nowrap; }
.road { height: 250px; border-top: 14px solid #8f897f; box-shadow: inset 0 4px 0 var(--ink); background: linear-gradient(90deg, #f0c53a 50%, transparent 50%) 0 58% / 150px 9px repeat-x, var(--asphalt) 0 0 / 256px; overflow: hidden; }
.road .walk { display: flex; gap: 90px; width: max-content; align-items: flex-end; height: 222px; isolation: isolate; animation: zz-walk 26s linear -11s infinite; }
.road .spr { --k: .9; animation-duration: .95s; } .road .spr:nth-child(3n+1) { margin-bottom: 14px; animation-delay: -.4s; }
@keyframes zz-walk { from { transform: translateX(-100%); } to { transform: translateX(100vw); } }

/* Captures */
.zz-shots { display: grid; grid-template-columns: 1fr 1fr; gap: 36px 28px; margin-top: 40px; }
.zz-shots figure { margin: 0; }
.zz-shots button { display: block; width: 100%; padding: 0; border: 4px solid var(--ink); outline: 3px solid #4a3d6b; background: var(--ink); cursor: zoom-in; transition: outline-color .2s; }
.zz-shots button:hover { outline-color: var(--moon); }
.zz-shots img { display: block; width: 100%; height: auto; }
.zz-shots figcaption { margin-top: 16px; color: var(--soft); line-height: 1.5; }
.zz-shots b { display: block; font-family: var(--comic); font-style: italic; font-size: 21px; color: #fff; margin-bottom: 3px; }

.zz .zz-status { background: var(--night2); }
.zz-status .cols { display: grid; grid-template-columns: 1.25fr 1fr 1fr; gap: 48px; margin-top: 26px; }
.zz-status h3 { font-size: 24px; color: #fff; } .zz-status li { color: var(--soft); }
.zz-status .cols > :nth-child(2) { --c: var(--moon); } .zz-status .cols > :nth-child(3) { --c: #8d7cc0; }

.zz .zz-end { padding: 0; background: var(--ink); display: grid; grid-template-columns: 1fr 1fr; align-items: center; }
.zz-end > img { width: 100%; height: 100%; max-height: 620px; object-fit: cover; -webkit-mask-image: linear-gradient(90deg, #000 70%, transparent); mask-image: linear-gradient(90deg, #000 70%, transparent); }
.zz-end .wrap { width: auto; padding: 56px 48px 56px 24px; margin: 0; } .zz-end .cta-row { justify-content: flex-start; }

.zz-lb { position: fixed; inset: 0; z-index: 200; display: none; place-items: center; background: rgba(8, 5, 14, .93); padding: 24px; cursor: zoom-out; }
.zz-lb.open { display: grid; } .zz-lb img { max-width: 100%; max-height: calc(100vh - 48px); object-fit: contain; }
.zz-lb button { position: absolute; right: 18px; top: 18px; width: 46px; height: 46px; padding: 11px; border: 0; background: #2f2450; color: #fff; cursor: pointer; }

@media (max-width: 860px) {
    .zz section { padding: 68px 0; } .zz .zz-hero { padding: 0 0 56px; } .zz .zz-street { padding: 68px 0 0; }
    .zz-cards, .zz-shots, .zz-status .cols, .zz .zz-end { grid-template-columns: 1fr; }
    .zz-status .cols { gap: 34px; } .zz .zz-end { padding: 0; }
    .zz-end > img { max-height: 380px; -webkit-mask-image: linear-gradient(#000 75%, transparent); mask-image: linear-gradient(#000 75%, transparent); }
    .zz-end .wrap { padding: 20px 22px 60px; }
    .spr { --k: .62; } .road { height: 190px; } .road .walk { height: 164px; } .road .spr { --k: .66; }
}
@media (max-width: 480px) { .zz .btn { width: 100%; justify-content: center; } .zz-hero .cta-row { align-self: stretch; padding: 0 8px; } .zz-cards .txt { padding: 0 20px 24px; } }
@media (prefers-reduced-motion: reduce) { .spr, .belt .run, .road .walk, .zz-song.on .bars b { animation: none; } .belt { overflow-x: auto; } .zz-cards img, .zz .btn::before { transition: none; } }
`;
