// =====================================================================================
// Danloud Labs website: My Plant Simulator  ->  /ios/myplantsimulator  (also /myplantsimulator)
// The game is not on the App Store yet. When it is, set APP_STORE below: the notify buttons turn
// into App Store buttons and the "coming soon" lines go away on their own.
// Facts come from the game (PlantSpecies, ProgressionEngine, CareReminders) and its App Store texts.
// Art: tools/plantsim_assets.py. Look: plantsim-styles.js.
// =====================================================================================

import { SITE, SITE_APPS, asset } from './site-data.js';
import { ICONS, esc, sitePage } from './site-layout.js';
import { PLANTSIM_CSS } from './plantsim-styles.js';

const APP_STORE = '';   // e.g. 'https://apps.apple.com/app/id6852699130' once the game is live
const app = SITE_APPS.find((a) => a.slug === 'myplantsimulator');
const art = (name) => asset(`apps/plantsim/${name}.webp`);
const img = (name, alt = '', attrs = 'loading="lazy"') => `<img src="${art(name)}" alt="${esc(alt)}" ${attrs}>`;

const NOTIFY_MAIL = `mailto:${SITE.email}?subject=${encodeURIComponent('[My Plant Simulator] Tell me at launch')}&body=${encodeURIComponent('Hi Danloud Labs,\n\nPlease let me know when My Plant Simulator is on the App Store.\n')}`;
const primaryButton = APP_STORE
    ? `<a class="btn btn-go btn-store" href="${APP_STORE}" target="_blank" rel="noopener">${ICONS.apple}<span class="two"><small>Download on the</small>App Store</span></a>`
    : `<a class="btn btn-go" href="${NOTIFY_MAIL}">${ICONS.mail} Tell me at launch</a>`;

const GREEN = 'linear-gradient(180deg,#f4ff9a 12%,#8fd43a 48%,#3f9a1e 92%)';
const CREAM = 'linear-gradient(180deg,#fff 12%,#fff8e4 48%,#f3ddae 92%)';
const GOLD = 'linear-gradient(180deg,#fff6a8 12%,#ffc933 48%,#f08a12 92%)';
const pop = (text, fill) => `<span class="pop" style="--g:${fill}"><span class="o" aria-hidden="true">${text}</span><span class="f">${text}</span></span>`;

const head = (eye, title, lead) => `<div class="ps-head reveal"><span class="eye">${eye}</span><h2>${title}</h2><p class="lead">${lead}</p></div>`;

// Width of each bloom's art (assets/apps/plantsim/hero), so every pot keeps the same size.
const WIDTH = { daisy: 258, lavender: 299, monstera: 355, orchid: 316, peony: 331, rose: 336, succulent: 241, sunflower: 244, tulip: 252 };
// Left to right on the lawn; x1 leaves first on small screens, then x2.
const ROW = [['peony', 'x1'], ['succulent', 'x2'], ['rose', ''], ['tulip', ''], ['sunflower', ''], ['orchid', ''], ['lavender', ''], ['daisy', 'x2'], ['monstera', 'x1']];

const STATS = [['100+', 'plants to discover'], ['25', 'homes to collect'], ['5', 'stages, seed to bloom'], ['0', 'ads and accounts']];

const STAGE_NAMES = ['Seed', 'Sprout', 'Young', 'Mature', 'Bloom'];
// Time from seed to bloom with good care: the sum of growthTime in PlantSpecies.swift.
const SPECIES = [
    ['daisy', 'Daisy', 'Bellis perennis', 'Blooms in about 3 days. A full watering lasts a day and a half.'],
    ['tulip', 'Tulip', 'Tulipa gesneriana', 'Blooms in about 6 days. A full watering lasts 2 days.'],
    ['rose', 'Miniature Rose', 'Rosa chinensis', 'Blooms in about a week. A full watering lasts a day and a half.'],
    ['lavender', 'Lavender', 'Lavandula angustifolia', 'Blooms in about a week. Happy with water every 3 days.'],
    ['orchid', 'Orchid', 'Phalaenopsis amabilis', 'Blooms in about 18 days. A full watering lasts 4 days.'],
    ['bonsai', 'Bonsai', 'Malus halliana', 'Ready in about 3 weeks. The most patient plant of them all.'],
];

