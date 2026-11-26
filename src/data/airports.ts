export type BillingCycle = 'monthly' | 'quarterly' | 'semiannual' | 'annual' | 'one-time' | 'other';

export interface AirportPlan {
  id: string;
  name: string;
  cycle: BillingCycle;
  priceCny: number;
  trafficGb: number | null; // null if unlimited or unverified
  isOneTime: boolean;
  multiplierNote: string | null;
  deviceLimit: number | null;
  verifiedDate: string;
  sourceNote: string;
}

export interface PromoCode {
  code: string;
  discountText: string;
  conditions: string;
  verifiedDate: string;
}

export interface HistoryEntry {
  date: string;
  summary: string;
  source: string;
}

export interface AirportBrand {
  order: number;
  rankLabel: string;
  slug: string;
  nameZh: string;
  nameEn: string;
  shortAliases: string[];
  dataStatus: 'verified' | 'partial' | 'pending-md';
  intro: string;
  affUrl: string | null;
  isSponsored: boolean;
  plans: AirportPlan[];
  trafficPolicy: string | null;
  regions: string[];
  routesAndProtocols: string[];
  clients: string[];
  thirdPartySubSupport: boolean | null;
  aiSupport: string | null;
  streamingSupport: string | null;
  deviceLimit: string | null;
  promoCodes: PromoCode[];
  refundAndUpgradePolicy: string | null;
  pros: string[];
  cons: string[];
  suitableFor: string[];
  notSuitableFor: string[];
  dataSource: string;
  verifiedDate: string;
  historicalPriceRecordCount: number;
  historicalPriceDate: string;
  evidenceType: string;
  expectedArchiveFile: string;
  history: HistoryEntry[];
  /** Used only when real evaluation data is available; null means insufficient data */
  evaluationScore: number | null;
}

interface IndexBrandSeed {
  order: number;
  rankLabel: string;
  slug: string;
  nameZh: string;
  nameEn: string;
  shortAliases: string[];
  promoCode: string;
  affUrl: string;
  historicalPriceRecordCount: number;
  historicalPriceDate: string;
  priceSource: string;
  expectedArchiveFile: string;
}

