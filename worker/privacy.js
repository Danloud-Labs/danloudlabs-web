// =====================================================================================
// Danloud Labs website: Privacy Policy  ->  /privacy  (also /privacy-policy, /privacy/hazmat)
// The policy text is legal text: change it only on purpose, and update LAST_UPDATED.
// =====================================================================================

import { SITE, SITE_APPS } from './site-data.js';
import { ICONS, sitePage } from './site-layout.js';

const EFFECTIVE = 'August 24, 2026';
const LAST_UPDATED = 'December 27, 2026';

const app = (slug) => SITE_APPS.find((a) => a.slug === slug);

// Apps covered, in the order the policy lists them.
const COVERED = [
    ['hazmat-scanner', '<strong>HazMat Scanner</strong>'],
    ['fedlog', '<strong>FedLog</strong>'],
    ['aura-calendar', '<strong>AURA Calendar</strong> (iPhone, iPad and Apple TV)'],
    ['wardecks', '<strong>WarDecks: Leagues</strong>'],
    ['myplantsimulator', '<strong>My Plant Simulator</strong>'],
];

const PERMISSIONS = [
    ['camera', 'Camera:', "Used for on-device scanning features (e.g., placard recognition). Images are processed locally using Apple's Vision framework and are never uploaded, stored, or shared. In FedLog, the camera can also take a profile photo; that photo leaves your device only if you add it to your FedLog community profile (see section 4)."],
    ['photo', 'Photo Library:', 'Used to scan from saved images, or to add photos to your own notes and journal entries. Selected images stay on your device. In FedLog, you can pick a profile photo, which leaves your device only if you add it to your FedLog community profile (see section 4).'],
    ['calendar', 'Calendars:', 'Used to show the events from the calendars you choose. In AURA Calendar you can also create and edit events in a calendar you pick. Your events stay in your calendars and are never sent to us.'],
    ['check', 'Reminders:', 'In AURA Calendar, used to keep your tasks in step with the Reminders lists you choose.'],
    ['pin', 'Location:', 'In AURA Calendar, used to show the local weather for weather themes and widgets, and for location-based reminders that alert you when you arrive at or leave a place. "Always" access is only needed so a location reminder can alert you while the app is closed. Your location is never sent to us.'],
    ['mic', 'Microphone:', 'In AURA Calendar, used only to record the voice memos you add to your journal entries. Recordings stay on your device and in your own iCloud. In My Plant Simulator, used only while you record a song for your plants; songs stay on your device (see <a href="#myplantsimulator">section 6</a>).'],
    ['bell', 'Notifications and Alarms:', 'Used to alert you about your events and tasks, and in AURA Calendar to sound alarms for tasks you mark as urgent. In My Plant Simulator, used to remind you when a plant needs water.'],
    ['wave', 'Siri and Shortcuts:', "In AURA Calendar, lets you add events and tasks or ask for today's agenda by voice. Requests are handled by Apple under Apple's privacy policy."],
    ['heart', 'Apple Health:', 'In AURA Calendar, used only by the optional Aura Cycle and Aura Sleep features, and only after you turn them on. Health data is read from and saved to Apple Health on your device and is never sent to us. See <a href="#aura-health">section 3</a>.'],
    ['lock', 'Face ID:', 'In AURA Calendar, used only if you turn on "Lock with Face ID" for Aura Cycle. Face ID is handled entirely by iOS; the app only learns whether you were recognized.'],
];

