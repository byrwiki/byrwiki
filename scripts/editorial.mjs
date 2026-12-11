import { mkdir, writeFile } from 'node:fs/promises';
import { articles, channels, issueDate } from './articles.mjs';
import { englishArticles } from './articles-en.mjs';
import { trafficRanking } from './ranking.mjs';

const origin = 'https://byr.wiki';
const brand = 'BYR.WIKI';
const locales = {
  zh: {
    lang: 'zh-CN', og: 'zh_CN', prefix: '', name: '澳洲精选',
    description: '在 BYR.WIKI 找澳洲本地服务、特色产品、设计项目和实用指南，查看澳洲网站流量榜。',
    channels,
    home: '首页', rankings: '流量榜', archive: '旧版导航', privacy: '隐私与统计',
    navigation: '主导航', footer: '页脚', breadcrumbs: '当前位置', skip: '跳到正文', top: '返回顶部',
    language: '语言', languageName: '中文',
    highlights: '要点', comparison: '对照表', sources: '官网与资料', contents: '本文目录', related: '相关阅读',
    featured: '推荐阅读', overview: '按需求找', task: '你要做什么', guide: '对应指南',
    rankTitle: '澳洲网站流量榜', rankCta: '榜单解读与来源',
    rankIntro: 'Semrush 估算的澳大利亚网页访问量，覆盖全球和本地网站。',
    rankLead: '这份榜单汇总澳大利亚访客最常访问的十个网站，涵盖搜索、视频、社交、AI 和零售。排名按当月估算网页访问次数排列。',
    rankLabel: '名次', website: '网站', category: '类别', visits: '估算访问量',
    rankCategories: { search: '搜索', video: '视频', social: '社交', forum: '论坛', ai: 'AI 助手', reference: '百科', adult: '成人内容', retail: '零售' },
    rankReadTitle: '榜单里值得留意的三点',
    rankMethodTitle: '数据来源与口径',
    rankMethod: '范围为澳大利亚访客在该月发起的网页访问，包含桌面和移动网页。同一人可产生多次访问，榜单也涵盖全球平台。数字为第三方估算，平台原生 App 内的使用量另计。',
    rankSource: 'Exploding Topics · 澳洲全类别网站榜单',
    rankMethodSource: 'Semrush · 澳洲网站流量与分析口径',
    rankUpdated: '数据更新于',
    privacyTitle: '隐私与访问统计',
    privacyCopy: [
      'BYR.WIKI 使用 Google Analytics 4 了解页面访问和推荐链接的点击情况。Google Analytics 可通过 Cookie 或类似技术收集页面地址、来源、设备和浏览器信息，以及点击等网站互动数据。网站统计标签关闭了广告个性化。',
      '你可以通过浏览器设置限制 Cookie，或使用 Google 提供的停用工具。',
    ],
    privacyLinks: [
      ['Google 如何使用合作网站或应用的数据', 'https://policies.google.com/technologies/partner-sites?hl=zh-CN'],
      ['Google Analytics 停用浏览器插件', 'https://tools.google.com/dlpage/gaoptout?hl=zh-CN'],
    ],
  },
  en: {
    lang: 'en-AU', og: 'en_AU', prefix: '/en', name: 'Australian Picks',
    description: 'Discover Australian services, products, design projects and practical guides, plus the most visited websites in Australia.',
    channels: { services: 'Services', products: 'Products', projects: 'Projects', guides: 'Guides' },
    home: 'Home', rankings: 'Rankings', archive: 'Classic directory', privacy: 'Privacy & analytics',
    navigation: 'Main navigation', footer: 'Footer', breadcrumbs: 'Breadcrumbs', skip: 'Skip to content', top: 'Back to top',
    language: 'Language', languageName: 'English',
    highlights: 'Key points', comparison: 'At a glance', sources: 'Official sites and sources', contents: 'On this page', related: 'Related reading',
    featured: 'Featured stories', overview: 'Find a guide', task: 'What you need to do', guide: 'Where to start',
    rankTitle: 'Australia’s most visited websites', rankCta: 'Read the analysis and sources',
    rankIntro: 'Semrush’s estimated web visits from Australia, across global and local sites.',
    rankLead: 'See which sites drew the most visits from Australia, across search, video, social media, AI and retail. The list is ordered by estimated total web visits for the month.',
    rankLabel: 'Rank', website: 'Website', category: 'Category', visits: 'Estimated visits',
    rankCategories: { search: 'Search', video: 'Video', social: 'Social media', forum: 'Forum', ai: 'AI assistant', reference: 'Reference', adult: 'Adult content', retail: 'Retail' },
    rankReadTitle: 'Three things to know about the ranking',
    rankMethodTitle: 'Sources and methodology',
    rankMethod: 'The ranking counts estimated web visits from Australia during the month, across desktop and mobile browsers. One person can generate several visits, and global sites are eligible. Activity inside native apps is outside the scope of this web ranking.',
    rankSource: 'Exploding Topics · Australia website ranking, all categories',
    rankMethodSource: 'Semrush · Australian web traffic and methodology',
    rankUpdated: 'Data updated',
    privacyTitle: 'Privacy and visitor analytics',
    privacyCopy: [
      'BYR.WIKI uses Google Analytics 4 to understand page visits and clicks on recommended links. Google Analytics may use cookies or similar technologies to collect page URLs, referrers, device and browser information, and interactions such as link clicks. Ad personalisation is disabled in the analytics tag.',
      'You can limit cookies in your browser settings or use Google’s opt-out tool.',
    ],
    privacyLinks: [
      ['How Google uses data from partner websites and apps', 'https://policies.google.com/technologies/partner-sites?hl=en-AU'],
      ['Google Analytics opt-out browser add-on', 'https://tools.google.com/dlpage/gaoptout?hl=en'],
    ],
  },
};