const CARE = [
    ['water', 'Water with your finger', 'Drag over the plant and the can pours right where you point.'],
    ['fertilizer', 'Feed and fertilize', 'Food keeps your plant going. Fertilizer gives it a boost.'],
    ['sun', 'Find the sun', 'Move sun lovers to a brighter spot in your home.'],
    ['pest', 'Pick off the aphids', 'Neglected plants attract pests. Remove them one by one.'],
    ['sing', 'Sing to them', 'Record a song and play it to your plants. They sway along.'],
    ['pollinate', 'Cross rare colors', 'Pollinate two blooms of a kind to find rare varieties.'],
];

const TIMES = [['sunrise', 'Sunrise'], ['day', 'Noon'], ['sunset', 'Sunset'], ['night', 'Night']];
// Plants on the patio's plates: x and y (the pot's base) in % of the scene.
const PATIO = [['succulent', 27.5, 78.2, .058], ['daisy', 50, 78.2, .058], ['lavender', 73.3, 78.2, .058], ['rose', 22.5, 95.2, .068], ['sunflower', 50.3, 95.2, .068], ['tulip', 78, 95.2, .068]];

const HOMES = [['classic', 'Sunflower Villa'], ['farmhouse', 'Farmhouse'], ['cottage-rain', 'Rainy Cottage'], ['zen', 'Zen House'], ['paris', 'Paris Loft'],
    ['winter-cabin', 'Winter Cabin'], ['seaside', 'Seaside Cottage'], ['treehouse', 'Treehouse'], ['adobe', 'Desert Adobe'], ['brownstone', 'City Brownstone'],
    ['chalet', 'Alpine Chalet'], ['tuscan-villa', 'Tuscan Villa'], ['conservatory', 'Glass Conservatory'], ['houseboat', 'Canal Houseboat'], ['mushroom-cottage', 'Mushroom Cottage'],
    ['castle-tower', 'Castle Tower'], ['tropical-bungalow', 'Tropical Bungalow'], ['riad', 'Moroccan Riad'], ['beach-house', 'Beach House'], ['penthouse', 'Luxury Penthouse'],
    ['yacht', 'Private Yacht'], ['forest-cabin', 'Forest Cabin'], ['ice-lodge', 'Ice Mountain Lodge'], ['moon-base', 'Moon Base'], ['office', 'Garden & Co. Office']];

const PRODUCE = [['tomato', 'Tomato'], ['carrot', 'Carrot'], ['corn', 'Corn'], ['lettuce', 'Lettuce'], ['bell_pepper', 'Bell Pepper'], ['potato', 'Potato'], ['wheat', 'Wheat'], ['pumpkin', 'Pumpkin']];

const WALL = [['succulent', 'Succulent'], ['daisy', 'Daisy'], ['lavender', 'Lavender'], ['monstera', 'Mini Monstera'], ['hydrangea', 'Hydrangea'], ['strawberry', 'Alpine Strawberry'], ['venus_flytrap', 'Venus Flytrap'], ['lotus', 'Lotus'],
    ['peony', 'Peony'], ['aloe_vera', 'Aloe Vera'], ['hibiscus', 'Hibiscus'], ['sakura_bonsai', 'Sakura Bonsai'], ['bird_of_paradise', 'Bird of Paradise'], ['lemon_tree', 'Lemon Tree'], ['calathea', 'Calathea'], ['iris', 'Iris'],
    ['dahlia', 'Dahlia'], ['moon_cactus', 'Moon Cactus'], ['bluebell', 'Bluebell'], ['japanese_maple', 'Japanese Maple'], ['christmas_cactus', 'Christmas Cactus'], ['african_violet', 'African Violet'], ['olive_tree', 'Olive Tree'], ['snake_plant', 'Snake Plant']];

const KEEP = [
    ['photo', 'Photo album', 'Take a picture at every stage and keep each plant’s story.'],
    ['timelapse', 'Timelapse', 'Turn those photos into a little film you can share.'],
    ['guide', 'Plant Guide', 'Simple care tips for every species, even offline.'],
    ['bell', 'Gentle reminders', 'A nudge when a plant is thirsty. Never at night.'],
];

