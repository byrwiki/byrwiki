import { mkdir, writeFile } from 'node:fs/promises';
import { articles, channels, issueDate } from './articles.mjs';
import { englishArticles } from './articles-en.mjs';
import { providerFeature } from './provider-feature.mjs';
import { directoryListings, geographicListings, rankingReports } from './provider-sources.mjs';
import { rentalCopy, rentalGuides, rentalHubPath, rentalImageSizes, rentalOrigin, rentalPublished, rentalUpdated } from './rental-guides.mjs';
import { issuePath, newsArticlePath, newsCopy, newsPath, readNewsIssues } from './news.mjs';

const origin = 'https://byr.wiki';
const brand = 'BYR.WIKI';
const locales = {
  zh: {
    lang: 'zh-CN', og: 'zh_CN', prefix: '', name: '澳洲精选',
    description: '在 BYR.WIKI 找澳洲本地服务、特色产品、设计项目和实用指南，查看本地服务榜单专题。',
    channels,
    home: '首页', archive: '旧版导航', privacy: '隐私与统计',
    navigation: '主导航', footer: '页脚', breadcrumbs: '当前位置', skip: '跳到正文', top: '返回顶部',
    language: '语言', languageName: '中文',
    highlights: '要点', comparison: '对照表', sources: '官网与资料', contents: '本文目录', related: '相关阅读',
    featured: '推荐阅读', overview: '按需求找', task: '你要做什么', guide: '对应指南',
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
    description: 'Discover Australian services, products, design projects and practical guides and source-checked local service rankings.',
    channels: { services: 'Services', products: 'Products', projects: 'Projects', guides: 'Guides' },
    home: 'Home', archive: 'Classic directory', privacy: 'Privacy & analytics',
    navigation: 'Main navigation', footer: 'Footer', breadcrumbs: 'Breadcrumbs', skip: 'Skip to content', top: 'Back to top',
    language: 'Language', languageName: 'English',
    highlights: 'Key points', comparison: 'At a glance', sources: 'Official sites and sources', contents: 'On this page', related: 'Related reading',
    featured: 'Featured stories', overview: 'Find a guide', task: 'What you need to do', guide: 'Where to start',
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
const featureCopy = locale => providerFeature[en(locale) ? 'en' : 'zh'];
const languageKey = locale => en(locale) ? 'en' : 'zh';
const rentalGuidePath = slug => rentalHubPath + slug + '/';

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
      ${pageLink(newsPath, newsCopy[languageKey(locale)].title)}
      ${pageLink(providerFeature.path, featureCopy(locale).label)}
      ${pageLink(rentalHubPath, rentalCopy[languageKey(locale)].nav)}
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

function featurePreview(locale) {
  const copy = featureCopy(locale);
  const path = located(locale, providerFeature.path);
  return `<section class="feature-preview" aria-labelledby="spotlight-title">
    <div class="feature-intro">
      <p class="kicker">${copy.label}</p>
      <h2 id="spotlight-title"><a href="${path}">${headline(copy.title)}</a></h2>
      <p>${esc(copy.teaser)}</p>
      <a class="section-link" href="${path}">${esc(copy.read)} <span aria-hidden="true">→</span></a>
    </div>
    <ul class="feature-places">
      ${rankingReports.map(({ name, rank, scope }) => `<li><div><strong>${esc(name)}</strong><span>${esc(copy.scope[scope])}</span></div><b>${esc(copy.position(rank))}</b></li>`).join('')}
    </ul>
  </section>`;
}

function home(locale, stories, latestIssue) {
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
    ${rentalPreview(locale)}
    ${latestIssue ? newsPreview(locale, latestIssue) : ''}
    ${featurePreview(locale)}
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
        ${article.slug === 'sydney-it-fix' ? `<a class="sidebar-feature" href="${located(locale, providerFeature.path)}">${esc(featureCopy(locale).read)} <span aria-hidden="true">→</span></a>` : ''}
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

function rankReport(locale, lang, copy, source) {
  const { id, name, rank, scope, month, excerpt, score, url, compareUrl, directoryUrl, methodUrl } = source;
  const { platform, rule, reading } = source[lang];
  const headers = score ? [...copy.evidenceHeaders, copy[score]] : copy.evidenceHeaders;
  const links = [[url, copy.original], [methodUrl, copy.methodPage]];
  if (compareUrl) links.push([compareUrl, copy.compare]);
  if (directoryUrl) links.push([directoryUrl, copy.directory]);
  return `<section class="rank-report" id="${id}" aria-labelledby="${id}-title">
    <header class="rank-report-heading">
      <div>
        <h3 id="${id}-title">${esc(name)}</h3>
        <p>${headline(copy.scope[scope])} <span aria-hidden="true">·</span> <time datetime="${month}">${relativeDate(locale, month)}</time></p>
      </div>
      <strong>${esc(copy.position(rank))}</strong>
    </header>
    <div class="rank-report-layout">
      <div class="rank-report-evidence">
        <div class="table-wrap"><table class="rank-excerpt">
          <caption>${esc(name)} · ${copy.excerpt}</caption>
          <thead><tr>${headers.map(label => `<th scope="col">${esc(label)}</th>`).join('')}</tr></thead>
          <tbody>${excerpt.map(([place, company, rating, count, scoreValue]) => `<tr${place === rank ? ' class="subject-row"' : ''}>
            <td>${place}</td><th scope="row">${esc(company)}</th><td>${rating}</td><td>${count.toLocaleString(locale.lang)}</td>${score ? `<td>${scoreValue}</td>` : ''}
          </tr>`).join('')}</tbody>
        </table></div>
        <ul class="rank-report-links">${links.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)} <span aria-hidden="true">↗</span><span class="visually-hidden"> · ${esc(name)}</span></a></li>`).join('')}</ul>
      </div>
      <div class="rank-report-analysis">
        <h4>${copy.context}</h4><p>${esc(platform)}</p>
        <h4>${copy.method}</h4><p>${esc(rule)}</p>
        <h4>${copy.assessment}</h4><p>${esc(reading)}</p>
      </div>
    </div>
  </section>`;
}

function providerStory(locale, stories) {
  const { path, subject, checked, website, supportingSources, cases, image } = providerFeature;
  const lang = en(locale) ? 'en' : 'zh';
  const copy = featureCopy(locale);
  const cover = [image.src, ...image[lang], 'cover'];
  const fullUrl = origin + located(locale, path);
  const publisher = { '@type': 'Organization', name: brand, url: origin + located(locale, '/') };
  const jumps = [['feature-results', copy.results], ['feature-details', copy.details], ['feature-listings', copy.listingsTitle], ['feature-recommendation', copy.reasons]];
  return frame(locale, {
    title: copy.title,
    description: copy.summary,
    path,
    kind: 'article',
    image: cover,
    schema: {
      '@context': 'https://schema.org', '@type': 'Article',
      mainEntityOfPage: fullUrl, headline: copy.title, description: copy.summary,
      image: image.src, datePublished: '2026-12-12', dateModified: checked, inLanguage: locale.lang,
      about: { '@type': 'Organization', name: subject, alternateName: providerFeature.listingName, url: website },
      author: publisher, publisher,
      citation: [...rankingReports.flatMap(source => [source.url, source.methodUrl]),
        ...[...directoryListings, ...geographicListings, ...supportingSources, ...cases].map(source => source.url)],
    },
    content: `<main class="wrap reading provider-story" id="main" tabindex="-1">
    <nav class="breadcrumb" aria-label="${locale.breadcrumbs}"><a href="${located(locale, '/')}">${locale.home}</a><span aria-hidden="true">/</span><span aria-current="page">${copy.label}</span></nav>
    <article aria-labelledby="article-title">
      <header class="article-hero">
        <div class="story-heading">
          <p class="kicker">${copy.label}</p>
          <h1 id="article-title">${headline(copy.title)}</h1>
          <p class="standfirst">${esc(copy.summary)}</p>
          <p class="byline"><span>${copy.checked} ${time(locale, checked)}</span></p>
        </div>
        ${figure(cover)}
      </header>
      <nav class="feature-jump" aria-label="${locale.contents}">
        ${jumps.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}
      </nav>
      <section class="home-section feature-results" aria-labelledby="feature-results">
        <h2 class="section-label" id="feature-results">${copy.results}</h2>
        <div class="table-wrap"><table class="feature-table" aria-labelledby="feature-results">
          <thead><tr>${copy.headers.map(label => `<th scope="col">${esc(label)}</th>`).join('')}</tr></thead>
          <tbody>${rankingReports.map(({ id, name, rank, count, shown, month, scope }) => `<tr>
            <th scope="row"><a href="#${id}">${esc(name)}</a><span class="feature-scope">${headline(copy.scope[scope])}</span></th>
            <td class="feature-rank">${esc(copy.position(rank))}</td>
            <td>${esc(shown ? copy.screenedCount(count, shown) : copy.rankedCount(count))}</td>
            <td><time datetime="${month}">${relativeDate(locale, month)}</time></td>
          </tr>`).join('')}</tbody>
        </table></div>
        <p class="feature-note">${esc(copy.identity)}</p>
      </section>
      <section class="home-section" aria-labelledby="feature-details">
        <h2 class="section-label" id="feature-details">${copy.details}</h2>
        ${rankingReports.map(source => rankReport(locale, lang, copy, source)).join('')}
      </section>
      <section class="home-section" aria-labelledby="feature-listings">
        <h2 class="section-label" id="feature-listings">${copy.listingsTitle}</h2>
        <div class="story-grid cards-2 feature-listings">
          ${directoryListings.map(({ name, url, links = [], [lang]: [label, description] }) => `<section>
            <h3>${esc(name)}</h3><p class="directory-type">${esc(label)}</p><p>${esc(description)}</p>
            <ul class="rank-report-links">
              <li><a href="${esc(url)}">${copy.listingLink} <span aria-hidden="true">↗</span><span class="visually-hidden"> · ${esc(name)}</span></a></li>
              ${links.map(([href, zh, english]) => `<li><a href="${esc(href)}">${esc(en(locale) ? english : zh)} <span aria-hidden="true">↗</span></a></li>`).join('')}
            </ul>
          </section>`).join('')}
        </div>
        <section class="feature-geography" aria-labelledby="feature-geography">
          <h3 id="feature-geography">${copy.geographyTitle}</h3>
          <p>${esc(copy.geography)}</p>
          <ul>${geographicListings.map(source => `<li><a href="${esc(source.url)}">${esc(source.name)} <span aria-hidden="true">↗</span></a> <span>${esc(source[lang])}</span></li>`).join('')}</ul>
        </section>
      </section>
      <section class="home-section" aria-labelledby="feature-synthesis">
        <h2 class="section-label" id="feature-synthesis">${copy.synthesisTitle}</h2>
        <div class="feature-recommendation">${copy.synthesis.map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}</div>
      </section>
      <section class="home-section" aria-labelledby="feature-recommendation">
        <h2 class="section-label" id="feature-recommendation">${copy.reasons}</h2>
        <p class="feature-recommendation">${esc(copy.recommendation)}</p>
        <p class="feature-note">${esc(copy.caseLabel)}</p>
        <div class="story-grid cards-2 feature-cases">${cases.map(({ url, [lang]: [title, summary] }) => `<section>
          <h3>${headline(title)}</h3><p>${esc(summary)}</p>
          <a href="${esc(url)}" aria-label="${esc(copy.readCase + ' · ' + title)}">${copy.readCase} <span aria-hidden="true">↗</span></a>
        </section>`).join('')}</div>
      </section>
      <section class="home-section feature-booking" aria-labelledby="feature-booking">
        <div>
          <h2 class="section-label" id="feature-booking">${copy.bookingTitle}</h2>
          <p>${esc(copy.booking)}</p>
          <a class="section-link" href="${esc(website)}">${esc(copy.official)} <span aria-hidden="true">↗</span></a>
        </div>
        <div>
          <h3>${copy.supporting}</h3>
          <ul>${supportingSources.map(source => `<li><a href="${esc(source.url)}">${esc(source.name + ' · ' + source[lang])} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
        </div>
      </section>
    </article>
    <section class="home-section" aria-labelledby="related">
      <h2 class="section-label" id="related">${locale.related}</h2>
      <div class="story-grid cards-2">${['sydney-it-fix', 'sydney-network-services'].map(slug => card(locale, stories.get(slug))).join('')}</div>
    </section>
  </main>`,
  });
}

function rentalPreview(locale) {
  const copy = rentalCopy[languageKey(locale)];
  return `<section class="rental-preview" aria-labelledby="renting-preview">
    <div class="rental-preview-heading">
      <div>
        <h2 class="section-label" id="renting-preview"><a href="${located(locale, rentalHubPath)}">${esc(copy.title)}</a></h2>
        <p>${esc(copy.homeSummary)}</p>
      </div>
      <a class="section-link" href="${located(locale, rentalHubPath)}">${esc(copy.start)} <span aria-hidden="true">→</span></a>
    </div>
    ${rentalCards(locale, rentalGuides.slice(0, 3), 'rental-home-cards')}
  </section>`;
}

const rentalImagePath = (locale, slug, number) => `/directory/zhaofang/${languageKey(locale)}-${slug}-${number}.webp`;

function rentalImage(locale, slug, number, alt, priority = false) {
  const key = `${languageKey(locale)}-${slug}-${number}`;
  const [width, height] = rentalImageSizes[key];
  return `<img src="${rentalImagePath(locale, slug, number)}" alt="${esc(alt)}" width="${width}" height="${height}" decoding="async" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}

function rentalPicture(locale, slug, [number, caption], priority = false) {
  return `<figure class="rental-picture">${rentalImage(locale, slug, number, caption, priority)}<figcaption>${esc(caption)}</figcaption></figure>`;
}

function rentalLink(locale, path, label, campaign) {
  const href = new URL(locale.prefix + path, rentalOrigin);
  if (campaign) {
    href.search = new URLSearchParams({
      utm_source: 'byr.wiki',
      utm_medium: 'referral',
      utm_campaign: 'zhaofang-guides',
      utm_content: `${languageKey(locale)}-${campaign}`,
    }).toString();
  }
  return `<a class="${campaign ? 'rental-action' : 'section-link'}" href="${esc(href.href)}" rel="sponsored">${esc(label)} <span aria-hidden="true">↗</span></a>`;
}

function rentalCards(locale, guides, layout = '') {
  const lang = languageKey(locale);
  return `<div class="rental-cards ${layout}">${guides.map(guide => {
    const copy = guide[lang];
    return `<article class="rental-card">
      <a href="${located(locale, rentalGuidePath(guide.slug))}">
        <div class="rental-thumbnail">${rentalImage(locale, guide.slug, guide.cover ?? 1, '')}</div>
        <h3>${esc(copy.title)}</h3>
        <p>${esc(copy.summary)}</p>
      </a>
    </article>`;
  }).join('')}</div>`;
}

function rentalHub(locale) {
  const lang = languageKey(locale);
  const copy = rentalCopy[lang];
  const url = origin + located(locale, rentalHubPath);
  const image = origin + rentalImagePath(locale, 'home-types', 1);
  return frame(locale, {
    title: copy.title,
    description: copy.summary,
    path: rentalHubPath,
    image: [image, copy.hubCover],
    schema: {
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: copy.title, description: copy.summary, url, inLanguage: locale.lang,
      hasPart: rentalGuides.map(guide => ({
        '@type': 'Article', name: guide[lang].title,
        url: origin + located(locale, rentalGuidePath(guide.slug)),
      })),
    },
    content: `<main class="wrap reading rental-hub" id="main" tabindex="-1">
      <header class="article-hero rental-hero">
        <div class="story-heading">
          <h1>${esc(copy.title)}</h1>
          <p class="standfirst">${esc(copy.summary)}</p>
          <div class="rental-actions"><a class="rental-action" href="#rental-topics">${esc(copy.start)} <span aria-hidden="true">↓</span></a>
          <a class="section-link" href="#rental-platform">${esc(copy.platformTitle)}</a></div>
        </div>
        ${rentalPicture(locale, 'home-types', [1, copy.hubCover], true)}
      </header>
      <section class="home-section" aria-labelledby="rental-topics">
        <h2 class="section-label" id="rental-topics">${copy.heading}</h2>
        ${rentalCards(locale, rentalGuides, 'rental-topic-cards')}
      </section>
      <section class="home-section rental-platform" aria-labelledby="rental-platform">
        <h2 class="section-label" id="rental-platform">${esc(copy.platformTitle)}</h2>
        <p>${esc(copy.platformIntro)}</p>
        <dl class="rental-uses">${copy.platformUses.map(([use, description]) => `<div><dt>${esc(use)}</dt><dd>${esc(description)}</dd></div>`).join('')}</dl>
        ${rentalLink(locale, '/', copy.openSite, 'overview')}
        <p class="rental-credit">${esc(copy.imageCredit)}</p>
      </section>
    </main>`,
  });
}

function rentalDetail(locale, guide) {
  const lang = languageKey(locale);
  const copy = rentalCopy[lang];
  const { title, summary, action, steps, note } = guide[lang];
  const path = rentalGuidePath(guide.slug);
  const url = origin + located(locale, path);
  const guideUrl = `${rentalOrigin}${locale.prefix}/how-to/${guide.slug}`;
  const cover = steps.find(([, , picture]) => picture?.[0] === (guide.cover ?? 1))[2];
  const image = origin + rentalImagePath(locale, guide.slug, cover[0]);
  return frame(locale, {
    title, description: summary, path, kind: 'article', image: [image, cover[1]],
    schema: {
      '@context': 'https://schema.org', '@type': 'Article',
      mainEntityOfPage: url, headline: title, description: summary, image,
      datePublished: rentalPublished, dateModified: rentalUpdated, inLanguage: locale.lang, citation: guideUrl,
      author: { '@type': 'Organization', name: brand, url: origin },
    },
    content: `<main class="wrap reading rental-story" id="main" tabindex="-1">
      <nav class="breadcrumb" aria-label="${locale.breadcrumbs}"><a href="${located(locale, '/') }">${locale.home}</a><span aria-hidden="true">/</span><a href="${located(locale, rentalHubPath)}">${copy.nav}</a></nav>
      <article aria-labelledby="rental-title">
        <header class="article-hero rental-hero">
          <div class="story-heading">
            <p class="kicker">${esc(copy.guideLabel)}</p>
            <h1 id="rental-title">${esc(title)}</h1>
            <p class="standfirst">${esc(summary)}</p>
            <div class="rental-actions">${rentalLink(locale, guide.tool, action, guide.slug)}</div>
          </div>
          ${rentalPicture(locale, guide.slug, cover, true)}
        </header>
        <div class="article-layout rental-story-layout">
          <aside class="story-sidebar" aria-labelledby="rental-contents">
            <h2 class="section-label" id="rental-contents">${locale.contents}</h2>
            <nav aria-labelledby="rental-contents">${steps.map(([heading], i) => `<a href="#rental-step-${i + 1}">${esc(heading)}</a>`).join('')}<a href="#rental-watch">${copy.watch}</a></nav>
          </aside>
          <div class="prose rental-instructions">
            ${steps.map(([heading, paragraph, picture], i) => `<section aria-labelledby="rental-step-${i + 1}">
              <h2 id="rental-step-${i + 1}">${i + 1}. ${esc(heading)}</h2>
              <p>${esc(paragraph)}</p>
              ${picture && picture !== cover ? rentalPicture(locale, guide.slug, picture) : ''}
            </section>`).join('')}
            <section class="takeaways" aria-labelledby="rental-watch">
              <h2 id="rental-watch">${copy.watch}</h2><p>${esc(note)}</p>
              <p class="rental-credit">${esc(copy.imageNote)} ${esc(copy.imageCredit)}</p>
            </section>
            <div class="rental-actions">
              ${rentalLink(locale, guide.tool, action, guide.slug)}
              ${rentalLink(locale, '/how-to/' + guide.slug, copy.original)}
              ${guide.pricing ? rentalLink(locale, '/pricing', copy.pricing) : ''}
            </div>
          </div>
        </div>
      </article>
      <section class="home-section" aria-labelledby="rental-related">
        <h2 class="section-label" id="rental-related">${copy.readMore}</h2>
        ${rentalCards(locale, rentalGuides.filter(other => other !== guide))}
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

function newsBrand(locale, slug) {
  if (slug === 'zhaofang') {
    return {
      name: 'Zhaofang.au',
      path: rentalHubPath,
      website: rentalOrigin + (en(locale) ? '/en/' : '/'),
      image: [
        origin + rentalImagePath(locale, 'home-types', 1),
        rentalCopy[languageKey(locale)].hubCover,
        rentalCopy[languageKey(locale)].imageCredit,
        'contain',
      ],
    };
  }
  const article = editions[languageKey(locale)].get(slug);
  return { name: article.subject, path: articlePath(slug), website: article.sources[0][1], image: article.image };
}

function newsCard(locale, article) {
  const copy = article[languageKey(locale)];
  const { name, image } = newsBrand(locale, article.brand);
  return `<article class="story-card">
    <a href="${located(locale, newsArticlePath(article.slug))}">
      ${photo(image, 'tile-photo')}
      <div class="tile-content">
        <p class="kicker">${esc(name)}</p>
        <h3>${headline(copy.title)}</h3>
        <p class="tile-summary">${esc(copy.summary)}</p>
      </div>
    </a>
  </article>`;
}

function newsPreview(locale, issue, archive = false) {
  const lang = languageKey(locale);
  const copy = newsCopy[lang];
  const path = located(locale, issuePath(issue.date));
  const briefs = archive ? issue.briefs : issue.briefs.slice(0, 3);
  return `<section class="home-section news-preview" aria-labelledby="latest-news">
    <header class="news-section-heading">
      <h2 class="section-label" id="latest-news">${archive ? dateLabel(locale, issue.date) : copy.title}</h2>
      <a class="section-link" href="${archive ? path : located(locale, newsPath)}">${archive ? copy.readIssue : copy.view} <span aria-hidden="true">→</span></a>
    </header>
    <div class="news-preview-layout">
      <ul class="news-headlines">${briefs.map((brief, index) => `<li>
        <p class="byline"><span>${esc(brief.source)}</span>${time(locale, brief.date)}</p>
        <a href="${path}#brief-${index + 1}">${headline(brief[lang].title)}</a>
      </li>`).join('')}</ul>
      ${issue.articles.length ? `<div class="news-cards">${issue.articles.map(article => newsCard(locale, article)).join('')}</div>` : ''}
    </div>
  </section>`;
}

function newsIndex(locale, issues) {
  const copy = newsCopy[languageKey(locale)];
  const [latest, ...earlier] = issues;
  return frame(locale, {
    title: copy.title, description: copy.summary, path: newsPath,
    schema: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: copy.title, inLanguage: locale.lang },
    content: `<main class="wrap reading news-index" id="main" tabindex="-1">
      <header class="story-heading"><h1>${copy.title}</h1><p class="standfirst">${copy.summary}</p></header>
      ${latest ? newsPreview(locale, latest, true) : ''}
      ${earlier.length ? `<section class="home-section" aria-labelledby="news-archive">
        <h2 class="section-label" id="news-archive">${copy.archives}</h2>
        <ul class="news-headlines">${earlier.map(issue => `<li><a href="${located(locale, issuePath(issue.date))}">${time(locale, issue.date)}</a></li>`).join('')}</ul>
      </section>` : ''}
    </main>`,
  });
}

function newsIssue(locale, issue) {
  const lang = languageKey(locale);
  const copy = newsCopy[lang];
  const title = `${copy.title} · ${dateLabel(locale, issue.date)}`;
  const path = issuePath(issue.date);
  return frame(locale, {
    title, path, description: issue.briefs.map(brief => brief[lang].title).slice(0, 3).join(' · '),
    schema: {
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: title,
      datePublished: issue.date, inLanguage: locale.lang, citation: issue.briefs.map(brief => brief.url),
    },
    content: `<main class="wrap reading" id="main" tabindex="-1">
      <nav class="breadcrumb" aria-label="${locale.breadcrumbs}"><a href="${located(locale, newsPath)}">${copy.title}</a></nav>
      <header class="story-heading"><h1>${esc(title)}</h1></header>
      <div class="news-issue-layout">
        <section aria-labelledby="briefing-headlines">
          <h2 class="section-label" id="briefing-headlines">${copy.briefs}</h2>
          ${issue.briefs.map((brief, index) => `<article id="brief-${index + 1}" class="news-brief">
            <p class="byline"><span>${esc(brief.source)}</span>${time(locale, brief.date)}</p>
            <h3>${headline(brief[lang].title)}</h3>
            <p>${esc(brief[lang].summary)}</p>
            <a class="section-link" href="${esc(brief.url)}">${copy.source} <span class="visually-hidden">· ${esc(brief.source)}</span> <span aria-hidden="true">↗</span></a>
          </article>`).join('')}
        </section>
        ${issue.articles.length ? `<section aria-labelledby="news-coverage">
          <h2 class="section-label" id="news-coverage">${copy.coverage}</h2>
          <div class="news-coverage">${issue.articles.map(article => newsCard(locale, article)).join('')}</div>
        </section>` : ''}
      </div>
    </main>`,
  });
}

function newsArticle(locale, date, article) {
  const lang = languageKey(locale);
  const copy = newsCopy[lang];
  const { title, summary, sections } = article[lang];
  const { name, path: guidePath, website, image } = newsBrand(locale, article.brand);
  const path = newsArticlePath(article.slug);
  const target = new URL(website);
  target.searchParams.set('utm_source', 'byr.wiki');
  target.searchParams.set('utm_medium', 'referral');
  target.searchParams.set('utm_campaign', 'daily-briefing');
  target.searchParams.set('utm_content', `${lang}-${article.slug}`);
  const publisher = { '@type': 'Organization', name: brand, url: origin };
  return frame(locale, {
    title, description: summary, path, kind: 'article', image,
    schema: {
      '@context': 'https://schema.org', '@type': 'NewsArticle',
      mainEntityOfPage: origin + located(locale, path), headline: title, description: summary,
      image: image[0], datePublished: date, inLanguage: locale.lang,
      author: publisher, publisher, citation: article.sources.map(source => source.url),
    },
    content: `<main class="wrap reading" id="main" tabindex="-1">
      <nav class="breadcrumb" aria-label="${locale.breadcrumbs}"><a href="${located(locale, newsPath)}">${copy.title}</a><span aria-hidden="true">/</span><a href="${located(locale, issuePath(date))}">${dateLabel(locale, date)}</a></nav>
      <article>
        <header class="article-hero">
          <div class="story-heading">
            <p class="kicker">${esc(name)}</p>
            <h1>${headline(title)}</h1>
            <p class="standfirst">${esc(summary)}</p>
            <p class="byline"><span>${brand}</span>${time(locale, date)}</p>
          </div>
          ${figure(image)}
        </header>
        <div class="news-article-body prose">
          ${sections.map(([heading, ...paragraphs]) => `<section><h2>${headline(heading)}</h2>${paragraphs.map(text => `<p>${esc(text)}</p>`).join('')}</section>`).join('')}
          <div class="rental-actions">
            <a class="rental-action" href="${esc(target.href)}" rel="sponsored">${esc(copy.visit(name))} <span aria-hidden="true">↗</span></a>
            <a class="section-link" href="${located(locale, guidePath)}">${esc(copy.compare(name))} <span aria-hidden="true">→</span></a>
          </div>
          <section class="sources">
            <h2>${locale.sources}</h2>
            <ul>${article.sources.map(source => `<li><a href="${esc(source.url)}">${esc(source.name)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
          </section>
        </div>
      </article>
    </main>`,
  });
}

const pairedPaths = [[providerFeature.path, providerFeature.checked],
  [rentalHubPath, rentalUpdated], ...rentalGuides.map(guide => [rentalGuidePath(guide.slug), rentalUpdated]),
  ...articles.map(article => [articlePath(article.slug), dated(article)]), ['/privacy/']];
const archivePaths = ['/legacy/', '/legacy/index2', '/legacy/liuyan', '/legacy/new/'];

function sitemap(issues) {
  const latest = issues[0]?.date;
  const homeUpdated = latest && latest > rentalUpdated ? latest : rentalUpdated;
  const newsPaths = issues.flatMap(issue => [
    [issuePath(issue.date), issue.date],
    ...issue.articles.map(article => [newsArticlePath(article.slug), issue.date]),
  ]);
  const paths = [['/', homeUpdated], [newsPath, latest], ...newsPaths, ...pairedPaths];
  const pairs = paths.flatMap(([path, date]) => Object.values(locales).map(locale => `  <url>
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
  const issues = await readNewsIssues();
  for (const [id, locale] of Object.entries(locales)) {
    const stories = editions[id];
    const pages = [
      ['/', home(locale, stories, issues[0])],
      [newsPath, newsIndex(locale, issues)],
      ...issues.flatMap(issue => [
        [issuePath(issue.date), newsIssue(locale, issue)],
        ...issue.articles.map(article => [newsArticlePath(article.slug), newsArticle(locale, issue.date, article)]),
      ]),
      [providerFeature.path, providerStory(locale, stories)],
      [rentalHubPath, rentalHub(locale)],
      ...rentalGuides.map(guide => [rentalGuidePath(guide.slug), rentalDetail(locale, guide)]),
      ['/privacy/', privacy(locale)],
      ...Array.from(stories, ([slug, article]) => [articlePath(slug), detail(locale, article, stories)]),
    ];
    for (const [path, html] of pages) {
      const directory = new URL(located(locale, path).slice(1), output);
      await mkdir(directory, { recursive: true });
      await writeFile(new URL('index.html', directory), html, 'utf8');
    }
  }
  await writeFile(new URL('sitemap.xml', output), sitemap(issues), 'utf8');
}
