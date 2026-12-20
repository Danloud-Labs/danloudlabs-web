// =====================================================================================
// Danloud Labs website: Android apps  ->  /android-apps  (also /android)
// No Android app is out yet: the page says so and points to the apps that are.
// =====================================================================================

import { SITE } from './site-data.js';
import { ICONS, sitePage } from './site-layout.js';

const NOTIFY_MAIL = `mailto:${SITE.email}?subject=${encodeURIComponent('[Android] Keep me posted')}&body=${encodeURIComponent('Hi Danloud Labs,\n\nPlease let me know when your first Android app is available.\n')}`;

const body = `
<main>
<section class="page-head">
    <div class="wrap">
        <span class="eyebrow">Technology &amp; Apps</span>
        <h1>Android Applications</h1>
        <p class="lead">Our first Android apps are on the way. Until then, every Danloud Labs app is available for iPhone, iPad and Mac.</p>
        <div class="cta-row" style="justify-content:flex-start;margin-top:24px;flex-wrap:wrap;gap:12px">
            <a class="btn btn-primary" href="/ios-apps">${ICONS.phone} See the iOS apps</a>
            <a class="btn btn-ghost" href="/macos-apps">${ICONS.mac} See the Mac apps</a>
            <a class="btn btn-ghost" href="${NOTIFY_MAIL}">${ICONS.mail} Get notified</a>
        </div>
    </div>
</section>
</main>`;

export const htmlAndroid = sitePage({
    title: 'Android Applications · Danloud Labs',
    description: 'Android apps by Danloud Labs LLC are coming soon. Explore our iOS and Mac apps in the meantime.',
    path: '/android-apps',
    active: 'apps',
    back: { href: '/', label: 'Home' },
    body,
});