const CARDS = [['patio', 'Grow your own cozy garden'], ['plant', 'Water, feed and sing to happy plants'], ['window', 'Start with one sunny window'], ['winter', 'Move into your dream homes'],
    ['field', 'Plant and harvest your farm'], ['paris', 'Enjoy the view, day and night'], ['garden', 'Fill it all with big blooms'], ['guide', 'Discover over 100 plants']];

const FAQ = [
    ['When can I play it?', APP_STORE ? 'Right now. My Plant Simulator is on the App Store for iPhone.' : 'It is on its way to the App Store. Send us a note with the button above and we will write to you on launch day.'],
    ['Is it free?', 'Yes. The game is free and has no ads. You earn coins by playing, and coin packs are there as an optional in-app purchase.'],
    ['Do I have to play all day?', 'No. Plants grow in real time, also while the game is closed, and most of them are happy with one visit a day.'],
    ['What if I forget a plant?', 'It wilts, but it is not lost. Water it and look after it, and it comes back.'],
    ['Does it need the internet?', 'No. The whole game works offline. You only need a connection to buy coins.'],
    ['Where is my garden saved?', 'On your iPhone. There is no account, and your garden, photos and songs stay on your device. Read our <a href="/privacy#myplantsimulator" style="color:#2f6f18;font-weight:700">Privacy Policy</a>.'],
];

const phone = (name, alt) => `<div class="phone reveal">${img(`screens/${name}`, alt, 'loading="lazy" width="640" height="1390"')}</div>`;
const careCard = ([icon, title, text]) => `<div class="ps-card">${img(`icons/${icon}`, '', 'class="ic" loading="lazy"')}<h3>${title}</h3><p>${text}</p></div>`;

