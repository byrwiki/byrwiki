import { mkdir, writeFile } from 'node:fs/promises';
import { articles, channels, issueDate } from './articles.mjs';

const origin = 'https://byr.wiki';
const brand = 'BYR.WIKI';
const siteTitle = '澳洲精选';
const siteDescription = 'BYR.WIKI 澳洲精选，汇集澳洲本地服务、产品选购、设计项目与公共网站的文章、案例和对比指南。';
const href = article => '/articles/' + article.slug + '/';
const stories = new Map(articles.map(article => [article.slug, article]));
const dated = article => article.datePublished || issueDate;
const dateLabel = value => {
  const [year, month, day] = value.split('-').map(Number);
  return year + ' 年 ' + month + ' 月 ' + day + ' 日';
};

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = value => String(value).replace(/[&<>"']/g, matched => entities[matched]);
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');

function frame({ title, description, path, kind, image, schema, content }) {
  const url = origin + path;
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | BYR.WIKI</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:site_name" content="BYR.WIKI 澳洲精选">
  <meta property="og:type" content="${kind}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  ${image ? `<meta property="og:image" content="${esc(image[0])}"><meta property="og:image:alt" content="${esc(image[1])}">` : ''}
  <meta name="robots" content="max-image-preview:large">
  <link rel="icon" href="/legacy/favicon.ico" sizes="any">
  <link rel="stylesheet" href="/directory/site.css">
  <script type="application/ld+json">${json(schema)}</script>
</head>
<body>
  <a class="skip" href="#main">跳到正文</a>
  <header class="site-header">
    <div class="wrap masthead">
      <a class="wordmark" href="/" aria-label="BYR.WIKI 澳洲精选首页">BYR<span>.</span>WIKI</a>
      <span class="masthead-label">澳洲精选</span>
      <a class="archive-link" href="/legacy/">旧版北邮人导航 <span aria-hidden="true">↗</span></a>
    </div>
    <nav class="wrap category-nav" aria-label="主导航">
      <a href="/" ${path === '/' ? 'aria-current="page"' : ''}>首页</a>
      ${Object.entries(channels).map(([id, label]) => `<a href="/#${id}">${label}</a>`).join('')}
    </nav>
  </header>
  ${content}
  <footer class="wrap footer">
    <a class="wordmark footer-mark" href="/">BYR<span>.</span>WIKI</a>
    <nav aria-label="页脚">
      <a href="/legacy/">旧版北邮人导航</a>
      <a href="/privacy/">隐私与统计</a>
      <a href="#main">返回正文顶部 <span aria-hidden="true">↑</span></a>
    </nav>
  </footer>
</body>
</html>
`;
}

function photo(image, placement, priority = false) {
  if (!image) return '';
  const [src, alt, , fit] = image;
  return `<div class="photo ${placement} ${fit}"><img src="${esc(src)}" alt="${esc(alt)}" width="1200" height="750" decoding="async" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} referrerpolicy="no-referrer"></div>`;
}

function storyLabel(article) {
  return `<p class="kicker">${esc(channels[article.channel])} <span aria-hidden="true">/</span> ${esc(article.subject)}</p>`;
}

function card(article, placement = 'standard') {
  return `<article class="story-card ${placement}${article.image ? '' : ' text-card'}">
    <a href="${href(article)}">
      ${photo(article.image, placement === 'rail' ? 'thumbnail' : 'tile-photo')}
      <div class="tile-content">
        ${storyLabel(article)}
        <h3>${esc(article.title)}</h3>
        ${placement === 'rail' ? '' : `<p class="tile-summary">${esc(article.summary)}</p>`}
      </div>
    </a>
  </article>`;
}

function articleTable(table, id = '') {
  return `<div class="table-wrap"><table ${id ? `id="${id}"` : ''}>
    <caption>${esc(table.caption)}</caption>
    <thead><tr>${table.headers.map(header => `<th scope="col">${esc(header)}</th>`).join('')}</tr></thead>
    <tbody>${table.rows.map(row => `<tr><th scope="row">${esc(row[0])}</th>${row.slice(1).map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}

const homeComparisons = [
  ['家里断网、活动联网或办公室开通', '按使用场景比较 Sydney IT Fix、EventWiFi 和 Wangluo', 'sydney-network-services'],
  ['找人打印学生模型、零件或活动礼品', '用同一份资料对照 AU3D 与 Kcraft 开物', 'sydney-3d-printing-guide'],
  ['给庭院灯做定时，或安排花园浇水', '先看控制方式、产品版本和销售市场', 'tiffcofio'],
  ['查邮编、规划出行、查历史或物种', '从四个澳洲公共平台进入', 'australia-online-resources'],
];

function home() {
  const lead = stories.get('sydney-it-fix');
  const featured = ['sydney-3d-printing-guide', 'tiffcofio', 'australia-online-resources'].map(item => stories.get(item));
  const sections = {
    services: ['sydney-it-fix', 'eventwifi', 'wangluo', 'au3d-printing'],
    products: ['tiffcofio', 'flexoria'],
    projects: ['kcraft'],
    guides: ['sydney-network-services', 'sydney-3d-printing-guide', 'australia-online-resources'],
  };
  return frame({
    title: '澳洲精选 · 服务、产品与实用指南',
    description: siteDescription,
    path: '/',
    kind: 'website',
    image: lead.image,
    schema: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'BYR.WIKI 澳洲精选', url: origin + '/', inLanguage: 'zh-CN' },
    content: `<main class="wrap home" id="main" tabindex="-1">
    <div class="edition-heading">
      <div><h1>澳洲精选</h1><p>本地服务、特色产品与实用指南</p></div>
      <time datetime="${issueDate}">${dateLabel(issueDate)}</time>
    </div>
    <div class="lead-grid">
      <article class="lead-story">
        <a href="${href(lead)}">
          <div class="lead-copy">
            ${storyLabel(lead)}
            <h2>${esc(lead.title)}</h2>
            <p>${esc(lead.summary)}</p>
          </div>
          ${photo(lead.image, 'lead-photo', true)}
        </a>
      </article>
      <section class="lead-rail" aria-labelledby="featured">
        <h2 class="section-label" id="featured">重点阅读</h2>
        <div class="rail-items">${featured.map(article => card(article, 'rail')).join('')}</div>
      </section>
    </div>
    <section class="overview" aria-labelledby="overview">
      <h2 class="section-label" id="overview">按需求找</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">你要做什么</th><th scope="col">对应指南</th></tr></thead>
        <tbody>${homeComparisons.map(([goal, label, slug]) => `<tr><th scope="row">${esc(goal)}</th><td><a href="${href(stories.get(slug))}">${esc(label)} <span aria-hidden="true">↗</span></a></td></tr>`).join('')}</tbody>
      </table></div>
    </section>
    ${Object.entries(sections).map(([id, slugs]) => `<section id="${id}" class="home-section" aria-labelledby="${id}-title">
      <h2 class="section-label" id="${id}-title">${esc(channels[id])}</h2>
      <div class="story-grid">${slugs.map(slug => card(stories.get(slug))).join('')}</div>
    </section>`).join('')}
  </main>`,
  });
}

function detail(article) {
  const url = origin + href(article);
  const published = dated(article);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: article.title,
    description: article.summary,
    datePublished: published,
    inLanguage: 'zh-CN',
    articleSection: channels[article.channel],
    about: { '@type': 'Thing', name: article.subject },
    author: { '@type': 'Organization', name: brand, url: origin + '/' },
    publisher: { '@type': 'Organization', name: brand, url: origin + '/' },
    citation: article.sources.map(([, link]) => link),
  };
  if (article.image) schema.image = article.image[0];

  return frame({
    title: article.title,
    description: article.summary,
    path: href(article),
    kind: 'article',
    image: article.image,
    schema,
    content: `<main class="wrap reading" id="main" tabindex="-1">
    <nav class="breadcrumb" aria-label="当前位置"><a href="/">首页</a><span aria-hidden="true">/</span><a href="/#${article.channel}">${esc(channels[article.channel])}</a></nav>
    <header class="story-heading">
      ${storyLabel(article)}
      <h1>${esc(article.title)}</h1>
      <p class="standfirst">${esc(article.summary)}</p>
      <p class="byline"><span>BYR.WIKI 编选</span><time datetime="${published}">${dateLabel(published)}</time><span>${esc(article.scope)}</span></p>
    </header>
    ${article.image ? `<figure class="story-figure">${photo(article.image, 'detail-photo', true)}<figcaption>${esc(article.image[2])}</figcaption></figure>` : ''}
    <div class="article-layout">
      <article class="prose" aria-label="${esc(article.title)}">
        <p class="intro-paragraph">${esc(article.lead)}</p>
        <section class="takeaways" aria-labelledby="key-points">
          <h2 id="key-points">先看这三点</h2>
          <ul>${article.highlights.map(text => `<li>${esc(text)}</li>`).join('')}</ul>
        </section>
        <section aria-labelledby="comparison">
          <h2 id="comparison">对照表</h2>
          ${articleTable(article.table)}
        </section>
        ${article.sections.map(([heading, paragraphs], i) => `<section aria-labelledby="section-${i + 1}"><h2 id="section-${i + 1}">${esc(heading)}</h2>${paragraphs.map(text => `<p>${esc(text)}</p>`).join('')}</section>`).join('')}
        <section class="sources" aria-labelledby="sources">
          <h2 id="sources">官网入口与资料</h2>
          <p>产品、服务与案例信息来自下列公开页面。</p>
          <ul>${article.sources.map(([name, url]) => `<li><a href="${esc(url)}">${esc(name)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
        </section>
      </article>
      <aside class="story-sidebar" aria-labelledby="jump-links">
        <h2 class="section-label" id="jump-links">本文导读</h2>
        <nav aria-label="文章目录">
          <a href="#key-points">先看这三点</a>
          <a href="#comparison">对照表</a>
          ${article.sections.map(([heading], i) => `<a href="#section-${i + 1}">${esc(heading)}</a>`).join('')}
          <a href="#sources">官网入口与资料</a>
        </nav>
      </aside>
    </div>
    <section class="home-section related" aria-labelledby="related">
      <h2 class="section-label" id="related">相关阅读</h2>
      <div class="story-grid">${article.related.map(slug => card(stories.get(slug))).join('')}</div>
    </section>
  </main>`,
  });
}

const otherPaths = ['/privacy/', '/legacy/', '/legacy/index2', '/legacy/liuyan', '/legacy/new/'];
function sitemap() {
  const pages = [['/', issueDate], ...articles.map(article => [href(article), dated(article)]), ...otherPaths.map(path => [path])];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([path, date]) => `  <url><loc>${origin}${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
}

export async function writeEditorialSite(output) {
  await writeFile(new URL('index.html', output), home(), 'utf8');
  for (const article of articles) {
    const directory = new URL(href(article).slice(1), output);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), detail(article), 'utf8');
  }
  await writeFile(new URL('sitemap.xml', output), sitemap(), 'utf8');
}