const SECTIONS = [
    ['data-collection', 'Data Collection', `
        <p>Our applications are designed with a privacy-first approach. We do not sell your personal data, we do not use it for advertising, and we do not track you across apps or websites.</p>
        <p>HazMat Scanner, AURA Calendar and My Plant Simulator do not collect any personal data, and we do not receive any information about you or how you use them. There are no accounts to create in these apps.</p>
        <p>WarDecks: Leagues keeps your online game save (your heroes, gems, coins, items and matches) on our server, tied to your Game Center player, so it can be played online and restored on any device. What it keeps and how to delete it is described in <a href="#wardecks">section 5</a>.</p>
        <p>FedLog works the same way unless you choose to use its optional community features (the Swap Center and Teammates). Those features require a FedLog account, and the information you provide for them is described in <a href="#fedlog">section 4</a>.</p>
        <h3>Information We Do NOT Collect</h3>
        <ul>
            <li>Names, email addresses, or contact information (unless you choose to write to us for support, or create a FedLog account; WarDecks: Leagues keeps only your Game Center nickname)</li>
            <li>Location data (when an app uses your location, it is used on your device and is never sent to us)</li>
            <li>Your calendar events, reminders, tasks, notes, journal entries, voice memos, or the songs you record in My Plant Simulator (in FedLog, your schedule, pay and leave stay on your device unless you choose to share parts of your schedule in Teammates)</li>
            <li>Browsing or search history</li>
            <li>Device identifiers for tracking purposes</li>
            <li>Photos, videos, or camera data beyond on-device processing (except a FedLog profile photo you choose to add to your community profile)</li>
            <li>Health, financial, or biometric data (AURA Calendar's optional Aura Cycle and Aura Sleep features keep what you log in Apple Health and on your device; see <a href="#aura-health">section 3</a>)</li>
            <li>Usage analytics or crash reports</li>
        </ul>`],
    ['permissions', 'Device Permissions', `
        <p>Some of our apps may ask for the following permissions. Each one is optional: if you decline, the rest of the app keeps working. Everything they give access to is used on your device and is never sent to us.</p>
        <ul class="perms">
            ${PERMISSIONS.map(([icon, name, text]) => `<li><span class="ic">${ICONS[icon]}</span><span><strong>${name}</strong> ${text}</span></li>`).join('\n            ')}
        </ul>`],
    ['aura-health', 'AURA Calendar: Aura Cycle and Aura Sleep', `
        <p>Aura Cycle (period and cycle tracking) and Aura Sleep (sleep on your calendar) are optional, free features of AURA Calendar. They are <strong>off</strong> until you turn them on in AURA Calendar's Settings, and Apple Health permission is asked separately for each one when you do. You can turn them off at any time.</p>
        <h3>What is read from and saved to Apple Health</h3>
        <ul>
            <li><strong>Aura Cycle:</strong> menstrual flow, spotting, symptoms (such as cramps, headache, bloating, fatigue or hot flashes), sexual activity and whether protection was used, and your daily mood (State of Mind).</li>
            <li><strong>Aura Sleep:</strong> sleep analysis (hours asleep, bedtime, wake-up and sleep stages) recorded by your Apple Watch, iPhone or other apps, and the sleep hours you enter by hand.</li>
        </ul>
        <p>This data stays in Apple Health on your device, under Apple's protections. AURA Calendar only changes what it wrote itself; data from other apps is read, never edited or deleted. If you turned on Health in iCloud in iOS, Apple keeps Health in sync across your devices under <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Apple's Privacy Policy</a>.</p>
        <h3>What stays only on your iPhone</h3>
        <p>A few details have no place in Apple Health: period color, "any bleeding", consistent partner, observations, notes, how you woke up and last night's tags. AURA Calendar keeps them only on that iPhone, encrypted with a key stored in the device's Keychain. They are not synced to iCloud, not included in device backups, and not available to the widget.</p>
        <h3>What we never do</h3>
        <ul>
            <li>Health data is never sent to Danloud Labs or to any server, and we cannot see it.</li>
            <li>It is never used for advertising, marketing or data mining, and never shared with or sold to third parties.</li>
            <li>It is never stored in iCloud by AURA Calendar.</li>
            <li>Intimacy is never shown on widgets or the lock screen. The optional morning reminder never mentions your health.</li>
        </ul>
        <h3>Estimates, not medical advice</h3>
        <p>Predicted periods and fertile windows are estimates based only on your own history. They are not a method of birth control, and Aura Cycle and Aura Sleep are not medical devices. For medical questions, talk to a doctor.</p>
        <h3>Deleting it</h3>
        <p>Use <strong>Clear day</strong> (Aura Cycle) or <strong>Clear</strong> (Aura Sleep) in the log to remove what you logged that day. Everything AURA Calendar saved in Apple Health can also be deleted in the Health app. Deleting AURA Calendar deletes the details kept only on your iPhone; what is in Apple Health stays there until you delete it in Health.</p>`],
    ['fedlog', 'FedLog Account and Community Features', `
        <p>Most of FedLog works on your iPhone without an account: your schedule, rotations, pay, premium pay cap, leave balances and requests are stored only on your device. The Swap Center and Teammates are optional community features for federal officers. If you choose to use them, you create a FedLog account and the information below is stored on our behalf by Google Firebase (Firebase Authentication and Cloud Firestore).</p>
        <h3>Your account and verification</h3>
        <ul>
            <li><strong>Sign-in:</strong> an email address and password, or Sign in with Apple. Passwords are handled by Firebase Authentication; we never see them. With Sign in with Apple, Apple may share a private relay email address with us instead of your own.</li>
            <li><strong>Officer verification:</strong> the community features are limited to verified officers. You enter an official <strong>@dhs.gov</strong> or <strong>@cbp.dhs.gov</strong> email address and we send it a 6-digit code through our email provider, Twilio SendGrid. The code expires after 15 minutes and is then deleted. Email accounts that are never verified are deleted automatically.</li>
            <li><strong>Account record:</strong> a user ID, your email address, whether you are verified, and whether you have an active FedLog Pro subscription (so Pro features can be unlocked). Subscriptions are processed by Apple; we never see your payment details.</li>
        </ul>
        <h3>What you choose to share</h3>
        <ul>
            <li><strong>Community profile:</strong> your name, role, field office and port of entry, and a profile photo if you add one.</li>
            <li><strong>Swap Center:</strong> if you publish a transfer request, your current and desired ports, and only the contact details you choose to show (work email, personal email and/or phone number). If you send a swap request, it includes your name, ports and the contact details you choose to share with that officer.</li>
            <li><strong>Teammates:</strong> sharing is off until you turn it on. When it is on, your tour of duty, rotation and regular days off are shared, plus only the types of leave, overtime and remarks you select. You can turn sharing off at any time.</li>
        </ul>
        <h3>Who can see it</h3>
        <p>What you share is visible to other signed-in FedLog users: Swap Center posts to officers browsing the Swap Center, and Teammates entries to colleagues at your port of entry. Swap requests are delivered to the officer you send them to. We do not sell this information or use it for advertising.</p>
        <h3>Keeping and deleting it</h3>
        <p>Your community data is kept while your account exists. You can edit your profile, remove your Swap Center post or turn off Teammates sharing in the app. To delete everything, use <strong>Delete Account</strong> in FedLog's settings: it permanently deletes your account, your profile, your Swap Center post, your Teammates entry and the swap requests you sent or received. You can also ask us to delete it at the email below.</p>
        <p>FedLog is an independent app by Danloud Labs LLC and is not affiliated with or endorsed by U.S. Customs and Border Protection, the Department of Homeland Security or any government agency. Using a government email address only verifies that you are an officer; we do not share your information with any agency.</p>`],
    ['wardecks', 'WarDecks: Leagues Online Save', `
        <p>WarDecks: Leagues is played online. When you enter Leagues, the app signs you in with <strong>Apple Game Center</strong> and our server creates a game account for you. There is no email or password: Game Center tells us only that you are a verified player. The account and your save are stored on our game servers, run by a cloud hosting provider on our behalf.</p>
        <h3>What we keep</h3>
        <ul>
            <li><strong>Account:</strong> a random player ID created by our server, your Game Center player ID (the one Apple gives to Danloud Labs games, used to find your save when you sign in) and your Game Center nickname.</li>
            <li><strong>Game save:</strong> your gems, coins, factions, heroes and their ranks, items, blessings, decks, player card and titles, daily rewards and summons.</li>
            <li><strong>Matches:</strong> your ranked matches against the computer or other players: heroes used, result, date and rank points won or lost.</li>
            <li><strong>Purchases:</strong> for each In-App Purchase, the transaction ID that Apple signs, the product, the date and whether it was a test purchase, so we can credit it once and only to you. We never receive your payment details, name, email or Apple Account.</li>
        </ul>
        <p>The country your connection comes from is checked when you open a summon, only to switch summons off where the law does not allow them. It is not stored. We do not keep your IP address, location, contacts or device identifiers, and nothing is used for advertising or tracking.</p>
        <h3>Who can see it</h3>
        <p>In online matches and rankings, other players see your Game Center nickname, your player card, the heroes you play and your results. A match you played against another player also appears in their match history.</p>
        <h3>Keeping and deleting it</h3>
        <p>Your save is kept while your account exists. To delete it, open <strong>Settings</strong> in WarDecks: Leagues and use <strong>Delete Account</strong> under Leagues Account: it permanently erases your account, your save, your match history and your purchase records from our server. Matches you played against other players stay in their history without your name. Purchases are not refunded; Apple keeps its own record of them under its policy. You can also ask us to delete your account at the email below. Deleting the app alone does not delete your online save.</p>`],
    ['myplantsimulator', 'My Plant Simulator', `
        <p>My Plant Simulator is played entirely on your iPhone. There is no account and no sign-in, the game has no ads, and we do not collect any data from it.</p>
        <h3>What stays on your iPhone</h3>
        <ul>
            <li><strong>Your garden:</strong> your plants, homes, coins, level, items and settings.</li>
            <li><strong>Your plant photos:</strong> pictures and timelapses the game makes of your virtual plants. The game does not use your camera or read your photo library.</li>
            <li><strong>Your songs:</strong> if you choose to sing to a plant, the game asks for the microphone and records only between the moment you start and stop a song. Songs are saved on your iPhone and are never uploaded; we cannot hear them.</li>
        </ul>
        <p>If you back up your iPhone, Apple may include this data in your own backup, under <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Apple's Privacy Policy</a>. We have no access to it.</p>
        <h3>Reminders</h3>
        <p>If you allow notifications, the game reminds you when a plant needs water. Reminders are created on your iPhone; no server is involved.</p>
        <h3>Coin packs</h3>
        <p>Coin packs are optional In-App Purchases processed by Apple. To add your coins only once, the game keeps Apple's transaction ID on your iPhone. We never receive your payment details, name, email or Apple Account from the game.</p>
        <h3>Sharing</h3>
        <p>A photo or timelapse leaves the game only when you tap Share and choose where to send it.</p>
        <h3>Deleting it</h3>
        <p>You can delete any photo or song in the game. Deleting the app deletes your whole garden, photos and songs from your iPhone. You can turn off the microphone or notifications at any time in the iPhone's Settings.</p>`],
    ['third-parties', 'Apple Services and Third Parties', `
        <p>Our apps do not include any third-party analytics SDKs, advertising frameworks, crash reporting tools, or tracking technologies. We do not sell or share your data with third parties for advertising or any other purpose of their own.</p>
        <p>FedLog's optional community features use two service providers that process data only on our behalf: <strong>Google Firebase</strong> (account sign-in and the community database) and <strong>Twilio SendGrid</strong> (sending the verification code to your government email address). See <a href="#fedlog">section 4</a>.</p>
        <p>WarDecks: Leagues stores your online save on our game servers, run by a cloud hosting provider that processes it only on our behalf. See <a href="#wardecks">section 5</a>.</p>
        <p>Some features use services provided by Apple, which handles that information under <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Apple's Privacy Policy</a>:</p>
        <ul>
            <li><strong>Weather (Apple WeatherKit):</strong> to show the weather, AURA Calendar sends your approximate location to Apple's weather service. Danloud Labs does not receive it.</li>
            <li><strong>iCloud:</strong> see <a href="#data-storage">Data Storage</a> below.</li>
            <li><strong>Game Center:</strong> WarDecks: Leagues signs you in with Game Center. Apple confirms you are a verified player and shares your player ID for our games and your nickname.</li>
            <li><strong>In-App Purchases:</strong> purchases are processed by Apple through the App Store. We never see your payment details, name, or Apple Account.</li>
        </ul>`],
    ['data-storage', 'Data Storage', `
        <p>Any data you create in our apps (such as events, tasks, notes, journal entries, schedules, preferences, or settings) is stored locally on your device. Apart from FedLog's optional community features, which use Google Firebase as described in <a href="#fedlog">section 4</a>, and the WarDecks: Leagues online save, which is stored on our game servers as described in <a href="#wardecks">section 5</a>, we do not operate servers that receive or store user data.</p>
        <p>Where cloud-based features exist (such as iCloud sync in AURA Calendar), data is transmitted directly between your devices and your own iCloud account, under Apple's own privacy policy. Danloud Labs LLC does not have access to this data. Aura Cycle and Aura Sleep are the exception: AURA Calendar never puts them in iCloud (see <a href="#aura-health">section 3</a>).</p>
        <p>AURA Calendar downloads themes (artwork and music) from our content server. These downloads only request the theme files and do not include any personal information.</p>`],
    ['children', "Children's Privacy", `
        <p>Our apps do not knowingly collect personal information from children under the age of 13, and they do not contain ads. FedLog's community features are intended only for adult federal employees with an official government email address. WarDecks: Leagues keeps only the game save described in <a href="#wardecks">section 5</a> and shows other players nothing but your Game Center nickname, player card and results; Game Center's own settings, including Apple's parental controls, decide whether a child can play with others. Our other apps have no social features or any mechanism to collect personal data from any user.</p>`],
    ['security', 'Security', `
        <p>Data on your device benefits from the security protections built into iOS, iPadOS and tvOS, including device encryption and app sandboxing, and data in iCloud is protected by Apple. The Aura Cycle and Aura Sleep details that Apple Health has no place for are also encrypted by AURA Calendar itself, with a key kept in this device's Keychain. FedLog community data is encrypted in transit and at rest by Google Firebase and protected by access rules that allow only signed-in FedLog users to read it and only you to change your own profile and Teammates entry. The WarDecks: Leagues save travels only over encrypted connections (HTTPS) and is stored on our game servers; the app's session key is kept in the device's Keychain, and our server keeps only a one-way hash of it. Apart from that data, our apps do not transmit personal data to us, so there is nothing else on our side that could be exposed.</p>`],
    ['your-rights', 'Your Rights', `
        <p>For HazMat Scanner, AURA Calendar and My Plant Simulator, we hold no personal data about you to access, correct, or delete. You can delete your own data at any time by deleting it in the app, deleting the app, or removing the app's data from your iCloud settings. What Aura Cycle and Aura Sleep saved in Apple Health can be reviewed and deleted in the Health app at any time.</p>
        <p>If you have a FedLog account, you can see and correct your community information in the app, stop sharing it at any time, and permanently delete your account and its data with <strong>Delete Account</strong> in FedLog's settings. You can also write to us to request a copy of your FedLog data or its deletion, and we will respond within 30 days.</p>
        <p>For WarDecks: Leagues, you can permanently delete your account and online save with <strong>Delete Account</strong> in the app's Settings (see <a href="#wardecks">section 5</a>), or write to us to request a copy of your save or its deletion, and we will respond within 30 days. If you have any concerns, you may contact us at any time.</p>`],
    ['changes', 'Changes to This Policy', `
        <p>We may update this Privacy Policy from time to time. Any changes will be reflected on this page with an updated date. Continued use of our apps after changes constitutes acceptance of the updated policy.</p>`],
    ['contact', 'Contact Us', `
        <p>If you have any questions about this Privacy Policy or our apps, please contact us:</p>
        <ul>
            <li><strong>Email:</strong> <a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><strong>Developer:</strong> Danloud Labs LLC</li>
        </ul>`],
];