const body = `
<main class="ps">
<section class="ps-hero">
    <div class="ps-garden"></div>
    <div class="ps-fly a" aria-hidden="true">${img('icons/butterfly')}</div><div class="ps-fly b" aria-hidden="true">${img('icons/butterfly')}</div>
    <div class="wrap">
        <img class="ps-logo" src="${art('logo')}" alt="My Plant Simulator" width="900" height="845" fetchpriority="high">
        <h1>${pop('Grow your own', CREAM)} ${pop('Cozy Garden', GREEN)}</h1>
        <div class="copy">
            <p class="lead">Plant a seed. Water it, feed it, sing to it, and watch it bloom in real time.</p>
            <small>${APP_STORE ? 'Free on the App Store' : 'Coming soon to the App Store'}, for iPhone with iOS 26 or later</small>
        </div>
        <div class="cta-row">${primaryButton}<a class="btn btn-wood" href="#grow">See it grow</a></div>
        <div class="ps-row" aria-hidden="true">${ROW.map(([s, c]) => `<span class="${c}"><img src="${art(`hero/${s}`)}" alt="" style="--w:${WIDTH[s]}"></span>`).join('')}</div>
    </div>
</section>
<section class="ps-plank" aria-label="The game in numbers"><div class="wrap">${STATS.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div></section>

<section id="grow">
    <div class="wrap">
        ${head('Real time', 'From a seed to a bloom', 'Every plant is a 3D model that grows through five stages. Some take days, others take weeks. Pick one and see.')}
        <div class="reveal">
            <div class="ps-tabs" role="group" aria-label="Plant">${SPECIES.map(([id, name], i) => `<button type="button" data-species="${i}" aria-pressed="${i === 0}"${i === 0 ? ' class="on"' : ''}>${name}</button>`).join('')}</div>
            <div class="ps-grow">
                <div class="ps-pot" id="ps-pot">${STAGE_NAMES.map((s, n) => `<img src="${art(`stages/${SPECIES[0][0]}-${n + 1}`)}" alt="${n === 4 ? `${SPECIES[0][1]}, ${s}` : ''}"${n === 4 ? ' class="on"' : ''} loading="lazy">`).join('')}</div>
                <div class="ps-info">
                    <h3 id="ps-name">${SPECIES[0][1]}</h3>
                    <p class="sci" id="ps-sci">${SPECIES[0][2]}</p>
                    <p class="fact" id="ps-fact">${SPECIES[0][3]}</p>
                    <div class="ps-steps" role="group" aria-label="Stage">${STAGE_NAMES.map((s, n) => `<button type="button" data-stage="${n}" data-n="${n + 1}" aria-pressed="${n === 4}"${n === 4 ? ' class="on"' : ''}>${s}</button>`).join('')}</div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="tint" id="care">
    <div class="wrap">
        ${head('Daily care', 'Care you can feel', 'A few minutes a day is enough. You do everything by hand, and your plants show you how they feel.')}
        <div class="ps-care">
            <div class="col reveal">${CARE.slice(0, 3).map(careCard).join('')}</div>
            ${phone('plant', 'An orchid in bloom with its water, food and sun levels and the care buttons')}
            <div class="col reveal">${CARE.slice(3).map(careCard).join('')}</div>
        </div>
    </div>
</section>

<section id="sky">
    <div class="wrap ps-sky">
        <div class="reveal">
            <span class="eye">Day and night</span>
            <h2>Your garden follows the clock</h2>
            <p class="lead">Drop by at breakfast and the hills are waking up. Come back after dinner and the string lights are on. Try it on the patio.</p>
            <div class="ps-times" role="group" aria-label="Time of day">${TIMES.map(([id, name]) => `<button type="button" data-time="${id}" aria-pressed="${id === 'day'}"${id === 'day' ? ' class="on"' : ''}>${name}</button>`).join('')}</div>
        </div>
        <div class="ps-scene reveal" id="ps-scene" data-time="day" role="img" aria-label="Six potted plants on a patio above the Tuscan hills">
            ${TIMES.map(([id]) => img(`scene/patio-${id}`, '', `class="bg${id === 'day' ? ' on' : ''}" data-bg="${id}" loading="lazy"`)).join('')}
            ${PATIO.map(([s, x, y, k]) => img(`hero/${s}`, '', `class="pl" style="--w:${WIDTH[s]};--x:${x};--y:${y};--s:${k}" loading="lazy"`)).join('')}
        </div>
    </div>
</section>

<section class="tint" id="homes">
    <div class="wrap">
        ${head('25 homes', 'Move into your dream home', 'Start in Sunflower Villa, with a window, a balcony, a patio, a garden and a sunny terrace. Then collect the rest, all the way to the Moon.')}
        <div class="ps-homes">${HOMES.map(([id, name]) => `<figure>${img(`homes/${id}`)}<figcaption>${esc(name)}</figcaption></figure>`).join('')}</div>
    </div>
</section>

<section id="farm">
    <div class="wrap ps-farm">
        <div class="reveal">
            <span class="eye">The Farmhouse</span>
            <h2>Plant it, harvest it, deliver it</h2>
            <p class="lead">Grow eight crops in your own field, fill the pantry and deliver orders from Garden &amp; Co. to earn coins for new seeds, pots and homes.</p>
            <div class="ps-produce">${PRODUCE.map(([id, name]) => `<div>${img(`icons/${id}`)}${name}</div>`).join('')}</div>
        </div>
        ${phone('field', 'The farm field with lettuce, carrots, tomatoes, peppers and wheat')}
    </div>
</section>

<section class="tint" id="plants">
    <div class="wrap">
        ${head('The collection', 'Over 100 plants to discover', 'Easy succulents, garden classics, tiny trees and a few rare treasures. Here are some of them.')}
        <div class="ps-wall reveal">${WALL.map(([id, name]) => `<figure>${img(`plants/${id}`)}<figcaption>${name}</figcaption></figure>`).join('')}</div>
    </div>
</section>

<section id="memories">
    <div class="wrap">
        ${head('Memories', 'Remember every bloom', 'Your plants change a little every day. Keep the best moments.')}
        <div class="ps-four reveal">${KEEP.map(careCard).join('')}</div>
    </div>
</section>

<section class="tint" id="screens">
    <div class="wrap">${head('Screenshots', 'Take a look inside', 'Tap any picture to see it larger.')}</div>
    <div class="ps-shots" tabindex="0" role="region" aria-label="Screenshots">${CARDS.map(([id, cap]) => `<button type="button" data-zoom="${art(`cards/${id}`)}" data-caption="${esc(cap)}">${img(`cards/${id}`, cap, 'loading="lazy" width="720" height="1564"')}</button>`).join('')}</div>
</section>

<section id="questions">
    <div class="wrap">
        ${head('Good to know', 'Questions, answered', 'Need something else? Our <a href="/support" style="color:#2f6f18;font-weight:700">Support Center</a> is here for you.')}
        <div class="ps-faq reveal">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
    </div>
</section>

<section class="ps-end">
    <div class="ps-garden"></div>
    <div class="wrap">
        <h2>${pop('Your first seed', CREAM)} ${pop('Is Waiting', GOLD)}</h2>
        <p>Free to play. No ads. No account.</p>
        <div class="cta-row">${primaryButton}</div>
    </div>
</section>
</main>
<div class="lb" id="lb"><img alt=""></div>`;

