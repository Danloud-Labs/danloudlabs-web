// =====================================================================================
// Danloud Labs website: FedLog  ->  /ios/fedlog  (also /fedlog)
// FedLog is in beta on TestFlight. When it reaches the App Store, set APP_STORE below:
// the beta buttons turn into the App Store button on their own.
// Facts come from the app (tools, paywall, Free vs Pro table, Rotation Manager); keep prices in step with it.
// Screenshots: iPhone 18 Pro simulator with the sample officer (-debugDemo 1), Dec 2026.
// =====================================================================================

import { SITE, SITE_APPS, asset } from './site-data.js';
import { ICONS, esc, sitePage } from './site-layout.js';

const APP_STORE = '';   // e.g. 'https://apps.apple.com/app/idXXXXXXXXXX' once FedLog is live
const app = SITE_APPS.find((a) => a.slug === 'fedlog');
const shot = (name) => asset(`apps/fedlog/${name}.webp`);
const small = (svg) => svg.replace('<svg', '<svg width="15" height="15"');

const BETA_MAIL = `mailto:${SITE.email}?subject=${encodeURIComponent('[FedLog] Beta access request')}&body=${encodeURIComponent('Hi Danloud Labs,\n\nI would like to join the FedLog beta.\n\nPort / Field Office:\nPosition:\n')}`;

const primaryButton = APP_STORE
    ? `<a class="btn btn-store" href="${APP_STORE}" target="_blank" rel="noopener">${ICONS.apple}<span class="two"><small>Download on the</small>App Store</span></a>`
    : `<a class="btn btn-primary" href="${BETA_MAIL}">${ICONS.mail} Request beta access</a>`;

const phone = (name, alt, cls = '') => `<span class="phone ${cls}"><img src="${shot(name)}" alt="${esc(alt)}" loading="lazy"></span>`;

const STATS = [
    ['Free', 'pay & calendar'],
    ['15 days', 'Pro free trial'],
    ['8', 'officer tools'],
    ['COPRA', 'pay rules'],
    ['4', 'calendar views'],
];

// Big feature blocks, each with its screenshot.
const BLOCKS = [
    {
        img: 'dashboard', eyebrow: 'Dashboard', title: 'Today, tomorrow and your cap at a glance.',
        text: 'Open FedLog and see your tour and overtime for today and tomorrow, with your notes, then the premium pay cap for the fiscal year and your pay for the calendar year.',
        list: ['Today and Tomorrow card with schedule, overtime and day notes', 'Premium pay cap gauge for the fiscal year, with an approved waiver', 'Lieu holiday notices worked out with OPM’s general rule', 'Annual and sick leave, use-or-lose and restored leave'],
    },
    {
        img: 'calendar', eyebrow: 'Calendar', title: 'Every day shows what it pays.',
        text: 'Your schedule with the earnings of each day, RDOs, holidays, leave and overtime. Today’s summary breaks the day into regular pay, Sunday and holiday premium, night differential and overtime.',
        list: ['Log overtime, leave, schedule changes and RDO swaps', 'Tap a day twice to write a note on it', 'Warning lights for clashes and short rest between shifts', 'Pay Period, Payroll and Fiscal views and PDF reports with Pro'],
        flip: true,
    },
    {
        img: 'onboarding-pay', eyebrow: 'Pay', title: 'Paid the COPRA way.',
        text: 'CBP Officers and Agriculture Specialists are paid premiums under COPRA (19 U.S.C. 267), not the usual title 5 rules. FedLog follows it: Sunday and holiday premium for the hours worked, the night differential by majority of the tour, and overtime at double time.',
        list: ['Sunday premium 50%, holiday premium 100%', 'Night differential 15% or 20% for the whole tour', 'OPM locality and special rate tables for your grade and step', 'Holidays declared by Executive Order, like Christmas Eve 2026'],
    },
    {
        img: 'rotation', eyebrow: 'Rotation Manager', title: 'Your rotation, filled in for the year.',
        text: 'Set your rotation once and every RDO lands on its own: standard or AWS, sliding or fixed, or a custom rotation of your own. Holidays on your days off move to their lieu day automatically.',
        list: ['Standard 8-hour and AWS 9, 10 and 12-hour schedules', 'Rotating or fixed days off, with the phase you are on', 'Federal holiday conflicts for this year and next', 'Apply a schedule change from any date'],
        flip: true,
    },
    {
        img: 'setup-grade', eyebrow: 'Guided setup', title: 'Set up in a couple of minutes.',
        text: 'A short tour shows what FedLog does, then six steps set your role, port, grade and step, tour of duty, rotation phase and leave. Your hourly rate updates as you pick your grade and step.',
        list: ['Port of Entry search by city, airport code or name', 'This week and next previewed before you finish', 'EOD date and prior service set your leave accrual', 'Leave balances can wait: a notice reminds you'],
    },
];

