// =====================================================================================
// Danloud Labs website: the WarDecks: Leagues Campaign view (/ios/wardecks#campaign).
// Every fact here comes from the game's Campaign data and code:
//   CampaignCast.json (heroes, epithets, mottos, the 52 recruits and their Overtunes,
//   Special cards), CampaignChapter_<hero>_1.json (chapter names, story so far, events,
//   boss quarters), CampaignSkills.json (universal skills and unlock levels),
//   CampaignEconomy.json (items, Overtune prices), CampaignMonsterCatalog (six races),
//   CampaignEnemySide (the two banners), GameEngine+Overtune (the Overtune bar),
//   PlayerAccount (5 lives) and CampaignOvertuneMechanic.effectText (what each one does).
// The art is the game's own Campaign art (regions, recruits, monsters, emblems, items) and
// simulator captures of the current build in Marketing mode.
// No spoilers past each chapter's opening: only what the game tells before the first fight.
// =====================================================================================

import { esc } from './site-layout.js';

const HEROES = [
    { key: 'theodric', name: 'Theodric', faction: 'orange', kingdom: 'Amber Dominion', role: 'Crusader', epithet: 'The Amber Shield', motto: 'Wherever she is, I will find her.', card: '12 ♦', tier: 'A', chapter: 'The Garden Plains', boss: 'The High Gazebo', events: [['Story', 3], ['Battles', 5], ['Dungeon', 1], ['Shop', 1], ['Boss', 1]],
        story: 'Theodric’s wife, Mara, serves a noble lady on the estates of the Garden Plains. For years her letters never failed. A month ago they stopped, after one last letter about howling in the gardens at night. Theodric has taken up his shield to find her.' },
    { key: 'elara', name: 'Elara', faction: 'yellow', kingdom: 'Solar Citadel', role: 'White Mage', epithet: 'Healer of the Solar Church', motto: 'Heal first. Ask later.', card: '14 ♦', tier: 'S+', chapter: 'The Sky Cathedral', boss: 'The Cathedral Courtyard', events: [['Story', 3], ['Battles', 5], ['Dungeon', 1], ['Shop', 1], ['Boss', 1]],
        story: 'Elara serves in the church, healing whoever reaches its doors. Now the clergy have sent her with a convoy of bread and medicine to the Sky Cathedral, where refugees from the border keep arriving with the same story: black armor, no warning.' },
    { key: 'ignis', name: 'Ignis', faction: 'red', kingdom: 'Crimson Vanguard', role: 'Pyromaniac', epithet: 'The Firebrand Thief', motto: 'Gold is gold. Fire is better.', card: '11 ♥', tier: 'B', chapter: 'The Catacombs', boss: 'The Reliquary', events: [['Story', 3], ['Battles', 5], ['Boss', 1]],
        story: 'Ignis lives by what he can steal. A buyer who never shows his face has paid him half up front for the Ember Heart, a red stone that never cools, buried with the first kings of the Red Kingdom. Tonight he goes down into the catacombs to take it.' },
    { key: 'gideon', name: 'Gideon', faction: 'blue', kingdom: 'Azure Order', role: 'Knight', epithet: 'Knight of the Azure Order', motto: 'No one is left behind the walls.', card: '13 ♣', tier: 'S', chapter: 'City in Flames', boss: 'The Burning Castle', events: [['Story', 3], ['Battles', 5], ['Boss', 1]],
        story: 'Gideon, knight of the Azure Order, woke to a city in flames. Beasts as big as horses came over the walls at dusk, and the watch has locked the gates with the people still inside. He has drawn his sword to get them out.' },
    { key: 'lyra', name: 'Lyra', faction: 'green', kingdom: 'Verdant League', role: 'Archer', epithet: 'The Verdant Hunter', motto: 'Every contract hides a second name.', card: '13 ♥', tier: 'S', chapter: 'City Hall', boss: 'The Golden Dome', events: [['Story', 3], ['Battles', 5], ['Boss', 1]],
        story: 'Lyra takes contracts no one else will. Two envoys with fine cloaks and no colors have named her next target: Princess Rosalie, keeper of the city’s ledgers. The pay is heavy, and that is exactly what worries her.' },
    { key: 'seraphina', name: 'Seraphina', faction: 'black', kingdom: 'Obsidian Shadow', role: 'Tactician', epithet: 'The Scholar of Shadows', motto: 'Burn the books. I already know them by heart.', card: '14 ♠', tier: 'S+', chapter: 'The Grand Library', boss: 'The Dome', events: [['Story', 3], ['Battles', 5], ['Boss', 1]],
        story: 'Seraphina spends her nights in the Grand Library, studying maps of magical places no one has found in centuries. Then King Morvaine’s soldiers came with torches, and an order to burn exactly those books.' },
];

