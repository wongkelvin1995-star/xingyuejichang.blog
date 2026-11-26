export type UpdateCategory =
  | '价格调整'
  | '优惠活动'
  | '客户端更新'
  | '服务公告'
  | '订阅政策'
  | '服务异常'
  | '品牌资料更新';

export interface UpdateRecord {
  id: string;
  date: string;
  category: UpdateCategory;
  brandSlug?: string;
  brandName?: string;
  title: string;
  summary: string;
  source: string;
}

export const UPDATE_RECORDS: UpdateRecord[] = [
  {
    id: 'upd-2026-11-26-index-import',
    date: '2026-11-26',
    category: '品牌资料更新',
    title: '已导入《18家品牌资料总索引》（2026-11-25）全部推广链接、优惠码与历史价格索引',
    summary:
      '严格保留原文导入全部 18 家品牌的注册推广链接、优惠码、历史价格记录数（共 292 条索引记录）、历史价格日期（2026-10-20 / 2026-10-31）、优惠证据性质与来源地址。因独立品牌详细 MD 文件暂缺，单档套餐具体金额暂不虚构。',
    source: '00_18家品牌资料总索引.md',
  },
  {
    id: 'upd-2026-11-26-init',
    date: '2026-11-26',
    category: '品牌资料更新',
    title: '星月机场数据库初始化：首批 18 家品牌名录建档完成',
    summary:
      '已完成灵动云、暮光加速、飞V（FlyV）、梯子云 LadderCloud、浪网 WaveNet、隐形人、飞猫云、光速云 LightSpeed、唯兔云（V2云）、U1S1（有一说一）、全球云、Sogo云、微风网络 Breezenet、无忧链接、灵猫、闪跃 FlashLeap、飞为（Firefly）、跨界共 18 个初始品牌的结构化建档，当前等待导入独立 MD 套餐与政策文件。',
    source: '星月机场编辑部初始化日志',
  },
  {
    id: 'upd-2026-11-26-methodology',
    date: '2026-11-26',
    category: '服务公告',
    title: '发布《星月机场独立推荐与评价标准 v1.0》',
    summary:
      '正式确立六大评价维度权重：稳定性证据 25%、服务可靠性 20%、套餐性价比 20%、网络性能 15%、客户端与设备支持 10%、售后及政策透明度 10%。明确规定无实测或无可靠公开资料的品牌不强行生成评分。',
    source: '星月机场编辑部',
  },
  {
    id: 'upd-2026-11-26-tools',
    date: '2026-11-26',
    category: '客户端更新',
    title: 'StarMoon 六大实用工具上线（支持本地个人中心与自定义计算）',
    summary:
      '智能选购助手（Smart Selector）、横向对比引擎（Compare Engine）、性价比计算器（Value Calculator）、星际档案库、变更记录中心及全站智能搜索均已上线。性价比计算器支持月付周期与一次性流量包的独立公式切换。',
    source: 'StarMoon REBIRTH MAX 系统公告',
  },
];
