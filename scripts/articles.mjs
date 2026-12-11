export const issueDate = '2026-12-12';

export const channels = {
  services: '服务',
  products: '产品',
  projects: '项目',
  guides: '实用指南',
};

const electricalSafety = ['昆士兰电气安全办公室 · 选购电气设备', 'https://www.electricalsafety.qld.gov.au/electrical-equipment/buying-and-using-electrical-equipment'];
const unsplash = id => `https://images.unsplash.com/photo-${id}?w=1200&q=75&auto=format&fit=crop`;
const art = {
  sydney: ['https://www.sydneyitfix.au/images/featured/mcmahons-point/card.jpg', '透过圆形窗户看到悉尼海港大桥', 'Sydney IT Fix 案例页配图', 'cover'],
  event: ['https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&q=75&auto=format&fit=crop', '会场观众面向舞台', 'EventWiFi 官网配图（Unsplash，场景示意）', 'cover'],
  print: ['https://au3d.au/case-studies/sydney-chinese-entrepreneurs-gala-2026/assets/lantern.webp', '晚宴现场的红色 3D 打印宫灯', 'AU3D 官网案例照片', 'cover'],
  kcraft: ['https://kcraft.au/assets/products/deer-votive-lantern-1.webp', '带鹿形图案的 3D 打印灯饰', 'Kcraft 开物官网作品图片', 'contain'],
  flex: ['https://flexorias.shop/assets/B0GRXSZJSY.jpg', 'Flexoria 双出口数字浇水定时器', 'Flexoria 官网产品图片', 'contain'],
  tiff: ['https://tiffcofio.shop/assets/B0B4RQMMBR.jpg', 'TiFFCOFiO 户外多插口供电地桩', 'TiFFCOFiO 官网产品图片', 'contain'],
  office: [unsplash('1637665662134-db459c1bbb46'), '白色会议桌、座椅和壁挂显示屏', '办公室场景示意 · Craig Lovelidge / Unsplash', 'cover', 'https://unsplash.com/photos/s-KphF10sWM'],
  network: [unsplash('1750711731797-25c3f2551ff8'), '插着多根彩色网线的网络交换机', '网络设备示意 · User_Pascal / Unsplash', 'cover', 'https://unsplash.com/photos/vE5AKQRUs7c'],
  city: [unsplash('1745153575167-3c7c00fdecfb'), '悉尼港与市区天际线', '悉尼港 · Luis Chávez / Unsplash', 'cover', 'https://unsplash.com/photos/qKEi0eBL3TQ'],
  model: [unsplash('1743056586194-837401d75e0a'), '3D 打印机正在制作一个小模型', '3D 打印场景示意 · Jakub Żerdzicki / Unsplash', 'cover', 'https://unsplash.com/photos/Px1eDMRm9xY'],
};

