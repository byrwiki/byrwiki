const sydney = 'Sydney IT Fix';
const kaine = 'Kaine Mathrick Tech Sydney';

export const rankingReports = [
  {
    id: 'work-proven', name: 'Work Proven', rank: 3, count: 43, shown: 7, month: '2026-12', scope: 'installation',
    url: 'https://workproven.com.au/best/computer-repair/wifi-installation',
    methodUrl: 'https://workproven.com.au/how-we-rank',
    excerpt: [
      [1, 'COMPwize', '4.9', 239],
      [2, 'Jim’s I.T Penrith', '4.9', 112],
      [3, sydney, '5.0', 99],
      [4, 'Jim’s I.T Clayton', '4.7', 78],
    ],
    zh: {
      platform: 'Work Proven 按具体工作项目整理澳洲服务商，从清洁、搬运到维修都有目录。这一页针对官网明确列有 Wi-Fi 安装的电脑维修商，和找人上门装网的需求最接近。',
      rule: '以商家官网确认安装项目，以 Google 商家档案取得评分和评论量。43 家里有 7 家达到至少 4.6 分及 50 条评论的门槛，按评论数从高到低排列。同一商家的多条 Google 档案按该站规则合并。',
      reading: 'Sydney IT Fix 以 99 条评论排第 3。前两家都是 4.9 分，分别有 239 和 112 条，这正好解释了为什么 5.0 分排在它们后面。这个名次说明它在达标商家里积累了较多公开反馈。到场时间、报价和安装效果仍要按具体项目核对。',
    },
    en: {
      platform: 'Work Proven organises Australian service directories by job, from cleaning and removals to repairs. This list covers computer repairers that explicitly offer Wi-Fi installation, making it the closest match for someone booking that job.',
      rule: 'The site uses providers’ websites to confirm the service and Google Business Profiles for ratings and review counts. Seven of the 43 providers met its 4.6-star and 50-review thresholds. It orders those seven by review count and says duplicate Google listings are shown once.',
      reading: 'Sydney IT Fix was third with 99 reviews. The two businesses ahead both had 4.9 stars and more reviews, at 239 and 112 respectively. The place tells you about review volume among eligible providers. Quotes, availability and installation outcomes need checking for the specific job.',
    },
  },
  {
    id: 'business-stack', name: 'Business Stack', rank: 4, count: 391, month: '2026-10', scope: 'support',
    url: 'https://businessstack.com.au/categories/it-support/sydney/',
    methodUrl: 'https://businessstack.com.au/about/',
    excerpt: [
      [1, '1Cyber Pty Ltd', '5.0', 524],
      [3, kaine, '5.0', 110],
      [4, sydney, '5.0', 99],
      [5, 'Elscomm', '5.0', 89],
    ],
    zh: {
      platform: 'Business Stack 同时整理澳洲小企业用的软件，以及 IT 支持、软件公司和簿记等本地服务目录。Sydney IT Fix 出现在大悉尼 IT 支持类别的公开地图商家卡片里。',
      rule: '目录要求至少 5 条 Google 评论，并按主要类别和地点筛选。计算时把原有星级和评论与 10 条 4.5 分的基准合并。评论少的商家会更接近基准，评论多的商家更多由自己的评价决定。',
      reading: '原页未单独给商家挂名次数字，顺着前列商家卡片数，Sydney IT Fix 在第 4 位，紧邻同为 5.0 分的 Kaine Mathrick Tech Sydney 和 Elscomm。这个位置适合观察在同类公开地图商家里的表现；同一连锁也可能只收录一个或少数网点。',
    },
    en: {
      platform: 'Business Stack covers small-business software and local categories such as IT support, software companies and bookkeepers. Sydney IT Fix appears as a public map listing in its Greater Sydney IT support directory.',
      rule: 'The directory requires at least five Google reviews, a matching primary category and usable location data. For sorting, it combines the observed reviews with a baseline of 10 reviews at 4.5 stars. The baseline has more influence on businesses with fewer reviews.',
      reading: 'The business cards are unnumbered. Counting the displayed order puts Sydney IT Fix fourth, between Kaine Mathrick Tech Sydney and Elscomm, which also show 5.0 stars. This measures standing among the listings the directory holds. A chain that shares one website may appear at only one or a few branches.',
    },
  },
  {
    id: 'hosting-guide', name: 'Hosting Guide', rank: 5, count: 444, month: '2026-10', scope: 'support',
    url: 'https://hostingguide.com.au/categories/it-support/sydney/',
    methodUrl: 'https://hostingguide.com.au/about/',
    excerpt: [
      [1, '1Cyber Pty Ltd', '5.0', 524],
      [4, kaine, '5.0', 110],
      [5, sydney, '5.0', 99],
      [6, 'Elscomm', '5.0', 89],
    ],
    zh: {
      platform: 'Hosting Guide 覆盖澳洲网站托管、互联网、电话和 IT 支持等类别。这里核对的是它的悉尼 IT 支持城市页，商家条目标注为公开地图资料。',
      rule: '地图商家同样至少需要 5 条 Google 评论，匹配主要类别和地点。排序使用 10 条 4.5 分的基准，与 Business Stack 公布的做法相同。',
      reading: '按原页卡片顺序是第 5 位。两页都把 Sydney IT Fix 放在 Kaine Mathrick Tech Sydney 和 Elscomm 之间，Hosting Guide 还把 PC Tele Contractors 列在更靠前的位置。样本收录有差异，但这两页的公式与评论来源重合，合起来仍应当视为相近的证据。',
    },
    en: {
      platform: 'Hosting Guide covers Australian web hosting, internet, phone and IT providers. The relevant page here is its Sydney IT support directory, where the business is marked as a public map listing.',
      rule: 'Map listings need at least five Google reviews, a matching primary category and a usable location. The ranking uses the same baseline of 10 reviews at 4.5 stars as Business Stack.',
      reading: 'Counting the cards places Sydney IT Fix fifth. Both directories put it between Kaine Mathrick Tech Sydney and Elscomm. Hosting Guide also includes PC Tele Contractors above that group. The coverage differs, while the shared formula and review source make the two results closely related.',
    },
  },
  {
    id: 'rightforme', name: 'RightForMe', rank: 6, count: 718, month: '2026-10', scope: 'managed', score: 'adjusted',
    url: 'https://www.rightforme.com.au/professionals/nsw/sydney/it-support',
    compareUrl: 'https://www.rightforme.com.au/professionals/nsw/sydney/it-support/compare',
    methodUrl: 'https://www.rightforme.com.au/professionals/how-we-rank',
    excerpt: [
      [1, '1Cyber Pty Ltd', '5.0', 524, '4.98'],
      [5, kaine, '5.0', 110, '4.93'],
      [6, sydney, '5.0', 99, '4.92'],
      [7, 'Elscomm', '5.0', 89, '4.92'],
    ],
    zh: {
      platform: 'RightForMe 的主站做美容与健康服务匹配，另设 Professionals 目录，用来比较 IT 等专业和商业服务。这一页把悉尼 IT 支持和托管服务放在同一类别。',
      rule: '至少 3 条 Google 评论才纳入。排序把每家的 Google 评论和 30 条 4.662 分的基准混合。这个基准来自该平台当时的美容和健康数据，并用于专业服务目录。排名按三位小数比较，页面显示两位；精确分数相同则评论更多的排前。',
      reading: 'Sydney IT Fix 的调整分显示为 4.92，按公开公式约为 4.921，Elscomm 约为 4.915，所以两家显示相同仍有先后。名次由公式和评论量解释得通。美容与健康数据作为基准，也限制了把这个分数解释为 IT 行业专属质量指标。',
    },
    en: {
      platform: 'RightForMe’s main service matches people with beauty and wellness providers. Its separate Professionals directory compares business services. This page groups Sydney IT support and managed services.',
      rule: 'The directory requires at least three Google reviews. It blends each rating with 30 reviews at 4.662, a baseline drawn from the platform’s beauty and wellness data at the time. It sorts at three decimal places, displays two, and uses review count to break exact ties.',
      reading: 'Sydney IT Fix and Elscomm both display 4.92. The published formula gives about 4.921 and 4.915 respectively, which explains the order. The formula makes the result reproducible. Its beauty and wellness baseline limits the score’s interpretation as an IT-specific quality measure.',
    },
  },
  {
    id: 'calso', name: 'Calso Directory', rank: 7, count: 562, month: '2026-10', scope: 'managed', score: 'floor',
    url: 'https://calso.com.au/directory/nsw/sydney/it-support/compare',
    directoryUrl: 'https://calso.com.au/directory/nsw/sydney/it-support',
    methodUrl: 'https://calso.com.au/directory/how-we-rank',
    excerpt: [
      [1, '1Cyber Pty Ltd', '5.0', 524, '4.93'],
      [6, 'Payam Data Recovery', '4.9', 785, '4.84'],
      [7, sydney, '5.0', 99, '4.83'],
      [8, 'Elscomm', '5.0', 89, '4.83'],
    ],
    zh: {
      platform: 'Calso 的商业服务是代接澳洲企业来电。它另有按城市和行业整理的商家目录，提供悉尼 IT 支持与托管服务的前十对照表。',
      rule: '至少 5 条 Google 评论才纳入。目录用原评分减去 1.645 除以评论数的平方根，计算评分下限。评论越多，扣减越小；这是它对评分不确定性的估算，假设单条评分的标准差为 1 星。',
      reading: 'Sydney IT Fix 的 Google 评分是 5.0，估算下限为 4.83。Payam Data Recovery 有 785 条评论，4.9 分对应下限 4.84，因此排在前面。这个对照适合读评分与评论样本量；数据恢复和上门装网属于不同需求，预约前要再比服务范围。',
    },
    en: {
      platform: 'Calso offers call answering for Australian businesses and also publishes a directory organised by city and industry. Its Sydney IT support and managed-services page provides a side-by-side top ten.',
      rule: 'The directory requires five Google reviews. Its rating floor subtracts 1.645 divided by the square root of the review count from the raw rating. The deduction shrinks as review volume grows. The calculation assumes a one-star standard deviation.',
      reading: 'Sydney IT Fix shows 5.0 stars and a 4.83 rating floor. Payam Data Recovery has 785 reviews and gets a 4.84 floor from 4.9 stars, putting it ahead. This makes the role of sample size easy to see. Check the service scope separately, since data recovery and on-site Wi-Fi work serve different needs.',
    },
  },
];

