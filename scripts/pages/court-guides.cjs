// 由球場資料算出來的三種頁面，預渲染給搜尋引擎看的版本：
//   /courts/<行政區>   src/utils/districtData.ts   React 版 src/pages/DistrictCourts.tsx
//   /courts/fees       src/utils/courtFees.ts      React 版 src/pages/CourtFees.tsx
//   /courts/sessions   src/utils/sessionBoard.ts   React 版 src/pages/SessionBoard.tsx
//
// 標題、描述、統計、常見問題都來自左邊那支 TS，兩個版本不會各說各話。
// 這裡只負責排成 HTML。要改文字請改 TS，要改版面才改這裡和 React 頁。
const { loadTsModule } = require('../load-ts.cjs');

const SITE = 'https://picklemastertw.com';
const HOME = { name: '首頁', href: '/' };
const COURTS = { name: '球場地圖', href: '/courts' };
const LINK = 'style="color:#0d9488;"';
const BOLD_LINK = 'style="color:#0d9488;font-weight:600;"';
const LIST = 'style="margin:0;padding-left:20px;font-size:15px;"';
const NOTE = 'style="font-size:14px;color:#6b7280;"';
const CELL = 'style="padding:8px 12px 8px 0;border-bottom:1px solid #d4d4d4;vertical-align:top;text-align:left;"';