// What each kind of event on a chapter map does.
const EVENTS = [
    ['story', 'Story', 'Narrated scenes and dialogues move the chapter forward, and some recruit a new card on the way.'],
    ['battle', 'Battle', 'A fight against a leader and their deck, under a Command Cap. Some battles chain two fights in a row.'],
    ['dungeon', 'Dungeon', 'A region of its own with its own trail of fights, chests and a guardian at the end.'],
    ['shop', 'Shop', 'A merchant whose stock grows with your hero’s level: potions, drinks, shields and buffs.'],
    ['boss', 'Boss', 'The chapter’s last stand: a chain of fights in the boss quarters, each harder than the last.'],
];

// Recruits shown on the Warband panel (CampaignCast.json). Value = power in battle = weight in the Command Cap.
const RECRUITS = [
    ['barnaby', 'Barnaby', 'Baker', '2 ♥', 2, 'Baker’s Dozen', 'Roll a die (1–6). This card’s value is multiplied by what you roll.'],
    ['camille', 'Camille', 'Artisan', '2 ♦', 2, 'Masterwork', 'Roll two dice (2–12) and add their total to this card’s value.'],
    ['simone', 'Simone', 'Butcher', '6 ♠', 6, 'Cleaver', '−5 to the rival’s card this round.'],
    ['garrick', 'Garrick', 'Blacksmith', '6 ♦', 6, 'Temper', 'Roll a die (1–6) and add what you roll to this card’s value.'],
    ['freya', 'Freya', 'Archer', '10 ♥', 10, 'Volley', 'Fill your OFF bar by 40%.'],
    ['brynn', 'Brynn', 'Special card · House Blade', '10 ♥', 10, 'Riposte', 'Fill your OFF bar by 40%.'],
    ['isolde', 'Isolde', 'Special card · Lady’s Champion', '11 ♠', 11, 'Champion’s Oath', 'Fill your DEF bar by 50%.'],
    ['helena', 'Helena', 'Knight', 'K ♦', 18, 'Golden Charge', 'Fill your OFF bar by 50%.'],
];

// The Overtune effects (CampaignOvertuneMechanic), grouped as the cinematic plays them.
const OVERTUNES = [
    ['Dice', 'Roll one or two dice and add the roll, or multiply your card by it.'],
    ['Draw', 'Draw more cards and add them, look ahead and play the best, or keep the higher of two.'],
    ['Boost & floor', 'A flat bonus, or a minimum your card can never fall under.'],
    ['Curse', 'Cut the rival’s card down before the clash.'],
    ['Mirror & swap', 'Copy the rival’s value to force a War, or trade cards outright.'],
    ['Ward & rescue', 'Protect the card you play, or bring lost cards home.'],
    ['Steal', 'Win the round and take extra cards from the rival’s deck.'],
    ['Charge', 'Pour energy straight into your OFF or DEF bar.'],
];

// Universal skills (CampaignSkills.json) and the level they are learned at.
const SKILLS = [
    ['DEF', 'Gentle Swift', 5], ['OFF', 'War Cry', 8], ['DEF', 'Regroup', 12], ['OFF', 'Champion’s Call', 17],
    ['DEF', 'Second Wind', 20], ['OFF', 'Sunder', 26], ['DEF', 'Stifle', 34], ['OFF', 'Battle Trance', 42],
];

const MONSTERS = [['skeleton', 'Skeletons'], ['zombie', 'Zombies'], ['vampire', 'Vampires'], ['werewolf', 'Werewolves'], ['ghoul', 'Ghouls'], ['jelly', 'Jellies']];

const ITEMS = [
    ['off-potion-m', 'OFF Potion M'], ['def-potion-m', 'DEF Potion M'], ['red-hero-drink', 'Red Hero Drink'], ['aegis-potion', 'Aegis Potion'],
    ['regen-draught', 'Regen Draught'], ['holy-veil', 'Holy Veil'], ['shatter-flask', 'Shatter Flask'], ['lucky-charm', 'Lucky Charm'],
    ['phoenix-feather', 'Phoenix Feather'], ['overtune-elixir', 'Overtune Elixir'],
];

const TABS = [['chapters', 'Chapters'], ['warband', 'Warband'], ['overtune', 'Overtune'], ['skills', 'Skills'], ['enemies', 'Enemies'], ['spoils', 'Shop & spoils']];

