const origin = 'https://byr.wiki';
const project = 'https://github.com/byrwiki/byrwiki';
const wiki = project + '/wiki';
const searchArchive = 'https://byrwiki.github.io/s/';
const oldNewsKey = /^(?:live-news|n-news)-\d+-\d{4}-\d{2}-\d{2}(?:-|$)/i;

const legacyGuide = new Map([
  ['/', wiki],
  ['/index.html', wiki],
  ['/ban_ben_geng_xin_li_shi.html', project + '/commits/master/'],
  ['/chang_jian_yi_wen_f_&_q.html', wiki + '/%E4%BD%BF%E7%94%A8%E5%B8%AE%E5%8A%A9'],
  ['/chapter1.html', wiki],
  ['/somess.html', wiki],
]);

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'about.byr.wiki') {
      const target = legacyGuide.get(url.pathname.replace(/%26/gi, '&'));
      return target ? Response.redirect(target, 301) : new Response('Not found', { status: 404 });
    }

    if (url.hostname === 'so.byr.wiki') {
      return ['/', '/index.html', '/index.htm'].includes(url.pathname)
        ? Response.redirect(searchArchive, 301)
        : new Response('Not found', { status: 404 });
    }

    const knownHost = url.hostname === 'byr.wiki' || url.hostname === 'www.byr.wiki';
    const homepage = ['/', '/index.html', '/index.htm'].includes(url.pathname);
    // Unrelated links from the old deployment must not serve the current homepage.
    if (homepage && Array.from(url.searchParams.keys()).some(key => oldNewsKey.test(key))) {
      return new Response('This page has been retired.', { status: 410 });
    }

    if (knownHost && (url.origin !== origin || (homepage && url.pathname !== '/'))) {
      const path = homepage ? '/' : url.pathname;
      return Response.redirect(origin + path + url.search, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