const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lead = (text) => `<p style="font-size:17px;color:#4b5563;margin:0 0 20px;">${esc(text)}</p>`;
const section = (title, inner) => `<section style="margin-bottom:24px;"><h2 style="font-size:20px;font-weight:700;margin:0 0 12px;">${esc(title)}</h2>${inner}</section>`;
const list = (items) => `<ul ${LIST}>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
/** 儲存格內容是 HTML，呼叫的人要自己 esc */
const table = (head, rows) => `<div style="overflow-x:auto;"><table style="border-collapse:collapse;width:100%;font-size:15px;"><thead><tr>${head.map((h) => `<th ${CELL}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((x) => `<td ${CELL}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const faq = (title, items) => section(title, items.map((f) => `<h3 style="font-size:16px;font-weight:600;margin:12px 0 4px;">${esc(f.q)}</h3><p style="font-size:15px;margin:0;color:#4b5563;white-space:pre-line;">${esc(f.a)}</p>`).join(''));
const courtLink = (id, name, style = BOLD_LINK) => `<a href="/courts/court-${id}" ${style}>${esc(name)}</a>`;
const placeOf = (c) => `${c.city}${c.district || ''}`;
const newest = (courts) => courts.map((c) => c.last_updated).filter(Boolean).sort().pop();

function districtPage(d, courts, citySlugOf) {
    const { districtView, districtsIn, hasAircon, kmText, priceLine } = loadTsModule('src/utils/districtData.ts');
    const { typeText, countText, feeText } = loadTsModule('src/utils/courtText.ts');
    const v = districtView(d, courts);
    const typeOf = (c) => typeText({ type: c.type }, true);
    const citySlug = citySlugOf(d.city);
    const closedText = (c) => (c.status === 'permanently_closed' ? '已歇業' : '暫時關閉');
    return {
        route: `courts/${d.slug}`,
        lastmod: newest(v.courts),
        title: v.title,
        description: v.description,
        h1: `${v.name}匹克球場`,
        crumbs: [HOME, COURTS, { name: `${d.city}匹克球場`, href: `/courts/${citySlug}` }, { name: `${d.district}匹克球場` }],
        graph: [{
            '@type': 'ItemList', name: `${v.name}匹克球場`, numberOfItems: v.courts.length,
            itemListElement: v.courts.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${SITE}/courts/court-${c.id}/` })),
        }],
        og: {
            file: `district-${d.slug}`, title: `${v.name}匹克球場`, badge: '行政區',
            subtitle: `${v.courts.length} 座場地 · 室內 ${v.stats.indoor} · 免費 ${v.stats.free}${v.stats.open24h ? ` · 24H ${v.stats.open24h}` : ''}`,
        },
        bodyHtml: [
            lead(v.lead),
            section('價錢、時間排在一起看', `${table(['球場', '收費', '場地', '開放時間'], v.courts.map((c) => [
                `${courtLink(c.id, c.name)}<br />${esc(c.location.address)}`,
                c.status ? closedText(c) : esc(priceLine(c)),
                `${typeOf(c)}，${countText(c)}${hasAircon(c) ? '，有冷氣' : ''}`,
                esc(c.status ? c.status_note : c.opening_hours),
            ]))}<p ${NOTE}>價格和時段以場館公告為準。學校場地的金額多半是每人一次的球敘費，不是包場費。想知道貴不貴，可以對照<a href="/courts/fees" ${LINK}>全台場地費行情</a>。</p>`),
            v.sessions.length && section('一個人也能去的固定球敘', `${list(v.sessions.map((s) => `${courtLink(s.courtId, s.courtName, LINK)}：${esc(s.schedule)}${s.organizer ? `（${esc(s.organizer)}）` : ''}`))}<p style="font-size:15px;"><a href="/play" ${LINK}>找人一起打</a>，<a href="/courts/sessions" ${LINK}>看全台每天的球敘</a></p>`),
            v.transit.length && section('不開車怎麼去', `${list(v.transit.map((x) => `<strong>${esc(x.court.name)}：</strong>${esc(x.text)}`))}<p ${NOTE}>交通說明來自運動部全國運動場館資訊網 iPlay。</p>`),
            v.nearby.length && section('附近其他區的球場', list(v.nearby.map(({ court: c, km }) => `${courtLink(c.id, c.name, LINK)}（${esc(c.location.district)}，直線 ${kmText(km)}，${typeOf(c)}，${feeText(c)}）`))),
            faq(`${d.district}匹克球常見問題`, v.faqs),
            section(`${d.city}其他地方`, list([
                `<a href="/courts/${citySlug}" ${LINK}>${esc(d.city)}全部球場</a>`,
                ...districtsIn(d.city).filter((x) => x.slug !== d.slug).map((x) => `<a href="/courts/${x.slug}" ${LINK}>${esc(x.district)}匹克球場</a>`),
            ])),
        ].filter(Boolean).join('\n'),
    };
}

function feesPage(courts, citySlugOf) {
    const { feeView, rangeText, statText, MIN_SAMPLE } = loadTsModule('src/utils/courtFees.ts');
    const v = feeView(courts);
    const cityLink = (city) => (citySlugOf(city) ? `<a href="/courts/${citySlugOf(city)}" ${LINK}>${esc(city)}</a>` : esc(city));
    const stat = (s) => `${esc(statText(s))}${s.n >= MIN_SAMPLE ? `（${s.n} 座）` : ''}`;
    const url = `${SITE}/courts/fees/`;
    return {
        route: 'courts/fees',
        lastmod: v.updated,
        title: v.title,
        description: v.description,
        h1: '匹克球場地費行情',
        crumbs: [HOME, COURTS, { name: '場地費行情' }],
        graph: [{
            '@type': 'Dataset', name: '台灣匹克球場每小時場地費', description: v.description, url, dateModified: v.updated, inLanguage: 'zh-TW', isAccessibleForFree: true,
            spatialCoverage: { '@type': 'Country', name: '台灣' }, variableMeasured: '一面雙打場一小時租金（新台幣）',
            creator: { '@type': 'Organization', name: '匹克大師台灣', url: `${SITE}/` },
        }],
        og: { file: 'courts-fees', title: '匹克球場地費行情', badge: '每小時租金', subtitle: `全台 ${v.fees.length} 座公告價 · 公營 ${v.pub.n} · 民營 ${v.pri.n}` },
        bodyHtml: [
            lead(v.lead),
            section('各縣市行情', `<p style="font-size:15px;">一面場一小時的中位數，從離峰到尖峰。</p>${table(['縣市', '公營', '民營'], v.cities.map((c) => [cityLink(c.city), stat(c.pub), stat(c.pri)]))}`),
            section('每一座的價格', table(['球場', '地點', '類型', '一小時'], v.fees.map((f) => [
                courtLink(f.court.id, f.court.name),
                esc(placeOf(f.court.location)),
                f.isPublic ? '公營' : '民營',
                `${esc(rangeText(f))}${f.note ? `<br />${esc(f.note)}` : ''}`,
            ]))),
            faq('場地費常見問題', v.faqs),
            section('這些數字怎麼來的', `${list(v.method.map(esc))}<p style="font-size:15px;">${v.checked}</p>`),
        ].join('\n'),
    };
}

function sessionsPage(courts) {
    const { sessionBoard, timesText, DAY_NAMES, DAY_ORDER } = loadTsModule('src/utils/sessionBoard.ts');
    const v = sessionBoard(courts);
    return {
        route: 'courts/sessions',
        lastmod: v.updated,
        title: v.title,
        description: v.description,
        h1: '今天哪裡有球敘',
        crumbs: [HOME, COURTS, { name: '球敘時間表' }],
        graph: [{ '@type': 'WebPage', name: v.title, description: v.description, url: `${SITE}/courts/sessions/`, dateModified: v.updated, inLanguage: 'zh-TW' }],
        og: { file: 'courts-sessions', title: '今天哪裡有球敘', badge: '每週固定', subtitle: `全台 ${v.total} 個固定球敘 · 週末 ${v.weekend} 個` },
        bodyHtml: [
            lead(v.lead),
            ...DAY_ORDER.map((d) => section(`${DAY_NAMES[d]}的匹克球球敘（${v.days[d].length} 個）`, table(['地點', '縣市', '時間', '每人費用'], v.days[d].map((r) => [
                courtLink(r.courtId, r.name), esc(placeOf(r)), esc(timesText(r)), esc(r.fee || '沒有公告'),
            ])))),
            `<p ${NOTE}>${v.checked}遇到連假、學校活動或下雨可能停辦，出發前先問主辦的人。時間都對不上，可以<a href="/play" ${LINK}>自己開一團</a>。</p>`,
            faq('第一次參加球敘', v.faqs),
        ].join('\n'),
    };
}

/** 寫出全部頁面，回傳 [{ route, lastmod }] 給 sitemap 用 */
function buildCourtGuides({ courts, citySlugOf, writePage }) {
    const { DISTRICTS } = loadTsModule('src/utils/districtData.ts');
    const pages = [...DISTRICTS.map((d) => districtPage(d, courts, citySlugOf)), feesPage(courts, citySlugOf), sessionsPage(courts)];
    pages.forEach(writePage);
    console.log(`  Generated ${pages.length} court guide pages`);
    return pages.map(({ route, lastmod }) => ({ route, lastmod }));
}

module.exports = { buildCourtGuides };