export const articles = [
  {
    slug: 'sydney-it-fix',
    channel: 'services',
    subject: 'Sydney IT Fix',
    scope: '悉尼家庭与小企业',
    title: '悉尼家里 Wi-Fi 总掉线，先查线路还是信号？',
    summary: '从全屋一起断网、单个房间信号弱到电脑连不上，分清问题再预约。附 Sydney IT Fix 的上门服务、价格入口和公开案例。',
    lead: '只有书房的视频会议常掉线，和全家设备同时断网，值得做不同的排查。Sydney IT Fix 在悉尼提供上门网络和电脑支持。联系之前，先把故障出现在哪些房间、哪些设备受影响记下来，报价也更容易对准需求。',
    image: art.sydney,
    highlights: ['只有某个房间掉线时，记录靠近路由器和故障位置的连接差异。', '全屋所有设备一起断网时，先查看服务商的故障通知，并记下 NBN 设备指示灯状态。', '上门前确认诊断费、设备费和施工范围。'],
    table: {
      caption: '按症状整理给技术人员的信息',
      headers: ['常见症状', '先记录什么', '对应咨询方向'],
      rows: [
        ['全屋设备同时离线', '时间、频率、NBN 设备指示灯及服务商故障通知', '宽带故障诊断'],
        ['路由器旁顺畅，隔房就掉线', '故障房间、户型、已有网口及施工限制', '全屋 Wi-Fi 覆盖'],
        ['只有一台电脑连不上', '电脑型号、报错截图、是否能连其他网络', '电脑或网络设置'],
      ],
    },
    sections: [
      ['能预约哪些项目', [
        '官网把家庭网络、NBN 开通与故障、电脑维修和小企业 IT 分开列出。核对时的公开起价为 NBN 开通设置 A$110、Wi-Fi 覆盖检查 A$165，均含 GST。实际费用、是否另需设备和当前价格，以预约时的确认及官网为准。',
        '如果房东或物业限制打孔，最好在派单前说明。远程支持可能适用于软件和部分设置，楼层之间、独立车库或厚砖墙带来的覆盖问题更适合现场检查。',
      ]],
      ['一个公开案例能说明什么', [
        'Sydney IT Fix 公布的 McMahons Point 案例中，一套多房间公寓因厚砖墙出现覆盖死角，现场又有限制施工的要求。案例记录了重新布置 Mesh 节点，并在交接前逐房间核对连接与漫游的过程。',
        '这类案例最值得参考的是验收方法。说清楚你在意的房间和设备，例如二楼办公、卧室通话或电视串流，交付时就可以按这些使用场景逐一检查。',
      ]],
      ['预约时怎样描述需求', [
        '把地址所在区、NBN 服务商、路由器型号、受影响的位置和常见掉线时段写在同一条信息里。已有测速只是线索，写清测试地点和是否连着 Wi-Fi，比只报一个数字更有用。',
      ]],
    ],
    sources: [
      ['Sydney IT Fix · 服务与覆盖', 'https://www.sydneyitfix.au/'],
      ['Sydney IT Fix · 公开价格页', 'https://www.sydneyitfix.au/pricing'],
      ['McMahons Point 全屋 Wi-Fi 案例', 'https://www.sydneyitfix.au/cases/mcmahons-point-harbour-residence-whole-home-wifi'],
    ],
    related: ['sydney-network-services', 'eventwifi', 'wangluo'],
  },
  {
    slug: 'eventwifi',
    channel: 'services',
    subject: 'EventWiFi',
    scope: '展会、市集与临时场地',
    title: '展会收款、扫码入场和直播，需要怎样的临时网络？',
    summary: '梳理 EventWiFi 的临时网络、设备租用和现场支持，附活动主办方可以直接使用的询价清单。',
    lead: '场地方说有 Wi-Fi，只能回答能不能连上这一个问题。收款、签到和直播往往集中在同一时段，主办方还需要确认覆盖区域、同时使用的设备，以及主连接中断时谁来处理。EventWiFi 为活动和临时场地提供这类服务。',
    image: art.event,
    highlights: ['先把收款、签到、直播和嘉宾网络按重要程度排清楚。', '提前向场地方确认是否能接有线网络、是否允许第三方设备。', '询价时同时确认技术人员的到场、彩排和撤场时间。'],
    table: {
      caption: '按活动用途向供应商提问',
      headers: ['用途', '可能受影响的环节', '询价时确认'],
      rows: [
        ['摊位收款、扫码签到', '开场人流高峰、多个摊位同时交易', '收款区和入口覆盖、设备数及备用方案'],
        ['直播和演示', '持续上传、彩排和主连接切换', '上行能力、有线接入和备用连接能否现场测试'],
        ['嘉宾上网', '人多时容量和覆盖变化', '嘉宾网络与工作人员网络如何安排'],
      ],
    },
    sections: [
      ['服务范围怎么拆解', [
        '官网把活动 Wi-Fi、临时互联网、场地勘测、设备租用和现场支持分列。只租设备和交给团队负责设计、搭建及值守，是不同的交付范围。先明确由谁负责测试和应急，再比较两者。',
        '活动地点也影响方案。如果场馆已经有可用的有线接入，但摊位间隔大，重点可能在覆盖。若要在临时帐篷或施工地点联网，先确认可用线路或移动信号，再谈场地内部如何布置。',
      ]],
      ['主办方可以直接准备的资料', [
        '发出场地图、开闭场日期、预计设备数、收款点和直播台位置，标注活动最不能中断的环节。若有多个展商，最好注明他们是否自带设备，以及哪些区域与观众共用。',
        '报价最终应能回答谁负责到场、什么时候能联调、没有场馆网络时如何备用、哪段时长包含现场支持。公开案例能说明供应商做过哪些环境，仍要以你的场地条件为准。',
      ]],
    ],
    sources: [
      ['EventWiFi · 活动网络与设备租用', 'https://eventwifi.au/'],
      ['EventWiFi · 直播网络服务', 'https://eventwifi.au/services/live-streaming-internet'],
      ['EventWiFi · 公开案例', 'https://eventwifi.au/case-studies'],
    ],
    related: ['sydney-network-services', 'sydney-it-fix', 'wangluo'],
  },
  {
    slug: 'au3d-printing',
    channel: 'services',
    subject: 'AU3D',
    scope: '悉尼 Waterloo · 全澳配送',
    title: '从一张草图到打印成品，怎样向 AU3D 询价？',
    summary: '按已有模型、只有照片和小批量订单三种情况，整理 AU3D 的定制打印流程、材料沟通和交付问题。',
    lead: '一份现成 STL、一张旧零件照片和一批活动礼品，对打印工作室意味着不同的工作。AU3D 的悉尼工作室接受模型文件、照片或想法，并提供小批量制作。把建模、打印和配送拆开问，更容易判断报价里包含哪些工作。',
    image: art.print,
    highlights: ['已有模型时，发文件并明确实际尺寸单位、件数和使用场景。', '只有照片时，补上至少一个真实尺寸，说明是否需要建模与修改。', '有活动截止日时，分开确认样件、正式制作和配送时间。'],
    table: {
      caption: '三类定制需求的询价资料',
      headers: ['你手里有什么', '可以先提交', '下单前确认'],
      rows: [
        ['STL、3MF、OBJ 或 STEP', '文件、尺寸单位、数量、使用场景', '材料、外观、尺寸公差及交期'],
        ['照片、草图或一个想法', '多角度照片、参考尺寸与用途', '建模费用、预览及修改范围'],
        ['原型或小批量订单', '样件要求、数量、各批次日期', '样件确认方式、批量价格及配送'],
      ],
    },
    sections: [
      ['工作室与线上商店分别适合什么', [
        'AU3D 的中文站有询价入口、成品商店和关于材料与文件的入门内容。选现成礼物时，可以先看商品页的尺寸和交付选项。对零件、原型或其他定制需求，询价表更便于交代用途和要求。',
        '官网列出悉尼 Waterloo 工作室，可预约自取，并提供全澳追踪配送。体积大、容易变形或赶活动的订单，最后交付日期最好包含包装、递送及自取窗口。',
      ]],
      ['官网案例里的定制项', [
        'AU3D 展示过悉尼华商晚宴的红色宫灯，案例照片可见带会名的底座。类似项目可以把主体、文字、颜色和现场摆放位置分开确认，先用样件检查尺寸与辨识度，再安排制作。',
        '打印件的材料和精度取决于用途。做外观样品时可以优先说明表面效果，做替换零件时则应标明配合部位、受力方式和工作环境，让供应方先判断可行性。',
      ]],
    ],
    sources: [
      ['AU3D · 中文首页与定制流程', 'https://au3d.au/zh/'],
      ['AU3D · 提交文件与询价', 'https://au3d.au/zh/quote/'],
      ['AU3D · 悉尼华商晚宴宫灯案例', 'https://au3d.au/case-studies/sydney-chinese-entrepreneurs-gala-2026/'],
    ],
    related: ['sydney-3d-printing-guide', 'kcraft', 'australia-online-resources'],
  },
  {
    slug: 'kcraft',
    channel: 'projects',
    subject: 'Kcraft 开物',
    scope: '悉尼 · 文创与品牌定制',
    title: 'Kcraft 开物的 3D 打印设计，适合什么样的礼物和活动？',
    summary: '从灯具、花器和摆件到活动礼品、品牌周边，带读者分清选现货、发设计稿和做批量定制的入口。',
    lead: '买一件有设计感的花器，和为一场活动制作一批带标识的礼品，准备工作很不一样。悉尼的 Kcraft 开物官网同时展示可选的成品、作品图库，以及定制和企业批量制作入口。',
    image: art.kcraft,
    highlights: ['先浏览作品确定尺寸、配色和造型方向。', '需要文字、Logo 或指定包装时，询问是否能先确认预览与样件。', '企业礼品排期应覆盖打样确认、批量制作和到货。'],
    table: {
      caption: '按购买目的选择沟通方式',
      headers: ['需求', '先看什么', '要确认什么'],
      rows: [
        ['买现成灯具、花器或摆件', '作品或成品页面', '实物尺寸、配色、库存和取货方式'],
        ['为个人做定制礼物', '相近作品与参考照片', '可修改的部分、建模费用和预计交期'],
        ['活动或品牌周边', '企业定制与作品案例', '数量、样件、标识位置和包装'],
      ],
    },
    sections: [
      ['官网有哪些作品和服务', [
        '公开作品涉及螺旋纹台灯、花器、蝴蝶兰摆件和收纳等日常用品。它也提供按模型或照片定制，以及给企业制作活动礼品、品牌周边和展陈道具的服务。成品可帮助判断它的造型语言，项目能力则要结合自己的规格确认。',
        '如果用于礼物或展陈，准备正面和侧面参考图、实物的大致尺寸、希望保留的细节。对企业标识，尽量提供可使用的清晰文件，并讲清哪些字要在多远的距离看清。',
      ]],
      ['批量制作前先定哪些细节', [
        '可以先用一件样品确认颜色、文字可读性和包装后的尺寸。样件通过后再明确数量、入库或到场时间，以及后续追加少量时的交付条件。现场要摆在桌面、悬挂或用作手持道具，也应提前告知。',
        '如果重点是按现成工程模型做一个尺寸和装配要求明确的零件，可以同时参考悉尼 3D 打印对比，按同一份资料询价。',
      ]],
    ],
    sources: [
      ['Kcraft 开物 · 工作室官网', 'https://kcraft.au/'],
      ['Kcraft 开物 · 作品', 'https://kcraft.au/work/'],
    ],
    related: ['sydney-3d-printing-guide', 'au3d-printing', 'australia-online-resources'],
  },
  {
    slug: 'wangluo',
    channel: 'services',
    subject: 'Wangluo',
    scope: '悉尼 · 企业 IT 与办公室部署',
    title: '新办公室开张前，网络、电脑和账号怎么排期？',
    summary: '以 Wangluo 的悉尼企业 IT 和办公室部署服务为例，整理线路、设备、账号登记与交接顺序。',
    lead: '办公室开张的关键问题，是员工进门后能否连上网、登录账号和开始工作。Wangluo 的官网列有办公室网络、设备采购、Microsoft 365 和 IT 托管等服务。询价前可以按下面的顺序梳理工作，区分开业必须完成的项目和可以稍后安排的工作。',
    image: art.office,
    highlights: ['先核对场地交接日、员工到岗日、现有线路和大楼施工要求。', '列出员工、访客、收款终端和办公设备各自的接入需求。', '交付时拿到设备清单、账户归属和故障响应方式。'],
    table: {
      caption: '搬入办公室前的三个里程碑',
      headers: ['时间点', '交付物', '适合询问的服务'],
      rows: [
        ['拿到平面图后', '线路和设备位置、开通与施工依赖', '办公室网络、运营商协调'],
        ['员工搬入前', '电脑与账号可用、网络覆盖和常用设备测试', '设备采购与部署、Microsoft 365'],
        ['第一周运转后', '管理员交接、变更记录、报障联系人', 'Helpdesk 与持续 IT 支持'],
      ],
    },
    sections: [
      ['从办公室网络到日常运营', [
        'Wangluo 将办公室部署与日常 IT 托管分列。若新场地涉及网络、打印机、会议设备和员工电脑，可以先让供应商列清本次交付边界。若还有长期 Helpdesk 需求，另外问清响应方式、支持时段和每月范围。',
        '官网也列出网站、Google 商户、飞书或 Lark 自动化等项目。它们适合放在能验收的单独任务里，例如新站表单可用或员工审批能跑通，方便与现场基础设施分开验收。',
      ]],
      ['北悉尼办公室案例可参考什么', [
        'Wangluo 网站展示的北悉尼办公室项目，面向约 30–50 人团队，为读者提供了一个从线路开通到办公使用的参考场景。看类似案例时，可以留意办公室面积、入住人数、现成网口和运营商开通条件。',
        '询价表格里建议加上三项：要保留的设备、必须在搬入前可用的系统、负责人能在什么时间进入现场。这样供应商比较容易把采购、施工协调和交接排进同一份计划。',
      ]],
    ],
    sources: [
      ['Wangluo · 企业技术服务', 'https://www.wangluo.au/zh'],
      ['Wangluo · 办公室开通与搬迁', 'https://www.wangluo.au/zh/solutions/office-setup-relocation'],
      ['Wangluo · 北悉尼办公室网络案例', 'https://www.wangluo.au/zh/projects/north-sydney-office-network'],
    ],
    related: ['sydney-network-services', 'sydney-it-fix', 'eventwifi'],
  },
  {
    slug: 'flexoria',
    channel: 'products',
    subject: 'Flexoria',
    scope: '美国目录 · 家居园艺产品',
    title: '单区、双区还是按用水量？Flexoria 浇水定时器怎么选',
    summary: '通过 Flexoria 的单出口、双出口及带流量计型号，说明适用场景和下单前应核对的接口与配送。',
    lead: '一个水龙头接一条软管，通常先看定时功能。草坪和花盆需要分别安排，则要看设备能否分区。Flexoria 官网展示户外照明定时器与园艺浇水定时器，商店以美国市场为主。澳洲读者可以先对照功能，再核对本地购买和适配条件。',
    image: art.flex,
    highlights: ['一条管道先看单出口的安排频次，两个不同用水区域再考虑双出口。', '带流量计的用途是了解或按产品说明管理用水量，确认型号实际支持哪些控制方式。', '澳洲地址、接头牙型和实际销售版本要分开核对。'],
    table: {
      caption: '三个园艺浇水产品页面对比',
      headers: ['官网产品', '适合哪类需求', '下单前核对'],
      rows: [
        ['Digital Water Timer FX-1002A', '单条软管的定时浇水', '进出水连接、可设置的时段'],
        ['Dual-Outlet Digital Water Timer', '两个浇水区域', '两个出口可分别设置的范围'],
        ['Hose Timer with Water Flow Meter', '想查看用水数据的场景', '显示单位、测量条件与实际控制模式'],
      ],
    },
    sections: [
      ['为什么先看浇水区域', [
        '阳台花盆、后院草坪和菜床需要的频次往往不同。两个区域如果用同一个时间，是否需要多出口仍取决于你能否接受同时浇水。准备一张简单的水龙头、软管和目标区域示意，比较型号更直观。',
        '品牌另有三插口户外灯定时器等照明产品。给花园浇水和给灯具通断电属于不同的产品线，浏览系列页时应按使用场景逐个确认型号。',
      ]],
      ['澳洲读者需要核对哪些条件', [
        '官网公布美国配送条款并提供 Amazon.com 链接。准备在澳洲使用时，应向销售方确认邮编能否配送、退货由谁处理，以及园艺接口是否符合现有水龙头和软管。电气产品另外核对澳规插头及当地合规说明。',
        '品牌系列页适合用来比较功能。最终下单前，保存具体型号、销售地区及产品说明，方便收到货时按同一版本验收。',
      ]],
    ],
    sources: [
      ['Flexoria · 购买和配送说明', 'https://flexorias.shop/shopping-information/'],
      ['Flexoria · 园艺定时器系列', 'https://flexorias.shop/collections/garden-watering-timers/'],
      ['Flexoria · 双出口数字浇水定时器', 'https://flexorias.shop/products/dual-outlet-water-timer/'],
      ['Flexoria · 流量计定时器', 'https://flexorias.shop/products/water-flow-meter-timer/'],
      electricalSafety,
    ],
    related: ['tiffcofio', 'australia-online-resources', 'kcraft'],
  },
  {
    slug: 'tiffcofio',
    channel: 'products',
    subject: 'TiFFCOFiO',
    scope: '美国目录 · 户外照明',
    title: 'TiFFCOFiO 户外灯定时器，有哪几种控制方式？',
    summary: '以 TiFFCOFiO 官网的机械定时、光感、遥控和多插口产品为例，比较控制需求，并注明美国销售目录与澳洲适配。',
    lead: '有的门廊灯每天都在同一时间开关，有的希望天黑自动亮，临时聚会又可能需要手动控制。TiFFCOFiO 的公开产品目录主要面向美国市场，适合拿来了解设计和控制方式。澳洲读者在购买电气设备前，还要独立核实型号和当地合规情况。',
    image: art.tiff,
    highlights: ['固定时段优先比较机械或数字定时；希望随日落变化时再看光感功能。', '遥控、多组插口和分组控制是不同功能，按具体型号核实。', '该站是美国目录，澳洲购买前确认当地适用的版本、配送和售后。'],
    table: {
      caption: '户外灯控制方式对照',
      headers: ['控制方式', '适合哪类场景', '读规格时核对'],
      rows: [
        ['机械定时', '每天按固定时段开灯', '最小时间间隔、每日循环方式'],
        ['光感开关', '根据天色变化开启', '感光条件、结束模式和安装位置要求'],
        ['遥控定时', '需要临时调整的活动和节日布置', '遥控范围、控制模式'],
        ['多插口地桩', '同一区域有多件装饰灯', '插口布置及每个插口的控制方式'],
      ],
    },
    sections: [
      ['官网目录可以怎么看', [
        'TiFFCOFiO 有机械式户外定时器、光感、遥控和多插口供电地桩，也列有延长线等相关产品。以官网列出的六插口遥控地桩为例，插口数量是外形规格；哪些插口分组、如何切换控制，要回到对应型号的详情。',
        '比较门廊和庭院的照明需求时，先画出灯的位置、预计每天的开关方式和需要单独控制的区域，再看哪一类功能合适。品牌的圣诞照明规划文章可以用于了解这些分类。',
      ]],
      ['在澳洲使用前需要确认什么', [
        '美国目录的插头、电压、产品认证和配送承诺不能代替澳洲销售型号的说明。澳洲读者应选择符合本地要求的设备，按电气安全办公室的指引核对合规标志和本地供应信息。',
        '同一系列在不同卖家页面可能有多个版本。最终要按具体型号对照资料和购买条款，尤其是室外使用范围及售后地点。',
      ]],
    ],
    sources: [
      ['TiFFCOFiO · 产品目录', 'https://tiffcofio.shop/'],
      ['TiFFCOFiO · 光感户外定时器', 'https://tiffcofio.shop/products/outdoor-photocell-timer/'],
      ['TiFFCOFiO · 遥控多插口供电地桩', 'https://tiffcofio.shop/products/remote-power-stake-timer/'],
      ['TiFFCOFiO · 购买与配送说明', 'https://tiffcofio.shop/shopping-information/'],
      electricalSafety,
    ],
    related: ['flexoria', 'australia-online-resources', 'kcraft'],
  },
  {
    slug: 'sydney-3d-printing-guide',
    channel: 'guides',
    subject: '悉尼 3D 打印',
    scope: '学生模型、工程原型与活动礼品',
    title: '悉尼 3D 打印怎么选？AU3D 与 Kcraft 开物询价对比',
    summary: '把学生模型、功能零件、设计好物和活动批量品放在同一张表里，用一份简报向两家悉尼工作室询价。',
    lead: '选悉尼 3D 打印工作室，可以先区分你要做的是模型、能装配的零件，还是有设计要求的礼物。AU3D 公布了按文件、照片和小批量需求询价的流程。Kcraft 开物展示作品图库、成品和企业品牌定制入口。两站都有定制服务，下面这张表按起步资料和要验收的结果来比较。',
    image: art.model,
    highlights: ['学生作业先明确截止日、底板尺寸、比例和数量。', '功能零件要给配合位置、用途、尺寸和工作环境。', '礼品或批量周边先确认样件，交期按成品到手日计算。'],
    table: {
      caption: '按交付物找合适的 3D 打印入口',
      headers: ['想完成的事', '先看哪个入口', '报价要能回答'],
      rows: [
        ['打印学生建筑模型或展示件', 'AU3D 文件询价、Kcraft 作品与定制', '比例、最大尺寸、分件方式、取件日'],
        ['测试一个功能零件或样件', 'AU3D 来图询价', '文件可打印性、材料、配合面公差'],
        ['选现成装饰品或送礼', 'Kcraft 作品、AU3D 商店', '尺寸、材质、现货及交付选择'],
        ['为活动制作一批礼品', 'Kcraft 企业定制、AU3D 小批量询价', '样件、文字换版、数量、包装、到货日'],
      ],
    },
    sections: [
      ['准备一份可复用的询价信息', [
        '按顺序写下成品用途、最大外形尺寸、数量、交付日期和收件邮编。附件使用清晰的模型、图纸、参考照片或草图。只有图片时加一项实际尺寸，有特定外观时说明哪一面朝前或向上。',
        '学生模型经常需要满足比例、占地尺寸和搬运要求。老师要求的比例与作品底板尺寸应一起写清。组装件则标出接头和插槽，询问是否可先打印一个关键部位的小样。',
      ]],
      ['怎样比较两个报价', [
        '让两个供应方基于同一数量、材料目标、交期和附件估价。分别确认建模或修模、样件、正式打印、后处理和配送。交付形式不同，会让表面金额看起来难以比较。',
        '遇到时间紧的项目，可以问最早完成样件的日期、是否需要当天确认，以及能否预约自取。报价有效期、物流和材料库存以接单页面和书面确认的信息为准。',
      ]],
    ],
    sources: [
      ['AU3D · 定制与材料入口', 'https://au3d.au/zh/'],
      ['AU3D · 文件与询价', 'https://au3d.au/zh/quote/'],
      ['Kcraft 开物 · 工作室与企业定制', 'https://kcraft.au/'],
      ['Kcraft 开物 · 作品列表', 'https://kcraft.au/work/'],
    ],
    related: ['au3d-printing', 'kcraft', 'australia-online-resources'],
  },
  {
    slug: 'sydney-network-services',
    channel: 'guides',
    subject: '悉尼网络服务',
    scope: '家庭、活动与企业办公室',
    title: '家里断网、活动用网和办公室搬迁，分别该找谁？',
    summary: '在相同城区，三类问题的交付差别很大。对照 Sydney IT Fix、EventWiFi 与 Wangluo 的公开服务范围。',
    lead: '三种咨询都叫「网络有问题」，交付内容却随场景变化。家庭看故障诊断和房间覆盖，活动看当天容量和备用，办公室看日常可维护和交接。以下对照依据三个站点的公开服务资料，供应商最终范围以书面报价为准。',
    image: art.network,
    highlights: ['家庭故障描述房间、设备和断网时间。', '活动报价写明使用人数、设备用途、现场日期和备用网络。', '办公室项目要求一份可交接的清单和支持范围。'],
    table: {
      caption: '三类网络任务与对应官网入口',
      headers: ['场景', '可查看的服务', '约定的验收标准'],
      rows: [
        ['家庭 Wi-Fi/NBN 或电脑故障', 'Sydney IT Fix', '指定房间、设备连接与常用应用恢复情况'],
        ['展会、直播、市场临时网络', 'EventWiFi', '收款与直播覆盖、彩排、备用连接与值守'],
        ['办公室开通和长期 IT 支持', 'Wangluo', '网络、设备及账号交接、后续报障方式'],
      ],
    },
    sections: [
      ['问「能不能做」之前先确认时间和场所', [
        '家庭比较范围和出勤。活动建议先看场馆规则，因为线路和设备的进场权限会直接限制方案。办公室则应把物业批准、运营商开通和搬迁窗口排在一张时间表上。',
        '三个场景都有远程咨询的可能。现场覆盖、设备安装或走线的需求，可以先发户型、场地图或办公室平面图，供应方据此确认是否需要勘测。',
      ]],
      ['把验收写成使用场景', [
        '家庭可以在楼上书房开视频会议并切到客厅验证连接。活动适合在开场前用实际收款终端和直播设备一起联调。办公室项目可以指定新员工登录、会议室联网和办公打印，逐项验收。',
        '有连续运营要求的场景，还应询问故障期间由谁接手、备用服务是否包含在报价，以及交接资料是否齐备。这些问题比对比设备型号更接近实际使用结果。',
      ]],
    ],
    sources: [
      ['Sydney IT Fix · 服务与覆盖', 'https://www.sydneyitfix.au/'],
      ['EventWiFi · 临时网络与现场支持', 'https://eventwifi.au/'],
      ['Wangluo · 企业技术服务', 'https://www.wangluo.au/zh'],
    ],
    related: ['sydney-it-fix', 'eventwifi', 'wangluo'],
  },
  {
    slug: 'australia-online-resources',
    channel: 'guides',
    subject: '澳洲公共平台',
    scope: '寄件、出行和学习',
    title: '澳洲四个实用公共网站，寄件、出行和找资料怎么用？',
    summary: '按具体任务介绍 Australia Post、Transport for NSW、Trove 和 Atlas of Living Australia，并给出原站入口。',
    lead: '查一个邮编、安排一次跨区通勤和找一张老照片，最快的入口各不相同。这份清单从任务出发，列出四个公开平台和每个平台可以直接查到的信息。它也适合刚到澳洲或需要为作业找一手资料的读者收藏。',
    image: art.city,
    highlights: ['查邮件地址先核对 suburb、州和邮编。', '规划新州出行时选实际出发时间，再看换乘、步行和服务提醒。', '引用历史或自然资料时，记录来源条目和使用条件。'],
    table: {
      caption: '四个公开平台的用途与入口',
      headers: ['任务', '平台', '常用输入'],
      rows: [
        ['查邮编核对地址', 'Australia Post Postcode Finder', '街区、城镇或邮编'],
        ['安排实际公共交通行程', 'Transport for NSW Trip Planner', '出发点、目的地、日期和时间'],
        ['查历史报纸或照片', 'Trove', '地名、人物、年份、资源类型'],
        ['看物种记录及分布', 'Atlas of Living Australia', '物种名、地名或研究数据集'],
      ],
    },
    sections: [
      ['寄送与出行', [
        'Australia Post 可以用地名找邮编，也可以反查一个邮编覆盖哪些地方。选中结果后对照州名和 suburb 拼法，再填写寄件地址。实际寄送时间和价格需要单独查看。',
        'Transport for NSW 的路线规划可以选指定日期与时段。第一次去校园、展馆或考场时，终点用实际入口或最近站点，比只查一个大范围地名更能反映最后步行路程。',
      ]],
      ['学习和公共资料', [
        '在 Trove 查澳洲的一次地方活动，先用地名和关键词查找，结果过多再按年份和馆藏类型缩小。准备引用时打开原始条目，记录日期、馆藏或机构；能否转载图像要看条目里的权利信息。',
        'Atlas of Living Australia 可从物种、数据集或地点切入。用它做学习项目时，可以把观察记录的具体时间和地点一并记下，避免把地图上一条历史观察误读为当前在场。',
      ]],
    ],
    sources: [
      ['Australia Post · 官方邮编查询', 'https://auspost.com.au/postcode/postcode-finder'],
      ['Transport for NSW · 行程规划', 'https://transportnsw.info/trip'],
      ['Trove · 国家图书馆数字资源', 'https://trove.nla.gov.au/'],
      ['Atlas of Living Australia · 生物多样性开放数据', 'https://www.ala.org.au/'],
    ],
    related: ['sydney-3d-printing-guide', 'sydney-network-services', 'kcraft'],
  },
];