const script = `<script>
document.addEventListener('DOMContentLoaded', () => {
    const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
    const press = (list, on) => list.forEach((b) => { b.classList.toggle('on', b === on); b.setAttribute('aria-pressed', String(b === on)); });

    // Seed to bloom: pick a plant and it grows from the seed; pick a stage to stop on it.
    const SPECIES = ${JSON.stringify(SPECIES)}, STAGES = ${JSON.stringify(STAGE_NAMES)};
    const src = (id, n) => ${JSON.stringify(art('stages/@-#'))}.replace('@', id).replace('#', n + 1);
    const pot = $('#ps-pot'), frames = [...pot.children], tabs = $$('[data-species]'), steps = $$('[data-stage]');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0, timer;
    const show = (n) => {
        frames.forEach((f, i) => { f.classList.toggle('on', i === n); f.alt = i === n ? SPECIES[current][1] + ', ' + STAGES[n] : ''; });
        press(steps, steps[n]);
    };
    const grow = () => {
        clearInterval(timer);
        if (still) { show(4); return; }
        let n = 0; show(0);
        timer = setInterval(() => { show(++n); if (n === 4) clearInterval(timer); }, 1100);
    };
    tabs.forEach((b, i) => b.addEventListener('click', () => {
        current = i; press(tabs, b); clearInterval(timer);
        const [id, name, sci, fact] = SPECIES[i];
        $('#ps-name').textContent = name; $('#ps-sci').textContent = sci; $('#ps-fact').textContent = fact;
        frames.forEach((f, n) => { f.classList.remove('on'); f.loading = 'eager'; f.src = src(id, n); });
        Promise.all(frames.map((f) => f.decode().catch(() => {}))).then(() => { if (current === i) grow(); });
    }));
    steps.forEach((b, n) => b.addEventListener('click', () => { clearInterval(timer); show(n); }));
    if ('IntersectionObserver' in window) new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { io.disconnect(); grow(); } }, { threshold: .5 }).observe(pot);

    // Day and night
    const scene = $('#ps-scene'), times = $$('.ps-times button');
    times.forEach((b) => b.addEventListener('click', () => {
        press(times, b); scene.dataset.time = b.dataset.time;
        scene.querySelectorAll('[data-bg]').forEach((i) => i.classList.toggle('on', i.dataset.bg === b.dataset.time));
    }));

    // Screenshot zoom
    const lb = $('#lb'), big = lb.querySelector('img');
    document.addEventListener('click', (e) => {
        const t = e.target.closest('[data-zoom]');
        if (t) { big.src = t.dataset.zoom; big.alt = t.dataset.caption; lb.classList.add('open'); } else lb.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('open'); });
});
</script>`;

export const htmlPlantSim = sitePage({
    title: 'My Plant Simulator · Grow your own cozy garden',
    description: 'My Plant Simulator for iPhone: a cozy plant game that grows in real time. Over 100 plants from seed to bloom, 25 homes, a farm to harvest, and no ads or accounts.',
    path: '/ios/myplantsimulator',
    ogImage: app.banner,
    icon: app.icon,
    active: 'apps',
    back: { href: '/ios-apps', label: 'iOS Apps' },
    head: `<style>${PLANTSIM_CSS}</style>${script}`,
    body,
});