const TOOLS = [
    ['swap', 'Swap Center', 'Browse mutual transfer requests from officers nationwide. Posting and answering swaps comes with Pro.', '#4f8cff', true],
    ['team', 'Teammates', 'See who is on shift at your port. Connecting with teammates comes with Pro, and nothing is shared without your consent.', '#ff6fb0', true],
    ['chart', 'Port Comparison', 'Compare base salaries, locality rate adjustments and premium pay cap projections across Ports of Entry.', '#e0b84a', false],
    ['contacts', 'Directory', 'Phone numbers, operational hours and physical addresses of all Ports of Entry and Field Offices.', '#4ade80', false],
    ['book', 'Literature', 'A digital pocket field guide compiled from official sources for rapid reference on immigration laws, admissibility and regulations.', '#b48cff', false],
    ['retire', 'Retirement', 'LEO pension estimates, TSP withdrawal rules, FERS supplements and retirement agency directories.', '#5fe0ff', false],
    ['medic', 'Officer Safety & Medical', 'Tactical trauma protocols (M.A.R.C.H.), CPR pulse, CDC pet screener, port health stations with GPS and DOL OWCP injury claims.', '#f87171', false],
    ['heart', 'Benefits & Health', 'Compare federal health plans side by side, analyze dental and vision coverage, estimate family costs and FEHB retirement rules.', '#a78bfa', false],
];

// What stays free: everything that keeps pay right.
const FREE = [
    ['Pay, premiums and the cap', 'Every premium worked out for your tour, and the premium pay cap tracker.'],
    ['Calendar, notes and alerts', 'Log overtime, leave and schedule changes; warning lights and day notes.'],
    ['Ticket Editor', 'Review and fix any overtime ticket, old ones included.'],
    ['This year’s holidays and lieu days', 'Plus one custom rotation and a look at the Swap Center and Teammates.'],
];

const PRO = [
    ['Planning', 'Upcoming days, next year’s holidays and conflicts, cap projection, past and future pay periods.'],
    ['Pay Period, Payroll & Fiscal views', 'The same days grouped the way your checks and the cap count them.'],
    ['PDF reports', 'Annual Earnings Report and Pay Period Calendar.'],
    ['Your port', 'Post and answer swaps, connect with teammates, and Port Comparison.'],
    ['Every tool', 'Retirement, Benefits & Health, Officer Safety & Medical, Directory and Literature.'],
    ['Unlimited custom rotations', 'As many rotations as you need.'],
];

const GALLERY = [
    ['welcome', 'Welcome'], ['dashboard', 'Dashboard'], ['calendar', 'Calendar'], ['rotation', 'Rotation'],
    ['tools', 'Tools'], ['onboarding-holidays', 'Holidays and the cap'], ['setup-phase', 'Rotation phase in setup'],
    ['free-vs-pro', 'Free and Pro'], ['settings', 'Profile & pay settings'],
];