const homeSections = {
  services: ['sydney-it-fix', 'eventwifi', 'wangluo', 'au3d-printing'],
  products: ['tiffcofio', 'flexoria'],
  projects: ['kcraft'],
  guides: ['sydney-network-services', 'sydney-3d-printing-guide', 'australia-online-resources'],
};
const homeGuides = [
  ['sydney-network-services', '家里断网、活动联网或办公室开通', 'Compare help for home Wi-Fi, events or a new office'],
  ['sydney-3d-printing-guide', '打印学生模型、零件或活动礼品', 'Print a student model, a spare part or event gifts'],
  ['tiffcofio', '让庭院灯按时间或光线自动开关', 'Schedule outdoor lights or switch them on at dusk'],
  ['australia-online-resources', '查邮编、规划出行或查找资料', 'Find a postcode, plan a trip or look up records'],
];
const englishSourceUrls = {
  'https://au3d.au/zh/': 'https://au3d.au/',
  'https://au3d.au/zh/quote/': 'https://au3d.au/quote/',
  'https://www.wangluo.au/zh': 'https://www.wangluo.au/',
  'https://www.wangluo.au/zh/solutions/office-setup-relocation': 'https://www.wangluo.au/solutions/office-setup-relocation',
  'https://www.wangluo.au/zh/projects/north-sydney-office-network': 'https://www.wangluo.au/projects/north-sydney-office-network',
};
const zhDate = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'long', timeZone: 'UTC' });
const enDate = new Intl.DateTimeFormat('en-AU', { dateStyle: 'long', timeZone: 'UTC' });
const articlePath = slug => `/articles/${slug}/`;
const located = (locale, path) => locale.prefix + path;
const en = locale => locale === locales.en;
const dated = article => article.datePublished || issueDate;
const dateLabel = (locale, value) => (en(locale) ? enDate : zhDate).format(new Date(value));
const relativeDate = (locale, value) => new Intl.DateTimeFormat(locale.lang, { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(value + '-01'));
const time = (locale, value) => `<time datetime="${value}">${dateLabel(locale, value)}</time>`;
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = value => String(value).replace(/[&<>"']/g, matched => entities[matched]);
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const headline = value => esc(value).replaceAll('Wi-Fi', '<span class="keep-together">Wi-Fi</span>');

function localiseArticle(article) {
  const translation = englishArticles[article.slug];
  if (!translation?.title || !translation.lead || !translation.imageText || !article.image ||
      translation.sourceNames.length !== article.sources.length ||
      translation.sections.length !== article.sections.length) {
    throw new Error(`Missing or incomplete article translation for ${article.slug}`);
  }
  const { sourceNames, imageText, ...content } = translation;
  const [src, , , ...imageOptions] = article.image;
  return {
    ...article,
    ...content,
    image: [src, ...imageText, ...imageOptions],
    sources: article.sources.map(([, url], i) => [
      sourceNames[i],
      englishSourceUrls[url] || url,
    ]),
  };
}

const editions = {
  zh: new Map(articles.map(article => [article.slug, article])),
  en: new Map(articles.map(article => [article.slug, localiseArticle(article)])),
};

function alternates(path, xml = false) {
  const tag = xml ? 'xhtml:link' : 'link';
  return [[locales.zh.lang, path], [locales.en.lang, '/en' + path], ['x-default', path]]
    .map(([lang, href]) => `<${tag} rel="alternate" hreflang="${lang}" href="${origin}${href}"${xml ? '/' : ''}>`).join('\n  ');
}

function frame(locale, { title, description, path, kind = 'website', image, schema, content }) {
  const url = origin + located(locale, path);
  const homeUrl = located(locale, '/');
  const other = en(locale) ? locales.zh : locales.en;
  const fullTitle = `${title} | ${brand}`;
  const pageLink = (destination, label) => `<a href="${located(locale, destination)}"${path === destination ? ' aria-current="page"' : ''}>${label}</a>`;

  return `<!doctype html>
<html lang="${locale.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  ${alternates(path)}
  <meta property="og:site_name" content="${brand}">
  <meta property="og:locale" content="${locale.og}">
  <meta property="og:locale:alternate" content="${other.og}">
  <meta property="og:type" content="${kind}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  ${image ? `<meta property="og:image" content="${esc(image[0])}"><meta property="og:image:alt" content="${esc(image[1])}">` : ''}
  <meta name="robots" content="max-image-preview:large">
  <link rel="icon" href="/legacy/favicon.ico" sizes="any">
  <link rel="stylesheet" href="/directory/site.css">
  ${schema ? `<script type="application/ld+json">${json(schema)}</script>` : ''}
</head>
<body>
  <a class="skip" href="#main">${locale.skip}</a>
  <header class="site-header">
    <div class="wrap masthead">
      <a class="wordmark" href="${homeUrl}">BYR<span>.</span>WIKI</a>
      <nav class="edition-switch" aria-label="${locale.language}">
        <span aria-current="page">${locale.languageName}</span>
        <a href="${located(other, path)}" lang="${other.lang}" hreflang="${other.lang}">${other.languageName}</a>
      </nav>
    </div>
    <nav class="wrap category-nav" aria-label="${locale.navigation}">
      ${pageLink('/', locale.home)}
      ${pageLink('/rankings/', locale.rankings)}
      ${Object.entries(locale.channels).map(([id, label]) => `<a href="${homeUrl}#${id}">${label}</a>`).join('')}
    </nav>
  </header>
  ${content}
  <footer class="wrap footer">
    <a class="wordmark footer-mark" href="${homeUrl}">BYR<span>.</span>WIKI</a>
    <nav aria-label="${locale.footer}">
      <a href="/legacy/">${locale.archive}</a>
      ${pageLink('/privacy/', locale.privacy)}
      <a href="#main">${locale.top} <span aria-hidden="true">↑</span></a>
    </nav>
  </footer>
</body>
</html>
`;
}

function photo([src, alt, , fit], placement, priority = false) {
  return `<div class="photo ${placement} ${fit}"><img src="${esc(src)}" alt="${esc(alt)}" width="1200" height="750" decoding="async" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} referrerpolicy="no-referrer"></div>`;
}

function figure(image) {
  const [, , credit, , creditLink] = image;
  const caption = creditLink ? `<a href="${esc(creditLink)}">${esc(credit)}</a>` : esc(credit);
  return `<figure class="story-figure">${photo(image, 'detail-photo', true)}<figcaption>${caption}</figcaption></figure>`;
}

function storyLabel(locale, { channel, subject }) {
  return `<p class="kicker">${esc(locale.channels[channel])} <span aria-hidden="true">/</span> ${esc(subject)}</p>`;
}

function card(locale, article, placement = 'standard') {
  return `<article class="story-card ${placement}">
    <a href="${located(locale, articlePath(article.slug))}">
      ${photo(article.image, placement === 'rail' ? 'thumbnail' : 'tile-photo', placement === 'feature')}
      <div class="tile-content">
        ${storyLabel(locale, article)}
        <h3>${headline(article.title)}</h3>
        ${placement === 'rail' ? '' : `<p class="tile-summary">${esc(article.summary)}</p>`}
      </div>
    </a>
  </article>`;
}

function articleTable({ caption, headers, rows }) {
  return `<div class="table-wrap"><table>
    <caption>${esc(caption)}</caption>
    <thead><tr>${headers.map(header => `<th scope="col">${esc(header)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr><th scope="row">${esc(row[0])}</th>${row.slice(1).map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}

function visitLabel(locale, visits) {
  if (en(locale)) return `${visits.toLocaleString('en-AU')}M`;
  return visits >= 100 ? `${(visits / 100).toLocaleString('zh-CN', { maximumFractionDigits: 3 })} 亿` :
    `${(visits * 100).toLocaleString('zh-CN', { maximumFractionDigits: 0 })} 万`;
}

function rankDomain({ domain, category }) {
  return category === 'adult' ? domain : `<a href="https://${domain}/">${domain}</a>`;
}

function rankingPreview(locale) {
  const month = relativeDate(locale, trafficRanking.month);
  return `<section class="rank-preview" aria-labelledby="ranking-title">
    <div class="rank-intro">
      <p class="rank-date">Semrush <span aria-hidden="true">·</span> <time datetime="${trafficRanking.month}">${month}</time></p>
      <h2 id="ranking-title">${locale.rankTitle}</h2>
      <p>${locale.rankIntro}</p>
      <a class="section-link" href="${located(locale, '/rankings/')}">${locale.rankCta} <span aria-hidden="true">→</span></a>
    </div>
    <ol class="rank-list" role="list" aria-label="${locale.visits}">
      ${trafficRanking.sites.map((site, i) => `<li>
        <span class="rank-number" aria-label="${locale.rankLabel} ${i + 1}">${String(i + 1).padStart(2, '0')}</span>
        <span class="rank-domain">${rankDomain(site)}</span>
        <span class="rank-visit">${visitLabel(locale, site.visits)}</span>
      </li>`).join('')}
    </ol>
  </section>`;
}

function home(locale, stories) {
  const lead = stories.get('sydney-it-fix');
  const featured = ['sydney-3d-printing-guide', 'tiffcofio', 'australia-online-resources'];
  const homeUrl = located(locale, '/');
  return frame(locale, {
    title: locale.name,
    description: locale.description,
    path: '/',
    image: lead.image,
    schema: { '@context': 'https://schema.org', '@type': 'WebSite', name: brand, url: origin + homeUrl, inLanguage: locale.lang },
    content: `<main class="wrap home" id="main" tabindex="-1">
    <h1 class="edition-heading">${locale.name}</h1>
    ${rankingPreview(locale)}
    <section class="home-section featured" aria-labelledby="featured">
      <h2 class="section-label" id="featured">${locale.featured}</h2>
      <div class="lead-grid">
        ${card(locale, lead, 'feature')}
        <div class="lead-rail">${featured.map(slug => card(locale, stories.get(slug), 'rail')).join('')}</div>
      </div>
    </section>
    ${Object.entries(homeSections).map(([id, slugs]) => `<section id="${id}" class="home-section" aria-labelledby="${id}-title">
      <h2 class="section-label" id="${id}-title">${esc(locale.channels[id])}</h2>
      <div class="story-grid cards-${slugs.length}">${slugs.map(slug => card(locale, stories.get(slug))).join('')}</div>
    </section>`).join('')}
    <section class="home-section overview" aria-labelledby="overview">
      <h2 class="section-label" id="overview">${locale.overview}</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${locale.task}</th><th scope="col">${locale.guide}</th></tr></thead>
        <tbody>${homeGuides.map(([slug, zhLabel, enLabel]) => `<tr><th scope="row">${en(locale) ? enLabel : zhLabel}</th><td><a href="${located(locale, articlePath(slug))}">${headline(stories.get(slug).title)} <span aria-hidden="true">→</span></a></td></tr>`).join('')}</tbody>
      </table></div>
    </section>
  </main>`,
  });
}

function detail(locale, article, stories) {
  const path = articlePath(article.slug);
  const homeUrl = located(locale, '/');
  const url = origin + located(locale, path);
  const published = dated(article);
  const publisher = { '@type': 'Organization', name: brand, url: origin + homeUrl };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: article.title,
    description: article.summary,
    image: article.image[0],
    datePublished: published,
    inLanguage: locale.lang,
    articleSection: locale.channels[article.channel],
    about: { '@type': 'Thing', name: article.subject },
    author: publisher,
    publisher,
    citation: article.sources.map(([, link]) => link),
  };

  return frame(locale, {
    title: article.title, description: article.summary, path, kind: 'article', image: article.image, schema,
    content: `<main class="wrap reading" id="main" tabindex="-1">
    <nav class="breadcrumb" aria-label="${locale.breadcrumbs}"><a href="${homeUrl}">${locale.home}</a><span aria-hidden="true">/</span><a href="${homeUrl}#${article.channel}">${esc(locale.channels[article.channel])}</a></nav>
    <article aria-labelledby="article-title">
      <header class="article-hero">
        <div class="story-heading">
          ${storyLabel(locale, article)}
          <h1 id="article-title">${headline(article.title)}</h1>
          <p class="standfirst">${esc(article.summary)}</p>
          <p class="byline"><span>${brand}</span>${time(locale, published)}<span>${esc(article.scope)}</span></p>
        </div>
        ${figure(article.image)}
      </header>
      <div class="article-layout">
        <aside class="story-sidebar" aria-labelledby="jump-links">
          <h2 class="section-label" id="jump-links">${locale.contents}</h2>
          <nav aria-labelledby="jump-links">
            <a href="#key-points">${locale.highlights}</a>
            <a href="#comparison">${locale.comparison}</a>
            ${article.sections.map(([heading], i) => `<a href="#section-${i + 1}">${headline(heading)}</a>`).join('')}
            <a href="#sources">${locale.sources}</a>
          </nav>
        </aside>
        <div class="prose">
          <p class="intro-paragraph">${esc(article.lead)}</p>
          <section class="takeaways" aria-labelledby="key-points">
            <h2 id="key-points">${locale.highlights}</h2>
            <ul>${article.highlights.map(text => `<li>${esc(text)}</li>`).join('')}</ul>
          </section>
          <section aria-labelledby="comparison">
            <h2 id="comparison">${locale.comparison}</h2>
            ${articleTable(article.table)}
          </section>
          ${article.sections.map(([heading, paragraphs], i) => `<section aria-labelledby="section-${i + 1}"><h2 id="section-${i + 1}">${headline(heading)}</h2>${paragraphs.map(text => `<p>${esc(text)}</p>`).join('')}</section>`).join('')}
          <section class="sources" aria-labelledby="sources">
            <h2 id="sources">${locale.sources}</h2>
            <ul>${article.sources.map(([name, url]) => `<li><a href="${esc(url)}">${esc(name)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
          </section>
        </div>
      </div>
    </article>
    <section class="home-section related" aria-labelledby="related">
      <h2 class="section-label" id="related">${locale.related}</h2>
      <div class="story-grid cards-${article.related.length}">${article.related.map(slug => card(locale, stories.get(slug))).join('')}</div>
    </section>
  </main>`,
  });
}

function ranking(locale, stories) {
  const { month, updated, source, methodology, sites } = trafficRanking;
  const period = relativeDate(locale, month);
  const notes = trafficRanking.notes[en(locale) ? 'en' : 'zh'];
  return frame(locale, {
    title: `${locale.rankTitle} · ${period}`,
    description: locale.rankLead,
    path: '/rankings/',
    schema: {
      '@context': 'https://schema.org', '@type': 'WebPage',
      name: locale.rankTitle, description: locale.rankLead,
      inLanguage: locale.lang, dateModified: issueDate,
      citation: [source, methodology],
    },
    content: `<main class="wrap reading ranking-page" id="main" tabindex="-1">
    <header class="ranking-heading">
      <p class="kicker">Semrush <span aria-hidden="true">/</span> <time datetime="${month}">${period}</time></p>
      <h1>${locale.rankTitle}</h1>
      <p class="standfirst">${locale.rankLead}</p>
    </header>
    <div class="ranking-layout">
      <div class="table-wrap">
        <table class="ranking-table">
          <caption>${period} · Semrush Traffic Analytics</caption>
          <thead><tr><th scope="col">${locale.rankLabel}</th><th scope="col">${locale.website}</th><th scope="col">${locale.category}</th><th scope="col">${locale.visits}</th></tr></thead>
          <tbody>${sites.map((site, i) => `<tr><td>${i + 1}</td><th scope="row">${rankDomain(site)}</th><td>${locale.rankCategories[site.category]}</td><td>${visitLabel(locale, site.visits)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <div class="ranking-notes">
        <section>
          <h2 class="section-label">${locale.rankReadTitle}</h2>
          <ul>${notes.map(note => `<li>${esc(note)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2 class="section-label">${locale.rankMethodTitle}</h2>
          <p>${locale.rankMethod}</p>
          <p class="updated">${locale.rankUpdated} ${time(locale, updated)}</p>
          <ul class="rank-sources">
            <li><a href="${source}">${locale.rankSource} <span aria-hidden="true">↗</span></a></li>
            <li><a href="${methodology}">${locale.rankMethodSource} <span aria-hidden="true">↗</span></a></li>
          </ul>
        </section>
      </div>
    </div>
    <section class="home-section" aria-labelledby="related">
      <h2 class="section-label" id="related">${locale.related}</h2>
      <div class="story-grid cards-2">${['australia-online-resources', 'sydney-network-services'].map(slug => card(locale, stories.get(slug))).join('')}</div>
    </section>
  </main>`,
  });
}

function privacy(locale) {
  return frame(locale, {
    title: locale.privacyTitle,
    description: locale.privacyCopy[0],
    path: '/privacy/',
    content: `<main class="wrap policy" id="main" tabindex="-1">
    <article class="prose">
      <h1>${locale.privacyTitle}</h1>
      ${locale.privacyCopy.map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}
      <ul>${locale.privacyLinks.map(([label, url]) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`).join('')}</ul>
    </article>
  </main>`,
  });
}

const pairedPaths = [['/', issueDate], ['/rankings/', issueDate], ...articles.map(article => [articlePath(article.slug), dated(article)]), ['/privacy/']];
const archivePaths = ['/legacy/', '/legacy/index2', '/legacy/liuyan', '/legacy/new/'];

function sitemap() {
  const pairs = pairedPaths.flatMap(([path, date]) => Object.values(locales).map(locale => `  <url>
  <loc>${origin}${located(locale, path)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}
  ${alternates(path, true)}
  </url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pairs, ...archivePaths.map(path => `  <url><loc>${origin}${path}</loc></url>`)].join('\n')}
</urlset>
`;
}

export async function writeEditorialSite(output) {
  for (const [id, locale] of Object.entries(locales)) {
    const stories = editions[id];
    const pages = [
      ['/', home(locale, stories)],
      ['/rankings/', ranking(locale, stories)],
      ['/privacy/', privacy(locale)],
      ...Array.from(stories, ([slug, article]) => [articlePath(slug), detail(locale, article, stories)]),
    ];
    for (const [path, html] of pages) {
      const directory = new URL(located(locale, path).slice(1), output);
      await mkdir(directory, { recursive: true });
      await writeFile(new URL('index.html', directory), html, 'utf8');
    }
  }
  await writeFile(new URL('sitemap.xml', output), sitemap(), 'utf8');
}
