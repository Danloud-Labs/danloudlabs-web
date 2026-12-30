// =====================================================================================
// Danloud Labs website: Zombie Zone (in development)  ->  /zombie-zone
// The name may still change: it is only written in NAME, the logo and the route.
// Facts come from the game (~/Developer/ZAMN2/prueba_parque). Art: assets/games/zombie-zone.
// people/ and zombies/ are strips of 8 drawings side by side, straight from the game: [width, height] of one.
// Look: zombiezone-styles.js.
// =====================================================================================

import { SITE, asset } from './site-data.js';
import { ICONS, esc, sitePage } from './site-layout.js';
import { ZOMBIEZONE_CSS } from './zombiezone-styles.js';

export const NAME = 'Zombie Zone';
const art = (name) => asset(`games/zombie-zone/${name}.webp`);

const MAIL = `mailto:${SITE.email}?subject=${encodeURIComponent(`[${NAME}] Tell me when it is ready`)}&body=${encodeURIComponent(`Hi Danloud Labs,\n\nPlease let me know when I can play ${NAME}.\n`)}`;
const notify = `<a class="btn zz-go" href="${MAIL}">${ICONS.mail} Tell me when it is ready</a>`;

const HEROES = [
    ['roxy', 'Roxy', '#a6f03c', 'She hits first', 'Water pistol in one hand, baseball bat in the other. The tank runs dry. The bat never does.', ['Hold the bat back for a power hit', 'Jump and smash it down on the run']],
    ['leo', 'Leo', '#7f95ff', 'He never lets go of the trigger', 'Two blasters, twice the fire rate. When the street gets crowded, he finds a way under it.', ['Spin and shoot in eight directions', 'Slide right past the zombies']],
    ['sam', 'Sam', '#ffa040', 'He built it in his garage', 'His laser freezes whatever it hits. The rest of his backpack does the worrying for him.', ['A force field, and a drone that shoots alone', 'A solar panel to charge up in the sun']],
    ['maya', 'Maya', '#ff5fd2', 'Nobody catches her', 'The fastest of the four, on skates, with a water tank she can load to the top.', ['One charged ray goes through the whole line', 'A flying kick, wheels first']],
];

// [drawing, name, width, height]: heights keep the proportions of the game (kids are shorter)
const PEOPLE = [
    ['grandma', 'Granny', 83, 194],
    ['kid', 'Kid', 82, 157],
    ['mailman', 'Mailman', 109, 203],
    ['cheerleader', 'Cheerleader', 100, 203],
    ['bbqdad', 'Barbecue dad', 114, 226],
    ['police', 'Officer', 123, 212],
    ['hippie', 'Hippie', 127, 205],
    ['nurse', 'Nurse', 110, 192],
    ['chef', 'Chef', 143, 215],
    ['waffles', 'Waffles', 52, 97],
    ['firefighter', 'Firefighter', 140, 217],
    ['scout_girl', 'Scout', 74, 159],
    ['afro_guy', 'Funky guy', 100, 203],
    ['aerobics_mom', 'Aerobics mom', 107, 204],
    ['construction', 'Builder', 119, 214],
    ['teacher', 'Teacher', 87, 200],
    ['pizza_guy', 'Pizza guy', 100, 202],
    ['pe_coach', 'Coach', 121, 213],
    ['tourist_dad', 'Tourist', 107, 204],
    ['mechanic', 'Mechanic', 122, 215],
];
const ZOMBIES = [
    ['zombie', '', 156, 200],
    ['woman', '', 111, 196],
    ['dad', '', 147, 244],
    ['girl', '', 99, 152],
    ['zombie', '', 156, 200],
    ['woman', '', 111, 196],
];

const SCREENS = [
    ['street', 'Four players, one screen', 'Everybody shares the same street. If someone falls, stand next to them and pull them back up.'],
    ['jump', 'Hits you can feel', 'Water splashes, bats crack and zombies go flying.'],
    ['house', 'Every house opens', 'Walk in and the roof comes off. There may be a neighbor behind that door, or some cash in the kitchen.'],
    ['baby', 'Side quests worth the trouble', 'Push the stroller to the crib or bring a lost dog home. Say yes only if you can finish it.'],
    ['field', 'Gadgets for bad days', 'Raise the force field and let them bounce.'],
    ['ray', 'Line them up', 'Charge the blaster to the top, then clear the road.'],
];

const STATUS = [
    ['Playable today', ['Four heroes with their own moves', 'Three areas: Maple Street, Sunny Park and the Community Pool', 'Nineteen neighbors, all with a voice', 'Co-op for up to four on one screen']],
    ['On the workbench', ['New worlds, beyond the neighborhood', 'More weapons to find and switch between', 'Bosses behind locked gates']],
    ['Still a secret', ['What started all this', 'When it comes out, and where']],
];

const sprite = (dir, id, w, h, label) => `<i class="spr" style="--w:${w};--h:${h};background-image:url('${art(`${dir}/${id}`)}')"${label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"'}></i>`;

// The main menu song. Browsers only let music start after a tap, so it waits for a button.
const BARS = '<i class="bars" aria-hidden="true"><b></b><b></b><b></b><b></b></i>';

