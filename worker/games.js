// =====================================================================================
// Danloud Labs website: every game  ->  /games
// Games are listed in SITE_GAMES (site-data.js); each one has its own page.
// =====================================================================================

import { SITE_GAMES } from './site-data.js';
import { appCard, sitePage } from './site-layout.js';

const body = `
<main>
<section class="page-head">
    <div class="wrap">
        <span class="eyebrow">Games</span>
        <h1>Come and play</h1>
        <p class="lead">Our own games, from a street full of zombies to a windowsill full of plants.</p>
    </div>
</section>
<section style="padding-top:28px">
    <div class="wrap">
        <div class="apps featured games">${SITE_GAMES.map(appCard).join('')}</div>
    </div>
</section>
</main>`;

export const htmlGames = sitePage({
    title: 'Games · Danloud Labs',
    description: `Games by Danloud Labs LLC: ${SITE_GAMES.map((g) => g.name).join(', ')}.`,
    path: '/games',
    active: 'games',
    back: { href: '/', label: 'Home' },
    ogImage: SITE_GAMES[0].banner,
    body,
});