const body = `
<main class="product" style="--c:#e0b84a;--c2:#4f8cff">
<section class="p-hero">
    <div class="bg"></div>
    <div class="wrap">
        <div>
            <div class="who"><img src="${app.icon}" alt="FedLog icon"><div><b style="font-size:17px">FedLog</b><small>Secure Duty &amp; Premium Tracker</small></div></div>
            <h1>Your duty. Your pay. <span class="hot" style="background:linear-gradient(135deg,#f7d774,#e0b84a 55%,#c9922e);-webkit-background-clip:text;background-clip:text">Your port.</span></h1>
            <p class="lead">FedLog is the shift and pay companion for CBP Officers and Agriculture Specialists at the Ports of Entry. See what every shift pays under COPRA, track your premium pay cap, plan your rotation and keep the tools you use on duty in one secure app.</p>
            <div class="badges">
                <span class="hot" style="color:#1a1405">Beta on TestFlight</span><span>iPhone</span><span>COPRA pay rules</span><span>No account needed</span><span>Verified community</span>
            </div>
            <div class="cta-row" style="margin-top:24px">
                ${primaryButton}
                <a class="btn btn-ghost" href="#tools">Explore the tools</a>
            </div>
            <p class="note">${APP_STORE ? 'Free download. Pay, calendar and the cap stay free; try FedLog Pro free for 15 days.' : 'FedLog is in beta testing and coming soon to the App Store. Officers can ask to join the beta.'}</p>
        </div>
        <div class="devices" aria-hidden="true">
            ${phone('calendar', '', 'back')}
            ${phone('dashboard', '', 'front')}
        </div>
    </div>
    <div class="wrap" style="display:block">
        <div class="p-stats">${STATS.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
    </div>
</section>

<section id="features">
    <div class="wrap">
        ${BLOCKS.map((b) => `
        <div class="split-feature reveal${b.flip ? ' flip' : ''}">
            <div>
                <span class="eyebrow">${esc(b.eyebrow)}</span>
                <h3>${esc(b.title)}</h3>
                <p class="lead">${esc(b.text)}</p>
                <ul class="checks">${b.list.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
            </div>
            ${phone(b.img, b.eyebrow)}
        </div>`).join('')}
    </div>
</section>

<section id="tools" style="padding-top:20px">
    <div class="wrap">
        <div class="section-head reveal">
            <div>
                <span class="eyebrow">FedLog utilities</span>
                <h2>Eight tools for the job.</h2>
                <p class="lead">Reference, community and safety tools built around the work at the Ports of Entry. They come with FedLog Pro; anyone can look around the Swap Center and Teammates.</p>
            </div>
        </div>
        <div class="tools-grid">${TOOLS.map(([icon, name, text, color, verified]) => `
            <div class="tool reveal" style="--tc:${color}"><span class="ic">${ICONS[icon]}</span><span><b>${esc(name)}</b><p>${esc(text)}</p>${verified ? '<span class="lock">Verified officers only</span>' : ''}</span></div>`).join('')}
        </div>
    </div>
</section>

<section id="community" style="padding-top:10px">
    <div class="wrap">
        <div class="card reveal" style="display:grid;grid-template-columns:auto 1fr;gap:20px;align-items:center;padding:28px">
            <span style="width:64px;height:64px;border-radius:18px;display:grid;place-items:center;color:#e0b84a;background:rgba(224,184,74,.12);border:1px solid rgba(224,184,74,.3)">${ICONS.shield.replace('<svg', '<svg width="32" height="32"')}</span>
            <div>
                <span class="eyebrow">Verified community</span>
                <h3 style="font-size:22px;margin:6px 0 8px">Only officers in the Swap Center and Teammates.</h3>
                <p style="margin:0;color:var(--muted)">The community features need a FedLog account verified with an official <b style="color:var(--fg)">@dhs.gov</b> or <b style="color:var(--fg)">@cbp.dhs.gov</b> email address, with a code sent to that address. Everything else works on your iPhone without an account.</p>
            </div>
        </div>
    </div>
</section>

<section id="screens" style="padding-top:20px">
    <div class="wrap">
        <div class="section-head"><div><span class="eyebrow">Screenshots</span><h2>A closer look</h2></div></div>
        <div class="shots phones">${GALLERY.map(([n, cap]) => `<span class="phone" data-zoom="${shot(n)}" data-caption="${esc(cap)}"><img src="${shot(n)}" alt="${esc(cap)}" loading="lazy"></span>`).join('')}</div>
    </div>
</section>

<section id="pricing">
    <div class="wrap">
        <div class="section-head reveal">
            <div><span class="eyebrow">Free and Pro</span><h2>Free where it counts. Pro for the rest.</h2>
            <p class="lead">Everything that keeps your pay right is free. FedLog Pro adds planning, reports, your port and every tool: try it free for 15 days, then keep it with a monthly or yearly subscription through the App Store.</p></div>
        </div>
        <div class="pricing" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
            <div class="plan reveal">
                <span class="eyebrow">Free</span>
                <div class="price">$0 <small>forever</small></div>
                <ul style="margin-top:12px">${FREE.map(([t, d]) => `<li><span><b style="color:var(--fg)">${esc(t)}</b><br><span style="color:var(--muted);font-size:13.8px">${esc(d)}</span></span></li>`).join('')}</ul>
            </div>
            <div class="plan reveal">
                <span class="eyebrow">FedLog Pro</span>
                <div class="price">$4.99 <small>per month</small></div>
                <div class="price" style="font-size:30px;margin-top:0">$29.99 <small>per year</small></div>
                <p style="margin-top:10px">Start with the 15-day free trial. Subscriptions renew automatically until you cancel; manage or cancel anytime in Settings → [your name] → Subscriptions.</p>
                <div class="foot">US prices; they may vary by country.</div>
            </div>
            <div class="plan pro reveal">
                <span class="eyebrow">Pro adds</span>
                <ul style="margin-top:12px">${PRO.map(([t, d]) => `<li><span><b style="color:var(--fg)">${esc(t)}</b><br><span style="color:var(--muted);font-size:13.8px">${esc(d)}</span></span></li>`).join('')}</ul>
                <div class="cta-row" style="justify-content:flex-start;margin-top:20px">${primaryButton}</div>
            </div>
        </div>
    </div>
</section>

<section style="padding-top:10px">
    <div class="wrap">
        <div class="disclaimer">${ICONS.diamond}<span>FedLog is an independent app by Danloud Labs LLC. It is not affiliated with, endorsed by or connected to U.S. Customs and Border Protection, the Department of Homeland Security or any government agency. Pay, leave and retirement figures are estimates for planning; your official earnings and leave statements are the final word.</span></div>
    </div>
</section>

<section>
    <div class="wrap duo">
        <div class="card">
            <span class="eyebrow">Beta</span>
            <h3 style="font-size:22px;margin:8px 0 10px">Testing FedLog?</h3>
            <p style="color:var(--muted);margin:0 0 14px">Send feedback right from TestFlight: take a screenshot in FedLog and tap Share Beta Feedback. Or write to us.</p>
            <a class="btn btn-ghost btn-sm" href="/support#fedlog">FedLog support ${small(ICONS.arrow)}</a>
        </div>
        <div class="card">
            <span class="eyebrow">Privacy</span>
            <h3 style="font-size:22px;margin:8px 0 10px">Your data, protected</h3>
            <p style="color:var(--muted);margin:0 0 14px">Your schedule, pay and leave stay on your iPhone. Only what you choose to share in the Swap Center and Teammates goes to your FedLog account, and sharing is off until you turn it on.</p>
            <a class="btn btn-ghost btn-sm" href="/privacy">Privacy Policy ${small(ICONS.arrow)}</a>
        </div>
    </div>
</section>
</main>
<div class="lb" id="lb"><img alt=""></div>`;

const script = `<script>
document.addEventListener('DOMContentLoaded', () => {
    const lb = document.getElementById('lb'), img = lb.querySelector('img');
    document.addEventListener('click', (e) => {
        const t = e.target.closest('[data-zoom]');
        if (t) { img.src = t.dataset.zoom; img.alt = t.dataset.caption || ''; lb.classList.add('open'); return; }
        if (lb.classList.contains('open')) lb.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('open'); });
});
</script>`;

export const htmlFedLog = sitePage({
    title: 'FedLog · Secure Duty & Premium Tracker',
    description: 'FedLog for iPhone: pay under COPRA, premium pay cap tracking, shift rotations, lieu holidays, leave and eight officer tools for CBP Officers and Agriculture Specialists. Now in beta.',
    path: '/ios/fedlog',
    ogImage: shot('dashboard'),
    icon: app.icon,
    active: 'apps',
    back: { href: '/ios-apps', label: 'iOS Apps' },
    head: script,
    body,
});