const INDEX_BRAND_SEEDS: IndexBrandSeed[] = [
  {
    order: 1,
    rankLabel: '第 1 名',
    slug: 'lingdongyun',
    nameZh: '灵动云',
    nameEn: 'LingDong Cloud',
    shortAliases: ['灵动', 'LDY'],
    promoCode: 'ld888',
    affUrl: 'https://varnexa.lingdongaff.com/#/?code=HHoxxHGa',
    historicalPriceRecordCount: 29,
    historicalPriceDate: '2026-10-31',
    priceSource: 'https://jichangyouxuan.blog/airports/lingdongyun/',
    expectedArchiveFile: '灵动云_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 2,
    rankLabel: '第 2 名',
    slug: 'muguang',
    nameZh: '暮光加速',
    nameEn: 'Twilight Accelerate',
    shortAliases: ['暮光', 'MG'],
    promoCode: 'mm88',
    affUrl: 'https://varnexa.twilightaff.com/#/?code=1V9N5bZk',
    historicalPriceRecordCount: 21,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/muguang-jiasu/',
    expectedArchiveFile: '暮光加速_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 3,
    rankLabel: '第 3 名',
    slug: 'breezenet',
    nameZh: '微风网络',
    nameEn: 'Breezenet',
    shortAliases: ['微风网络 Breezenet', '微风'],
    promoCode: 'weifeng90',
    affUrl: 'https://downloadshare.breezenetttt.sbs/#/?code=GnhAtVpF',
    historicalPriceRecordCount: 15,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/breezenet/',
    expectedArchiveFile: '微风网络 Breezenet_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 4,
    rankLabel: '第 4 名',
    slug: 'feimaoyun',
    nameZh: '飞猫云',
    nameEn: 'FeiMao Cloud',
    shortAliases: ['飞猫', 'FMY'],
    promoCode: 'flycat888',
    affUrl: 'https://flycat1.flycatvipaff.cc/#/?code=Gja6RpJ8',
    historicalPriceRecordCount: 19,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/feimaoyun/',
    expectedArchiveFile: '飞猫云_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 5,
    rankLabel: '第 6 名',
    slug: 'flyv',
    nameZh: '飞V',
    nameEn: 'FlyV',
    shortAliases: ['飞V（FlyV）', '飞V机场'],
    promoCode: 'fly20',
    affUrl: 'https://varnexa.flyvaff.com/#/?code=PphqCqzD',
    historicalPriceRecordCount: 21,
    historicalPriceDate: '2026-10-31',
    priceSource: 'https://jichangyouxuan.blog/airports/flyv/',
    expectedArchiveFile: '飞V（FlyV）_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 6,
    rankLabel: '第 6 名',
    slug: 'wavenet',
    nameZh: '浪网',
    nameEn: 'WaveNet',
    shortAliases: ['浪网 WaveNet', 'WN'],
    promoCode: 'lw888',
    affUrl: 'https://varnexa.wavenetaff.com/#/?code=8lvPHncJ',
    historicalPriceRecordCount: 5,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/wavenet/',
    expectedArchiveFile: '浪网 WaveNet_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 7,
    rankLabel: '第 7 名',
    slug: 'yinxingren',
    nameZh: '隐形人',
    nameEn: 'Invisible Man',
    shortAliases: ['隐形人机场', 'YXR'],
    promoCode: 'yxr888',
    affUrl: 'https://varnexa.invisibleaff.com/#/?code=TNqBqWEw',
    historicalPriceRecordCount: 14,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/yinxingren/',
    expectedArchiveFile: '隐形人_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 8,
    rankLabel: '第 8 名',
    slug: 'laddercloud',
    nameZh: '梯子云',
    nameEn: 'LadderCloud',
    shortAliases: ['梯子云 LadderCloud', 'LC'],
    promoCode: 'tzy888',
    affUrl: 'https://varnexa.ladderaff.com/#/?code=kCHBqwtn',
    historicalPriceRecordCount: 14,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/laddercloud/',
    expectedArchiveFile: '梯子云 LadderCloud_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 9,
    rankLabel: '第 9 名',
    slug: 'wuyoulink',
    nameZh: '无忧链接',
    nameEn: 'WuYou Link',
    shortAliases: ['无忧', 'WYL'],
    promoCode: '79元mini',
    affUrl: 'https://wep01.worryfreeaff.com/#/?code=wRKHiDZB',
    historicalPriceRecordCount: 14,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/wuyou/',
    expectedArchiveFile: '无忧链接_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 10,
    rankLabel: '第 10 名',
    slug: 'firefly',
    nameZh: '飞为',
    nameEn: 'Firefly',
    shortAliases: ['飞为（Firefly）', 'Firefly'],
    promoCode: 'firefly',
    affUrl: 'https://fly.fireflyxx.cfd/#/?code=WWdYMdoa',
    historicalPriceRecordCount: 14,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/firefly/',
    expectedArchiveFile: '飞为（Firefly）_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 11,
    rankLabel: '第 11 名',
    slug: 'quanqiuyun',
    nameZh: '全球云',
    nameEn: 'Global Cloud',
    shortAliases: ['全球', 'QQY'],
    promoCode: 'qq88',
    affUrl: 'https://n3oplhjnm.quanqiugttt1.club/#/?code=RZW9Z7OZ',
    historicalPriceRecordCount: 21,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/quanqiuyun/',
    expectedArchiveFile: '全球云_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 12,
    rankLabel: '第 12 名',
    slug: 'lightspeed',
    nameZh: '光速云',
    nameEn: 'LightSpeed',
    shortAliases: ['光速云 LightSpeed', 'LS'],
    promoCode: 'AMM',
    affUrl: 'https://mdlky.gsyaff.com/#/?code=nnRRD56A',
    historicalPriceRecordCount: 14,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/lightspeed/',
    expectedArchiveFile: '光速云 LightSpeed_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 13,
    rankLabel: '第 13 名',
    slug: 'v2yun',
    nameZh: '唯兔云',
    nameEn: 'V2云',
    shortAliases: ['唯兔云（V2云）', 'V2云'],
    promoCode: 'rabbit',
    affUrl: 'https://fast.v2yunvipaff.com/#/?code=Q03xl6H9',
    historicalPriceRecordCount: 25,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/v2yun/',
    expectedArchiveFile: '唯兔云（V2云）_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 14,
    rankLabel: '第 14 名',
    slug: 'u1s1',
    nameZh: 'U1S1',
    nameEn: '有一说一',
    shortAliases: ['U1S1（有一说一）', '有一说一'],
    promoCode: 'U1S1',
    affUrl: 'https://pkdj7.vipaff.cc/#/?code=Dw6wziZa',
    historicalPriceRecordCount: 17,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/u1s1/',
    expectedArchiveFile: 'U1S1（有一说一）_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 15,
    rankLabel: '第 15 名',
    slug: 'sogoyun',
    nameZh: 'Sogo云',
    nameEn: 'Sogo Cloud',
    shortAliases: ['Sogo', 'Sogo云'],
    promoCode: 'SOGO10000',
    affUrl: 'https://jbvfh.sogotztz2.sbs/#/?code=RMM9ZL0E',
    historicalPriceRecordCount: 17,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/sogoyun/',
    expectedArchiveFile: 'Sogo云_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 16,
    rankLabel: '第 16 名',
    slug: 'lingmao',
    nameZh: '灵猫',
    nameEn: 'LingMao',
    shortAliases: ['灵猫机场', 'LM'],
    promoCode: 'lingmao',
    affUrl: 'https://vip02.civetaff.com/#/?code=DpcJTfcr',
    historicalPriceRecordCount: 7,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/lingmao/',
    expectedArchiveFile: '灵猫_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 17,
    rankLabel: '第 17 名',
    slug: 'flashleap',
    nameZh: '闪跃',
    nameEn: 'FlashLeap',
    shortAliases: ['闪跃 FlashLeap', 'FL'],
    promoCode: 'shanyue',
    affUrl: 'https://vip02.flashleapaff.com/#/?code=Mn2H0udG',
    historicalPriceRecordCount: 13,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/flashleap/',
    expectedArchiveFile: '闪跃 FlashLeap_机场优惠_资料档案_2026-11-25.md',
  },
  {
    order: 18,
    rankLabel: '第 18 名',
    slug: 'kuajie',
    nameZh: '跨界',
    nameEn: 'KuaJie',
    shortAliases: ['跨界机场', 'KJ'],
    promoCode: 'kuajie',
    affUrl: 'https://vip02.kuajieaff.com/#/?code=cyls6TVF',
    historicalPriceRecordCount: 8,
    historicalPriceDate: '2026-10-20',
    priceSource: 'https://jichangyouxuan.blog/airports/kuajie/',
    expectedArchiveFile: '跨界_机场优惠_资料档案_2026-11-25.md',
  },
];