const body = `
<main class="zz">
<section class="zz-hero">
    <img class="cover" src="${art('cover')}" alt="Roxy, Leo, Sam and Maya under a full moon, with zombies coming out of the fog" width="1920" height="1080" fetchpriority="high">
    <div class="wrap">
        <img class="zz-logo" src="${art('logo')}" alt="${NAME}" width="900" height="611">
        <p class="tag">In development</p>
        <h1>Save the neighbors.<br>Soak the zombies.</h1>
        <p class="lead">A rescue game seen from above, for one to four players on the same screen. Fill up the water blaster, open every door and get everybody out.</p>
        <div class="cta-row">${notify}<a class="btn zz-alt" href="#game">See the game</a></div>
    </div>
</section>

<section class="zz-heroes" id="heroes">
    <div class="wrap">
        <h2>Pick your trouble</h2>
        <div class="zz-cards">${HEROES.map(([id, name, c, line, text, moves]) => `
            <article class="reveal" style="--c:${c}">
                <img src="${art(id)}" alt="" width="1200" height="960" loading="lazy">
                <div class="txt">
                    <h3>${name}</h3>
                    <p class="line">${line}</p>
                    <p>${text}</p>
                    <ul>${moves.map((m) => `<li>${m}</li>`).join('')}</ul>
                </div>
            </article>`).join('')}
        </div>
    </div>
</section>

<section class="zz-street" id="neighbors" style="--walk:url('${art('sidewalk')}');--asphalt:url('${art('asphalt')}')">
    <div class="wrap">
        <h2>They are waving at you</h2>
        <p class="lead">Nineteen neighbors are stuck out there. The granny lasts a few bites, the barbecue dad a lot more. Get the zombie off them first, then get them out.</p>
    </div>
    <div class="belt"><div class="run">${[0, 1].map((n) => `<div class="set"${n ? ' aria-hidden="true"' : ''}>${PEOPLE.map(([id, name, w, h]) => `<figure>${sprite('people', id, w, h, n ? '' : name)}<figcaption>${name}</figcaption></figure>`).join('')}</div>`).join('')}</div></div>
    <div class="road"><div class="walk" aria-hidden="true">${ZOMBIES.map(([id, , w, h]) => sprite('zombies', id, w, h)).join('')}</div></div>
</section>

<section class="zz-game" id="game">
    <div class="wrap">
        <h2>Straight from the game</h2>
        <p class="lead">These are real captures of what we play every day. Tap one to see it larger.</p>
        <div class="zz-shots">${SCREENS.map(([id, t, d]) => `
            <figure class="reveal">
                <button type="button" data-zoom="${art(`screens/${id}`)}" aria-label="Enlarge: ${esc(t)}"><img src="${art(`screens/${id}`)}" alt="${esc(t)}" width="1600" height="900" loading="lazy"></button>
                <figcaption><b>${t}</b>${d}</figcaption>
            </figure>`).join('')}
        </div>
    </div>
</section>

<section class="zz-status" id="status">
    <div class="wrap">
        <h2>Where we are</h2>
        <div class="cols">${STATUS.map(([t, l]) => `<div class="reveal"><h3>${t}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    </div>
</section>

<section class="zz-end">
    <img src="${art('street')}" alt="The four heroes, some neighbors and Waffles the dog wave goodbye from the street" width="1200" height="1200" loading="lazy">
    <div class="wrap">
        <h2>Come back when the street is yours</h2>
        <p class="lead">Write to us and we will let you know the day you can play.</p>
        <div class="cta-row">${notify}</div>
    </div>
</section>
</main>
<button class="zz-song" type="button" aria-label="Play the main theme">${BARS}<span>Play the main theme</span></button>
<audio id="zz-theme" preload="none" src="${asset('games/zombie-zone/main-theme.mp3')}"></audio>
<div class="zz-lb" id="zz-lb" role="dialog" aria-modal="true" aria-label="Capture"><img alt=""><button type="button" aria-label="Close">${ICONS.close}</button></div>`;

const script = `<script>
document.addEventListener('DOMContentLoaded', () => {
    // The song: the button in the corner shrinks to the moving bars while it plays.
    const song = document.getElementById('zz-theme'), btn = document.querySelector('.zz-song'), word = btn.querySelector('span');
    const show = () => { const on = !song.paused; btn.classList.toggle('on', on); btn.setAttribute('aria-label', on ? 'Pause the main theme' : 'Play the main theme'); word.textContent = 'Play the main theme'; };
    song.volume = .7;
    btn.addEventListener('click', () => { if (song.paused) song.play().catch(() => { word.textContent = 'The song could not load'; }); else song.pause(); });
    song.addEventListener('play', show); song.addEventListener('pause', () => { if (!song.ended) show(); });
    song.addEventListener('ended', () => { song.currentTime = 27.4083; song.play().catch(show); });   // skips the intro, like in the game
    const lb = document.getElementById('zz-lb'), big = lb.querySelector('img'), shut = lb.querySelector('button'); let from = null;
    const close = () => { lb.classList.remove('open'); if (from) from.focus(); from = null; };
    document.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { from = b; big.src = b.dataset.zoom; big.alt = b.querySelector('img').alt; lb.classList.add('open'); shut.focus(); }));
    lb.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && from) close(); });
});
</script>`;

export const htmlZombieZone = sitePage({
    title: `${NAME} · In development`,
    description: 'A co-op rescue game seen from above, for one to four players. Four heroes, water blasters, nineteen neighbors to save and a neighborhood full of zombies. In development at Danloud Labs.',
    path: '/zombie-zone',
    ogImage: art('card'),
    active: 'games',
    back: { href: '/games', label: 'Games' },
    head: `<style>${ZOMBIEZONE_CSS}</style>${script}`,
    body,
});