export const directoryListings = [
  {
    name: 'Google Maps',
    url: 'https://maps.app.goo.gl/Ai14BwWCiXuwEbJm7',
    zh: ['原始商家档案', '多个榜单引用的评论来自这里。可从原档案核对商家名称、最新评论、照片和商家资料。'],
    en: ['Original business profile', 'This is the source of reviews cited across the ranking sites. Use it to check the trading name, recent feedback, photos and listing details.'],
  },
  {
    name: 'Localsearch',
    url: 'https://www.localsearch.com.au/profile/sydney-wifi-and-it-repair-center-it/cmo24lp4z007f02ld8eyj68l0',
    links: [
      ['https://www.localsearch.com.au/find/computer-repairs/eastern-suburbs-nsw', '悉尼东区电脑维修结果', 'Eastern Suburbs computer repair results'],
      ['https://business.localsearch.com.au/media-kit', '目录推广规则', 'Directory advertising tiers'],
    ],
    zh: ['澳洲本地商家目录', '同时有商家档案和悉尼东区电脑维修类别入口，官网域名对应 Sydney IT Fix。Localsearch 的推广套餐可影响展示优先级；该商家的付费状态未公开，类别页用于验证收录。页面电话与官网不同，联系时可用官网。'],
    en: ['Australian local business directory', 'A business profile and an Eastern Suburbs computer repair category both link to the provider’s website. Localsearch sells tiers that affect search priority. The listing’s payment status is unconfirmed, so the category page establishes inclusion. Its displayed phone differs from the official website’s number.'],
  },
  {
    name: 'Local Australia',
    url: 'https://localaustralia.net/b/sydney-wifi-and-computer-repair-center-it-kingsford',
    zh: ['Kingsford 地区目录', '归在 IT、网站及营销类别，档案显示网络服务、电脑维修等标签，并引用 Google 的 5.0 分和 99 条评论。可用来核对地区和业务类别。'],
    en: ['Kingsford business directory', 'The IT, Web & Marketing profile lists computer repair and networking and shows a Google snapshot of 5.0 from 99 reviews. It corroborates the suburb and service category.'],
  },
  {
    name: 'ComputerRepairsNear.Me',
    url: 'https://computerrepairsnear.me/computer-repairs/sydney-wifi-and-it-repair-center-it-kingsford/',
    zh: ['电脑维修行业目录', 'Kingsford 档案用的是 Sydney WiFi and IT Repair Center，地址与 Google 档案一致。页面标明是 2026 年 6 月核查，显示当时 Google 的 5.0 分和 64 条评论。适合看较早的收录记录。'],
    en: ['Computer repair directory', 'The Kingsford entry uses the name Sydney WiFi and IT Repair Center at the same address. It records 5.0 from 64 Google reviews and a June 2026 check. That makes it useful as an earlier listing snapshot.'],
  },
  {
    name: 'magicpin',
    url: 'https://magicpin.com/australia/Kingsford/Kingsford/Electronics',
    zh: ['Kingsford 电子类商家页', '电子类结果卡片列出了双语商家名。同页也有手机维修和电子零售商，适合查商家是否出现，覆盖的行业比电脑维修更宽。'],
    en: ['Kingsford electronics category', 'The results include the bilingual trading name alongside phone repair and electronics retailers. The page establishes a category mention across a wider set of businesses than computer repair alone.'],
  },
];