export function campaignSection(img, head, factions) {
    const c = (p) => img(`campaign/${p}`);
    const shot = (n, cap) => `<span class="phone wc-shot" data-zoom="${img(`screens/campaign/${n}`)}" data-caption="${esc(cap)}"><img src="${img(`screens/campaign/${n}`)}" alt="${esc(cap)}" loading="lazy"></span>`;
    const color = (f) => factions[f].color;

    const heroPick = HEROES.map((h, i) => `<button type="button" class="wc-pick${i ? '' : ' on'}" data-hero="${h.key}" style="--fc:${color(h.faction)}" aria-label="${esc(h.name)}"><img src="${img(`heroes/${h.key}`)}" alt="" loading="lazy"><span>${esc(h.name)}</span></button>`).join('');

    const chapterCard = (h, i) => `
        <article class="wc-chapter${i ? '' : ' on'}" data-hero="${h.key}" style="--fc:${color(h.faction)}"${i ? ' hidden' : ''}>
            <div class="wc-map" data-zoom="${c(`region-${h.key}`)}" data-caption="${esc(`${h.chapter} · ${h.name}’s Chapter 1 map`)}">
                <img src="${c(`region-${h.key}`)}" alt="${esc(`${h.chapter}, chapter map`)}" loading="lazy">
                <span class="wc-zoom">Tap to zoom</span>
            </div>
            <div class="wc-chapter-body">
                <span class="eyebrow" style="color:var(--fc)">${esc(h.kingdom)} · ${esc(h.role)}</span>
                <h3>${esc(h.name)} <small>${esc(h.epithet)}</small></h3>
                <blockquote>“${esc(h.motto)}”</blockquote>
                <div class="wc-ch-title"><small>Chapter 1</small><b>${esc(h.chapter)}</b></div>
                <p>${esc(h.story)}</p>
                <div class="wc-events">${h.events.map(([k, n]) => `<span><b>${n}</b>${esc(k)}</span>`).join('')}</div>
                <div class="wc-meta"><span>Hero card <b>${esc(h.card)}</b></span><span>Tier <b>${esc(h.tier)}</b></span><span>Boss quarters <b>${esc(h.boss)}</b></span></div>
                <figure class="wc-story"><img src="${c(`story-${h.key}`)}" alt="" loading="lazy"></figure>
            </div>
        </article>`;

    const recruit = ([k, n, job, card, value, ot, text]) => `
        <button type="button" class="wc-recruit" aria-label="${esc(`${n}, ${card}: ${ot}`)}">
            <span class="wc-face">
                <img src="${c(`recruit-${k}`)}" alt="" loading="lazy">
                <span class="wc-plate"><b>${esc(n)}</b><small>${esc(job)}</small></span>
                <span class="wc-val">${esc(card)}</span>
            </span>
            <span class="wc-back">
                <small>Overtune</small>
                <b>${esc(ot)}</b>
                <span>${esc(text)}</span>
                <em>Value ${value} · Weight ${value}</em>
            </span>
        </button>`;

    const panels = {
        chapters: `
            <div class="wc-picks" role="tablist" aria-label="Heroes">${heroPick}</div>
            <div class="wc-chapters">${HEROES.map(chapterCard).join('')}</div>
            <div class="wc-events-legend">${EVENTS.map(([k, t, d]) => `<div class="wc-ev reveal"><i class="ev-${k}"></i><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div>
            <div class="wc-row">
                ${shot('prologue', 'Every chapter opens with a narrated prologue')}
                ${shot('map', 'The chapter map: The Garden Plains')}
                ${shot('dungeon', 'A dungeon: Heart of the Maze')}
                ${shot('node', 'A battle that chains two fights')}
                ${shot('battle', 'The fight: Theodric against Aurel')}
            </div>`,
        warband: `
            <div class="wc-split">
                <div>
                    <span class="eyebrow">Warband · Command Cap</span>
                    <h3>Recruit the whole kingdom.</h3>
                    <p class="lead">Fifty-two townsfolk, nobles and knights, one for every card in the deck, join your hero along the way, from Barnaby the baker on the 2 of Hearts to the crusaders on the aces. Special cards outside the 52 join through the story.</p>
                    <div class="wc-cap">
                        <div><b>Value</b><span>A card’s power in battle.</span></div>
                        <div><b>Weight</b><span>How much of a battle’s Command Cap it takes. It matches its value; your hero card always weighs 1.</span></div>
                        <div><b>Command Cap</b><span>Every battle sets a cap. Field your best cards without going over it.</span></div>
                    </div>
                    <p class="wc-hint">Tap a card to turn it over.</p>
                </div>
                <div class="wc-row tight">${shot('deck', 'The warband in the Deck menu')}${shot('inspector', 'A recruit: Simone, 6 of Spades')}</div>
            </div>
            <div class="wc-recruits">${RECRUITS.map(recruit).join('')}</div>`,
        overtune: `
            <div class="wc-split">
                <div>
                    <span class="eyebrow">Overtune · Limit break</span>
                    <h3>A third bar. One big moment.</h3>
                    <p class="lead">Next to OFF and DEF, the Overtune bar fills with every round: one point for a win, two for a loss. When it is full and you flip a recruit with an unlocked Overtune, the war stops: use it now, or keep the charge for a better card.</p>
                    <div class="wc-otbar"><span>OVERTUNE</span><i></i><b>+1 per win · +2 per loss</b></div>
                    <p class="lead" style="margin-top:14px">44 of the 52 recruits carry one. Unlock it once with coins or gems in the Deck menu and it is yours for every hero. Each Overtune plays its own cinematic: dice tumble, cards fly from the deck, shields slam down.</p>
                    <div class="wc-otlist">${OVERTUNES.map(([t, d]) => `<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>
                </div>
                <div class="wc-row tight">${shot('otpanel', 'The Overtune panel: Masterwork')}${shot('otcine', 'Masterwork: two dice, 3 + 5')}</div>
            </div>`,
        skills: `
            <div class="wc-split">
                <div>
                    <span class="eyebrow">Skills · Levels</span>
                    <h3>Grow from level 1 to 99.</h3>
                    <p class="lead">Every battle pays experience. As your hero levels up they learn new OFF and DEF skills: their own signature pair, then every kingdom’s version of their role, up to level 99. Before a fight you choose which OFF and which DEF to bring.</p>
                    <span class="eyebrow" style="margin-top:18px;display:block">Universal skills, any role</span>
                    <div class="wc-skills">${SKILLS.map(([k, n, lv]) => `<div class="${k === 'OFF' ? 'o' : 'd'}"><em>${k}</em><b>${esc(n)}</b><span>LV ${lv}</span></div>`).join('')}</div>
                </div>
                <div class="wc-row tight">${shot('skills', 'Battle loadout: OFF, DEF and passives')}${shot('battle', 'The Campaign arena')}</div>
            </div>`,
        enemies: `
            <div class="wc-banners">
                <article class="wc-banner reveal" style="--bc:#9442e6"><img src="${c('emblem-thralls')}" alt="" loading="lazy"><div><small>Violet banner</small><b>The Thralls</b><span>Beasts and the bewitched. Their decks burn violet.</span></div></article>
                <article class="wc-banner reveal" style="--bc:#29c7db"><img src="${c('emblem-rivals')}" alt="" loading="lazy"><div><small>Cyan banner</small><b>Rival Bands</b><span>Guards, duelists and anyone who stands in your way.</span></div></article>
            </div>
            <span class="eyebrow">Monster decks</span>
            <h3 class="wc-h3">Six races, a full 52 each.</h3>
            <p class="lead">Monsters fight with decks of their own, from a 2 to an ace, each rank band with its own art.</p>
            <div class="wc-monsters">${MONSTERS.map(([k, n]) => `<div class="wc-monster reveal" data-zoom="${c(`monster-${k}`)}" data-caption="${esc(n)}"><img src="${c(`monster-${k}`)}" alt="${esc(n)}" loading="lazy"><span>${esc(n)}</span></div>`).join('')}</div>
            <div class="wc-split" style="margin-top:28px">
                <div>
                    <span class="eyebrow">Bosses</span>
                    <h3>Win them all in a row.</h3>
                    <p class="lead">Some battles chain two fights, and every chapter ends in the boss quarters, a chain of fights with the boss at the end. Lose any one and you start over. Some leaders fight with OFF and DEF skills of their own.</p>
                </div>
                <div class="wc-row tight">${shot('node', 'Two fights in a row: Brynn, then Isolde')}</div>
            </div>`,
        spoils: `
            <div class="wc-split">
                <div>
                    <span class="eyebrow">Shop & spoils</span>
                    <h3>Stars, coins, gems and a full bag.</h3>
                    <div class="wc-cap">
                        <div><b>Three stars</b><span>Each battle has three goals, like winning with cards to spare or without losing a War. The first win pays EXP, coins and sometimes gems and items.</span></div>
                        <div><b>Bag</b><span>Use one item per round in battle: potions that fill a bar, hero drinks, shields, buffs, curses and cures. Chests on the map hold more.</span></div>
                        <div><b>Shop</b><span>Merchants sell more as your hero levels up. Coins buy the basics, gems the rare stock and Overtunes.</span></div>
                        <div><b>Lives</b><span>Five lives. Losing, restarting or leaving a battle costs one, and they come back over time.</span></div>
                    </div>
                    <div class="wc-items">${ITEMS.map(([k, n]) => `<span title="${esc(n)}"><img src="${c(`item-${k}`)}" alt="${esc(n)}" loading="lazy"></span>`).join('')}</div>
                </div>
                <div class="wc-row tight">${shot('shop', 'The shop')}${shot('node', 'Stars and first-win rewards')}</div>
            </div>`,
    };

    return `
<div class="wrap">
    ${head('Campaign', 'Six heroes. <span class="hot">Six stories.</span>', 'One hero from each kingdom leads a single-player story through chapter maps, dungeons and boss quarters, with a warband of recruits that grows card by card. In development, coming after the beta.')}
    <div class="wc-tabs" role="tablist" aria-label="Campaign">${TABS.map(([k, t], i) => `<button type="button" role="tab" data-wc="${k}"${i ? '' : ' class="on" aria-selected="true"'}>${t}</button>`).join('')}</div>
    ${TABS.map(([k], i) => `<div class="wc-panel" data-wc="${k}"${i ? ' hidden' : ''}>${panels[k]}</div>`).join('')}
</div>`;
}

export const CAMPAIGN_CSS = `
.wc-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 4px 0 22px; }
.wc-tabs button { font: inherit; font-size: 14px; font-weight: 700; color: var(--muted); cursor: pointer; padding: 8px 16px; border-radius: 999px; border: 1px solid var(--line2); background: rgba(255, 255, 255, 0.03); transition: .2s; }
.wc-tabs button:hover { color: var(--fg); }
.wc-tabs button.on { color: #1a1005; border-color: transparent; background: linear-gradient(135deg, var(--gold), var(--c)); box-shadow: 0 8px 24px -10px var(--c); }
.wc-panel { animation: wcIn .45s cubic-bezier(.2, .8, .2, 1) both; }
.wc-panel[hidden] { display: none; }
@keyframes wcIn { from { opacity: 0; transform: translateY(14px) scale(.985); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
.wc-panel h3 { font-size: clamp(24px, 3vw, 32px); margin: 6px 0 10px; }
.wc-h3 { font-size: clamp(22px, 2.6vw, 28px); margin: 6px 0 8px; }
.wd .wc-panel h3 .hot, .wd .section-head .hot { background: linear-gradient(135deg, #f3cf86, #d6a04f 55%, #b8742c); -webkit-background-clip: text; background-clip: text; color: transparent; }

/* Hero picker + chapter */
.wc-picks { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-bottom: 16px; }
.wc-pick { --fc: var(--c); position: relative; padding: 8px 6px 8px; border-radius: 18px; border: 1px solid var(--line); background: radial-gradient(120% 90% at 50% 100%, color-mix(in srgb, var(--fc) 26%, transparent), transparent 70%), var(--card); color: inherit; font: inherit; cursor: pointer; overflow: hidden; transition: transform .25s, border-color .25s, box-shadow .25s; }
.wc-pick img { width: 100%; height: 118px; object-fit: contain; object-position: bottom; transition: transform .45s cubic-bezier(.2, .8, .2, 1); filter: drop-shadow(0 6px 10px rgba(0, 0, 0, .7)); }
.wc-pick span { display: block; font-size: 13px; font-weight: 700; margin-top: 4px; color: var(--muted); }
.wc-pick:hover { transform: translateY(-3px); }
.wc-pick:hover img { transform: scale(1.08); }
.wc-pick.on { border-color: var(--fc); box-shadow: 0 16px 36px -18px var(--fc), inset 0 0 0 1px var(--fc); }
.wc-pick.on span { color: var(--fg); }
.wc-chapter { --fc: var(--c); display: grid; grid-template-columns: minmax(260px, 380px) 1fr; gap: 26px; border-radius: 26px; border: 1px solid color-mix(in srgb, var(--fc) 40%, var(--line)); background: radial-gradient(600px 300px at 100% 0%, color-mix(in srgb, var(--fc) 14%, transparent), transparent 70%), var(--win); padding: 16px; animation: wcIn .5s cubic-bezier(.2, .8, .2, 1) both; }
.wc-chapter[hidden] { display: none; }
.wc-map { position: relative; border-radius: 18px; overflow: hidden; min-height: 440px; cursor: zoom-in; border: 1px solid rgba(255, 255, 255, .1); }
.wc-map img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 100%; animation: wcPan 26s ease-in-out infinite alternate; transform: scale(1.06); }
@keyframes wcPan { from { object-position: 50% 100%; } to { object-position: 50% 0%; } }
.wc-zoom { position: absolute; right: 10px; bottom: 10px; font-size: 11px; font-weight: 700; letter-spacing: .6px; padding: 5px 10px; border-radius: 999px; background: rgba(0, 0, 0, .6); border: 1px solid rgba(255, 255, 255, .2); }
.wc-chapter-body { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.wc-chapter-body h3 { margin: 0; font-size: clamp(28px, 3.4vw, 40px); }
.wc-chapter-body h3 small { display: block; font-size: 14px; font-weight: 600; color: var(--muted); letter-spacing: .4px; margin-top: 2px; }
.wc-chapter-body blockquote { margin: 0; font-family: Georgia, "Times New Roman", serif; font-style: italic; font-size: 18px; color: var(--gold); }
.wc-ch-title small { display: block; font-size: 11px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: var(--fc); }
.wc-ch-title b { font-size: 21px; font-family: Georgia, "Times New Roman", serif; }
.wc-chapter-body p { margin: 0; color: #d3cfdf; line-height: 1.6; }
.wc-events { display: flex; flex-wrap: wrap; gap: 6px; }
.wc-events span { font-size: 12.5px; font-weight: 700; color: var(--muted); padding: 5px 11px; border-radius: 10px; border: 1px solid var(--line2); background: rgba(255, 255, 255, .03); }
.wc-events b { color: var(--fg); margin-right: 5px; }
.wc-meta { display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 13px; color: var(--dim); }
.wc-meta b { color: var(--fg); font-weight: 700; }
.wc-story { margin: 4px 0 0; border-radius: 16px; overflow: hidden; border: 1px solid var(--line); }
.wc-story img { width: 100%; display: block; height: 190px; object-fit: cover; transition: transform 6s ease; }
.wc-chapter:hover .wc-story img { transform: scale(1.06); }
.wc-events-legend { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 18px 0; }
.wc-ev { display: flex; gap: 10px; padding: 13px; border-radius: 16px; border: 1px solid var(--line); background: var(--card); }
.wc-ev i { flex: none; width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--gold); background: radial-gradient(circle, #3a2a14, #120c05); box-shadow: 0 0 14px -4px var(--gold); }
.wc-ev i.ev-battle { border-color: #e5484d; box-shadow: 0 0 14px -4px #e5484d; }
.wc-ev i.ev-dungeon { border-color: #3ddc75; box-shadow: 0 0 14px -4px #3ddc75; }
.wc-ev i.ev-shop { border-color: #5fe0ff; box-shadow: 0 0 14px -4px #5fe0ff; }
.wc-ev i.ev-boss { border-color: #b48cff; box-shadow: 0 0 14px -4px #b48cff; }
.wc-ev b { font-size: 14px; }
.wc-ev p { margin: 2px 0 0; font-size: 12.5px; color: var(--muted); line-height: 1.45; }

/* Phone rows */
.wc-row { display: flex; gap: 14px; overflow-x: auto; padding: 6px 2px 14px; scrollbar-width: none; }
.wc-row::-webkit-scrollbar { display: none; }
.wc-row.tight { justify-content: center; overflow: visible; }
.wd .wc-shot { flex: none; width: 210px; padding: 6px; border-radius: 30px; cursor: zoom-in; transition: transform .35s cubic-bezier(.2, .8, .2, 1), box-shadow .35s; }
.wd .wc-shot img { border-radius: 25px; }
.wd .wc-shot:hover { transform: translateY(-6px) scale(1.03) rotate(-.6deg); box-shadow: 0 30px 60px -28px rgba(243, 207, 134, .45); }
.wc-row.tight .wc-shot:nth-child(2) { transform: translateY(26px); }
.wc-row.tight .wc-shot:nth-child(2):hover { transform: translateY(20px) scale(1.03) rotate(.6deg); }
.wc-split { display: grid; grid-template-columns: 1fr minmax(300px, 460px); gap: 34px; align-items: center; }
.wc-cap { display: grid; gap: 8px; margin-top: 16px; }
.wc-cap div { display: grid; grid-template-columns: 120px 1fr; gap: 12px; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--line); background: rgba(255, 255, 255, .02); }
.wc-cap b { font-size: 13px; letter-spacing: .6px; text-transform: uppercase; color: var(--gold); }
.wc-cap span { font-size: 14px; color: var(--muted); line-height: 1.5; }
.wc-hint { margin: 14px 0 0; font-size: 13px; color: var(--dim); }

/* Recruit cards that flip */
.wc-recruits { display: grid; grid-template-columns: repeat(8, 1fr); gap: 10px; margin-top: 22px; perspective: 1200px; }
.wc-recruit { position: relative; aspect-ratio: 3 / 4.2; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; transform-style: preserve-3d; transition: transform .6s cubic-bezier(.2, .8, .2, 1); }
.wc-recruit:hover { transform: translateY(-6px) rotateY(8deg); }
.wc-recruit.flip { transform: rotateY(180deg); }
.wc-face, .wc-back { position: absolute; inset: 0; border-radius: 14px; overflow: hidden; backface-visibility: hidden; -webkit-backface-visibility: hidden; border: 1px solid color-mix(in srgb, var(--gold) 45%, transparent); }
.wc-face { background: radial-gradient(90% 70% at 50% 40%, rgba(255, 152, 56, .25), transparent 70%), linear-gradient(180deg, #1d1520, #0b0910); }
.wc-face img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; }
.wc-plate { position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 8px 8px; text-align: left; background: linear-gradient(transparent, rgba(6, 5, 10, .95) 45%); }
.wc-plate b { display: block; font-size: 14px; font-family: Georgia, "Times New Roman", serif; }
.wc-plate small { display: block; font-size: 10px; color: var(--muted); line-height: 1.3; }
.wc-val { position: absolute; top: 6px; left: 6px; font-size: 12px; font-weight: 800; padding: 2px 7px; border-radius: 8px; background: rgba(6, 5, 10, .75); border: 1px solid rgba(243, 207, 134, .5); color: var(--gold); }
.wc-back { transform: rotateY(180deg); display: flex; flex-direction: column; gap: 6px; padding: 12px 10px; text-align: left; background: radial-gradient(100% 70% at 50% 0%, rgba(180, 140, 255, .35), transparent 70%), linear-gradient(180deg, #1b1228, #0b0910); border-color: rgba(201, 163, 255, .6); }
.wc-back small { font-size: 9.5px; font-weight: 800; letter-spacing: 1.4px; color: #c9a3ff; }
.wc-back b { font-family: Georgia, "Times New Roman", serif; font-size: 16px; color: #fbe6b0; }
.wc-back span { font-size: 12px; color: #ddd3ec; line-height: 1.45; }
.wc-back em { margin-top: auto; font-style: normal; font-size: 10.5px; color: var(--muted); }

/* Overtune */
.wc-otbar { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; margin-top: 14px; padding: 12px 14px; border-radius: 14px; border: 1px solid rgba(201, 163, 255, .45); background: rgba(150, 100, 255, .08); }
.wc-otbar span { font-size: 12px; font-weight: 800; letter-spacing: 1.4px; color: #c9a3ff; }
.wc-otbar i { height: 10px; border-radius: 9px; background: rgba(255, 255, 255, .07); overflow: hidden; position: relative; }
.wc-otbar i::after { content: ""; position: absolute; inset: 0; border-radius: 9px; background: linear-gradient(90deg, #6b3bd6, #c9a3ff); box-shadow: 0 0 14px #a37bff; transform-origin: left; animation: wcFill 3.6s cubic-bezier(.5, 0, .2, 1) infinite; }
@keyframes wcFill { 0% { transform: scaleX(0); } 70% { transform: scaleX(1); filter: brightness(1); } 80% { filter: brightness(1.8); } 100% { transform: scaleX(1); filter: brightness(1); } }
.wc-otbar b { font-size: 12px; color: var(--muted); font-weight: 600; }
.wc-otlist { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 14px; }
.wc-otlist div { padding: 10px 12px; border-radius: 12px; border: 1px solid rgba(201, 163, 255, .22); background: rgba(150, 100, 255, .05); }
.wc-otlist b { display: block; font-size: 13.5px; color: #e6d7ff; }
.wc-otlist span { font-size: 12.5px; color: var(--muted); line-height: 1.45; }

/* Skills */
.wc-skills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 10px; }
.wc-skills div { padding: 10px 12px; border-radius: 12px; border: 1px solid var(--line); background: rgba(255, 255, 255, .02); }
.wc-skills em { font-style: normal; font-size: 10px; font-weight: 800; letter-spacing: .6px; padding: 2px 6px; border-radius: 6px; }
.wc-skills .o em { color: #ffb347; background: rgba(255, 140, 50, .14); }
.wc-skills .d em { color: #4ade80; background: rgba(74, 222, 128, .12); }
.wc-skills b { display: block; font-size: 14px; margin-top: 6px; }
.wc-skills span { font-size: 12px; color: var(--dim); }

/* Enemies */
.wc-banners { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 26px; }
.wc-banner { display: flex; gap: 16px; align-items: center; padding: 16px; border-radius: 22px; border: 1px solid color-mix(in srgb, var(--bc) 45%, var(--line)); background: radial-gradient(400px 200px at 0% 50%, color-mix(in srgb, var(--bc) 22%, transparent), transparent 70%), var(--card); }
.wc-banner img { width: 86px; height: 86px; filter: drop-shadow(0 0 18px var(--bc)); animation: wcFloat 4s ease-in-out infinite; }
.wc-banner small { display: block; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: var(--bc); }
.wc-banner b { display: block; font-size: 22px; font-family: Georgia, "Times New Roman", serif; }
.wc-banner span { font-size: 14px; color: var(--muted); }
@keyframes wcFloat { 50% { transform: translateY(-6px); } }
.wc-monsters { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-top: 14px; }
.wc-monster { position: relative; border-radius: 16px; overflow: hidden; aspect-ratio: 3 / 4; border: 1px solid rgba(148, 66, 230, .45); cursor: zoom-in; background: #120c18; }
.wc-monster img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s cubic-bezier(.2, .8, .2, 1), filter .6s; filter: saturate(.85); }
.wc-monster:hover img { transform: scale(1.12); filter: saturate(1.15); }
.wc-monster span { position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 10px 9px; font-weight: 700; font-size: 14px; background: linear-gradient(transparent, rgba(6, 5, 10, .9)); }

/* Spoils */
.wc-items { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.wc-items span { width: 58px; height: 58px; border-radius: 14px; border: 1px solid var(--line2); background: radial-gradient(circle at 50% 40%, rgba(243, 207, 134, .16), transparent 70%), var(--card); display: grid; place-items: center; transition: transform .3s; }
.wc-items span:hover { transform: translateY(-4px) rotate(-6deg) scale(1.08); }
.wc-items img { width: 44px; height: 44px; }

@media (max-width: 1100px) {
    .wc-recruits { grid-template-columns: repeat(4, 1fr); }
    .wc-events-legend { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 980px) {
    .wc-split, .wc-chapter { grid-template-columns: 1fr; }
    .wc-chapter .wc-map { max-height: 420px; aspect-ratio: auto; height: 420px; }
    .wc-monsters { grid-template-columns: repeat(3, 1fr); }
    .wc-skills { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
    .wc-picks { grid-template-columns: repeat(3, 1fr); }
    .wc-pick img { height: 92px; }
    .wc-events-legend, .wc-banners, .wc-otlist { grid-template-columns: 1fr; }
    .wc-recruits { grid-template-columns: repeat(2, 1fr); }
    .wc-cap div { grid-template-columns: 1fr; gap: 2px; }
    .wd .wc-shot { width: 170px; }
    .wc-row.tight { justify-content: flex-start; overflow-x: auto; }
    .wc-row.tight .wc-shot:nth-child(2) { transform: none; }
}
@media (prefers-reduced-motion: reduce) {
    .wc-map img, .wc-otbar i::after, .wc-banner img { animation: none; }
    .wc-panel, .wc-chapter { animation: none; }
}
`;

// Sub-tabs, the hero picker and the recruit cards.
export const CAMPAIGN_SCRIPT = `<script>
document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('campaign'); if (!root) return;
    root.addEventListener('click', (e) => {
        const tab = e.target.closest('.wc-tabs button');
        if (tab) {
            root.querySelectorAll('.wc-tabs button').forEach((b) => { const on = b === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
            root.querySelectorAll('.wc-panel').forEach((p) => { p.hidden = p.dataset.wc !== tab.dataset.wc; });
            root.querySelectorAll('.wc-panel:not([hidden]) .reveal').forEach((r) => r.classList.add('in'));
            return;
        }
        const pick = e.target.closest('.wc-pick');
        if (pick) {
            root.querySelectorAll('.wc-pick').forEach((b) => b.classList.toggle('on', b === pick));
            root.querySelectorAll('.wc-chapter').forEach((c) => { c.hidden = c.dataset.hero !== pick.dataset.hero; });
            return;
        }
        const card = e.target.closest('.wc-recruit');
        if (card) card.classList.toggle('flip');
    });
});
</script>`;
