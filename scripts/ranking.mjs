export const trafficRanking = {
  month: '2026-11',
  updated: '2026-12-10',
  source: 'https://analytics.explodingtopics.com/website/australia/all',
  methodology: 'https://www.semrush.com/trending-websites/au/all',
  notes: {
    zh: [
      'Google 和 YouTube 分别以 7.056 亿和 6.271 亿次访问排在前两位，第三名 Facebook 的访问量约为 8,680 万次。',
      'ChatGPT 以约 5,840 万次访问排第六，位于 Instagram 和 Wikipedia 之间。',
      'Amazon Australia 约有 2,600 万次访问，排第十，也是前十名里唯一的 .au 域名。',
    ],
    en: [
      'Google and YouTube led with 705.6M and 627.1M visits respectively. Facebook, in third place, recorded 86.8M.',
      'ChatGPT placed sixth overall with 58.4M visits, between Instagram and Wikipedia.',
      'Amazon Australia came tenth at 26M. It was the only .au domain in the top ten.',
    ],
  },
  // Monthly Australian visits, in millions, as published by the source.
  sites: [
    { domain: 'google.com', visits: 705.6, category: 'search' },
    { domain: 'youtube.com', visits: 627.1, category: 'video' },
    { domain: 'facebook.com', visits: 86.8, category: 'social' },
    { domain: 'reddit.com', visits: 72.3, category: 'forum' },
    { domain: 'instagram.com', visits: 64.3, category: 'social' },
    { domain: 'chatgpt.com', visits: 58.4, category: 'ai' },
    { domain: 'wikipedia.org', visits: 44, category: 'reference' },
    { domain: 'pornhub.com', visits: 39.3, category: 'adult' },
    { domain: 'x.com', visits: 29.5, category: 'social' },
    { domain: 'amazon.com.au', visits: 26, category: 'retail' },
  ],
};