const GLANCE = [
    ['user', 'No accounts needed', 'Only FedLog’s community features and the WarDecks: Leagues online save use one.'],
    ['eye', 'No tracking', 'No analytics, ads or crash reporting tools.'],
    ['lock', 'Never sold', 'We do not sell your data or use it for ads.'],
    ['device', 'Stays with you', 'Your data stays on your device and in your own iCloud, unless you share it or play WarDecks: Leagues online.'],
];

const body = `
<main>
<section class="page-head">
    <div class="wrap">
        <span class="eyebrow">Legal</span>
        <h1>Privacy Policy</h1>
        <p class="lead">Your privacy is important to us. This policy explains what data our apps collect, how it is used, and your rights.</p>
        <div class="dates"><span>Effective Date: <b>${EFFECTIVE}</b></span><span>Last Updated: <b>${LAST_UPDATED}</b></span></div>
    </div>
</section>

<section style="padding-top:34px">
    <div class="wrap legal">
        <nav class="toc" aria-label="Sections">
            <b>On this page</b>
            ${SECTIONS.map(([id, title], i) => `<a href="#${id}">${i + 1}. ${title}</a>`).join('\n            ')}
        </nav>

        <div class="legal-doc">
            <div class="glance">
                ${GLANCE.map(([icon, title, text]) => `<div class="card"><div class="ic">${ICONS[icon]}</div><b>${title}</b><span>${text}</span></div>`).join('\n                ')}
            </div>

            <div class="card block">
                <p>Danloud Labs LLC ("we", "us", "our") develops and publishes applications for iPhone, iPad and Apple TV. This Privacy Policy applies to all applications published by Danloud Labs LLC, including but not limited to:</p>
                <ul class="covered">
                    ${COVERED.map(([slug, label]) => `<li><img src="${app(slug).icon}" alt="">${label}</li>`).join('\n                    ')}
                </ul>
            </div>

            ${SECTIONS.map(([id, title, html], i) => `
            <article class="card block" id="${id}">
                <h2><span class="n">${i + 1}</span>${title}</h2>
                ${html}
            </article>`).join('')}
        </div>
    </div>
</section>
</main>`;

// Highlights the section being read in the side index.
const tocScript = `<script>
document.addEventListener('DOMContentLoaded', () => {
    const links = [...document.querySelectorAll('.toc a')];
    if (!('IntersectionObserver' in window) || !links.length) return;
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) links.forEach((a) => a.classList.toggle('on', a === byId.get(e.target.id)));
    }), { rootMargin: '-20% 0px -70% 0px' });
    byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
});
</script>`;

export const htmlPrivacy = sitePage({
    title: 'Privacy Policy · Danloud Labs LLC',
    description: 'Privacy Policy for the apps published by Danloud Labs LLC: HazMat Scanner, FedLog, AURA Calendar, WarDecks: Leagues and My Plant Simulator. No tracking, no ads, no data sold; AURA Calendar Health features, FedLog community features and the WarDecks: Leagues online save explained.',
    path: '/privacy',
    active: 'privacy',
    back: { href: '/', label: 'Home' },
    head: tocScript,
    body,
});