export const AIRPORTS: AirportBrand[] = INDEX_BRAND_SEEDS.map((seed) => ({
  order: seed.order,
  rankLabel: seed.rankLabel,
  slug: seed.slug,
  nameZh: seed.nameZh,
  nameEn: seed.nameEn,
  shortAliases: seed.shortAliases,
  dataStatus: 'partial',
  intro: `${seed.nameZh}（${seed.nameEn}）已从《18家品牌资料总索引》（整理日期 2026-11-25）导入官方推广注册链接、优惠码（${seed.promoCode}）、历史价格记录数（${seed.historicalPriceRecordCount} 项，历史资料日期 ${seed.historicalPriceDate}）与来源索引。由于独立品牌详情档案（${seed.expectedArchiveFile}）暂未提供，具体各档套餐金额、节点地区与设备限制字段暂保持空缺，绝不虚构。`,
  affUrl: seed.affUrl,
  isSponsored: true,
  plans: [],
  trafficPolicy: null,
  regions: [],
  routesAndProtocols: [],
  clients: [],
  thirdPartySubSupport: null,
  aiSupport: null,
  streamingSupport: null,
  deviceLimit: null,
  promoCodes: [
    {
      code: seed.promoCode,
      discountText: '已核实',
      conditions: '来自《18家品牌资料总索引》原文记录，具体折扣幅度与适用周期需结合独立品牌档案或官网结算页核实。',
      verifiedDate: '2026-11-25',
    },
  ],
  refundAndUpgradePolicy: null,
  pros: [],
  cons: [],
  suitableFor: [],
  notSuitableFor: [],
  dataSource: `18家品牌资料总索引（2026-11-25）· 历史价格来源：${seed.priceSource}`,
  verifiedDate: '2026-11-25',
  historicalPriceRecordCount: seed.historicalPriceRecordCount,
  historicalPriceDate: seed.historicalPriceDate,
  evidenceType: '已核实',
  expectedArchiveFile: seed.expectedArchiveFile,
  history: [
    {
      date: '2026-11-25',
      summary: `已导入《18家品牌资料总索引》核心字段：优惠码 ${seed.promoCode}、注册链接、历史价格记录数 ${seed.historicalPriceRecordCount} 条（历史日期 ${seed.historicalPriceDate}，优惠证据性质：已核实）。`,
      source: '00_18家品牌资料总索引.md',
    },
  ],
  evaluationScore: null,
}));

export function getAirportBySlug(slug: string): AirportBrand | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}

export function getDatabaseStats() {
  const totalBrands = AIRPORTS.length;
  const totalPlans = AIRPORTS.reduce((sum, brand) => sum + brand.plans.length, 0);
  const totalHistoricalRecords = AIRPORTS.reduce((sum, brand) => sum + brand.historicalPriceRecordCount, 0);
  const verifiedBrands = AIRPORTS.filter((b) => b.dataStatus === 'verified').length;
  const dates = AIRPORTS.map((b) => b.verifiedDate).sort();
  const latestVerifiedDate = dates[dates.length - 1] ?? '2026-11-25';

  return {
    totalBrands,
    totalPlans,
    totalHistoricalRecords,
    verifiedBrands,
    latestVerifiedDate,
    exclusiveToolsCount: 6,
  };
}
