import { readFile, readdir } from 'node:fs/promises';

export const newsPath = '/news/';
export const issuePath = date => `${newsPath}${date}/`;
export const newsArticlePath = slug => `${newsPath}${slug}/`;
export const newsBrands = new Set(['sydney-it-fix', 'eventwifi', 'wangluo', 'au3d-printing', 'tiffcofio', 'flexoria', 'kcraft', 'zhaofang']);

export const newsCopy = {
  zh: {
    title: '每日资讯',
    summary: '澳洲本地新闻、科技动态和生活信息，附原始出处与实用延伸阅读。',
    briefs: '资讯速览',
    coverage: '延伸报道',
    archives: '往期资讯',
    view: '查看每日资讯',
    readIssue: '看本期全部资讯',
    source: '查看原文',
    compare: name => `查看本站的 ${name} 指南`,
    visit: name => `访问 ${name} 官网`,
  },
  en: {
    title: 'Daily Briefing',
    summary: 'Australian news, technology and practical updates, with original sources and follow-up reporting.',
    briefs: 'In brief',
    coverage: 'Further reporting',
    archives: 'Past editions',
    view: 'See all briefings',
    readIssue: 'Read the full briefing',
    source: 'Original source',
    compare: name => `Read our ${name} guide`,
    visit: name => `Visit ${name}`,
  },
};

const issueDirectory = new URL('./news/', import.meta.url);
const languages = ['zh', 'en'];
const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const hasText = value => typeof value === 'string' && value.trim().length > 0;
const hasSummary = entry => languages.every(lang => hasText(entry[lang]?.title) && hasText(entry[lang]?.summary));

function validDate(date) {
  return isoDate.test(date) && !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date;
}

function isPublicLink(value) {
  if (typeof value !== 'string' || !value.startsWith('https://') || !URL.canParse(value)) return false;
  const url = new URL(value);
  return url.hostname.includes('.') && !url.username && !url.password;
}

function validateIssue(issue, filename, articleSlugs) {
  const { date, briefs, articles } = issue;
  if (!validDate(date) || filename !== `${date}.json` || !Array.isArray(briefs) || !briefs.length ||
      !Array.isArray(articles) || articles.length > 2) {
    throw new Error(`Invalid news edition ${filename}`);
  }
  const seenSources = new Set();
  for (const brief of briefs) {
    if (!isPublicLink(brief.url) || seenSources.has(brief.url) || !hasText(brief.source) ||
        !validDate(brief.date) || brief.date > date || !hasSummary(brief)) {
      throw new Error(`Invalid or duplicate brief in ${filename}`);
    }
    seenSources.add(brief.url);
  }
  for (const article of articles) {
    const completeBody = languages.every(lang => {
      const sections = article[lang]?.sections;
      return Array.isArray(sections) && sections.length >= 2 &&
        sections.every(section => Array.isArray(section) && section.length >= 2 && section.every(hasText));
    });
    if (!hasText(article.slug) || !slugPattern.test(article.slug) || isoDate.test(article.slug) || articleSlugs.has(article.slug) ||
        !newsBrands.has(article.brand) || !hasSummary(article) || !completeBody ||
        !Array.isArray(article.sources) || article.sources.length < 2 ||
        !article.sources.every(source => hasText(source.name) && isPublicLink(source.url)) ||
        new Set(article.sources.map(source => source.url)).size !== article.sources.length) {
      throw new Error(`Invalid or duplicate article ${article.slug} in ${filename}`);
    }
    articleSlugs.add(article.slug);
  }
}

export async function readNewsIssues() {
  const files = (await readdir(issueDirectory)).filter(name => name.endsWith('.json')).sort().reverse();
  const articleSlugs = new Set();
  const issues = [];
  for (const filename of files) {
    const issue = JSON.parse(await readFile(new URL(filename, issueDirectory), 'utf8'));
    validateIssue(issue, filename, articleSlugs);
    issues.push(issue);
  }
  return issues;
}