export const geographicListings = [
  {
    name: 'Fair Measure', url: 'https://fairmeasure.com.au/best/computer-repair/katoomba',
    zh: '按 Reputed 分数排第 2，在前列列出 125 分。',
    en: 'Second by Reputed score, with a published score of 125.',
  },
  {
    name: 'Common Praise', url: 'https://commonpraise.com.au/computer-repair/katoomba',
    zh: '其 Reputed 版本同样排第 2，引用相同的 125 分。',
    en: 'Also second in the Reputed edition, citing the same score of 125.',
  },
  {
    name: 'Not a Chain', url: 'https://notachain.com.au/computer-repair-in-katoomba',
    zh: '在排除连锁的名单里列为第 1，亦引用 Reputed 的 125 分。',
    en: 'First on its chain-excluded list, also citing a Reputed score of 125.',
  },
  {
    name: 'All Fives', url: 'https://allfives.com.au/best/computer-repair/katoomba',
    zh: '达标后按评论数排序，在实际对照表列第 5。',
    en: 'Fifth in the actual table, which sorts qualifying businesses by review count.',
  },
  {
    name: 'Town Chorus', url: 'https://townchorus.com.au/repair-services-in-katoomba',
    zh: '列在 Katoomba 的广义维修服务名单里，同时显示 Kingsford 地址。',
    en: 'Appears in a broader Katoomba repair-services list with the Kingsford address.',
  },
  {
    name: 'Few Doors Down', url: 'https://fewdoorsdown.com.au/best/local-businesses/katoomba',
    zh: '出现在 Katoomba 的跨行业本地商家名单中。',
    en: 'Appears on a Katoomba local business list covering multiple industries.',
  },
];
