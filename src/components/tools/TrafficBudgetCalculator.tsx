import { useMemo, useState } from 'preact/hooks';
import { AIRPORTS } from '../../data/airports';

const BITRATE_OPTIONS = [
  { label: '720P 标清学习视频 (约 0.9 GB/小时)', gbPerHour: 0.9 },
  { label: '1080P 高清视频 (约 2.0 GB/小时)', gbPerHour: 2.0 },
  { label: '2K 超清视频 (约 4.5 GB/小时)', gbPerHour: 4.5 },
  { label: '4K HDR 视频 (约 10.0 GB/小时)', gbPerHour: 10.0 },
];

export default function TrafficBudgetCalculator() {
  const [monthlyBudget, setMonthlyBudget] = useState<number>(30);
  const [dailyVideoHours, setDailyVideoHours] = useState<number>(1.5);
  const [videoGbPerHour, setVideoGbPerHour] = useState<number>(2.0);
  const [dailyWebAiGb, setDailyWebAiGb] = useState<number>(0.4);
  const [monthlyGameGb, setMonthlyGameGb] = useState<number>(15);
  const [monthlySoftwareGb, setMonthlySoftwareGb] = useState<number>(10);
  const [deviceCount, setDeviceCount] = useState<number>(2);
  const [multiplier, setMultiplier] = useState<number>(1);
  const [activeDays, setActiveDays] = useState<number>(30);

  const calc = useMemo(() => {
    const days = Math.min(31, Math.max(1, Number(activeDays) || 1));
    const devices = Math.max(1, Number(deviceCount) || 1);
    const mult = Math.max(0.1, Number(multiplier) || 1);
    const budget = Math.max(0, Number(monthlyBudget) || 0);

    const videoMonth = Math.max(0, dailyVideoHours) * Math.max(0, videoGbPerHour) * days;
    const webAiMonth = Math.max(0, dailyWebAiGb) * days * (1 + (devices - 1) * 0.25);
    const downloadsMonth = Math.max(0, monthlyGameGb) + Math.max(0, monthlySoftwareGb);

    const estimatedRawGb = videoMonth + webAiMonth + downloadsMonth;
    const recommendedBufferGb = estimatedRawGb * 1.2;
    const billedGb = recommendedBufferGb * mult;

    const matchedPlans = AIRPORTS.flatMap((brand) =>
      brand.plans
        .filter((p) => p.priceCny <= budget && (p.trafficGb === null || p.trafficGb >= billedGb))
        .map((p) => ({ brand, plan: p }))
    );

    return {
      estimatedRawGb,
      recommendedBufferGb,
      billedGb,
      budget,
      matchedPlans,
    };
  }, [
    monthlyBudget,
    dailyVideoHours,
    videoGbPerHour,
    dailyWebAiGb,
    monthlyGameGb,
    monthlySoftwareGb,
    deviceCount,
    multiplier,
    activeDays,
  ]);

  return (
    <div class="astral-panel" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
        <div>
          <span class="badge badge-astral">StarMoon Beginner Traffic &amp; Budget Estimator</span>
          <h3 style={{ marginTop: '8px', marginBottom: '4px' }}>新手智能流量预算计算器</h3>
          <p style={{ margin: 0, fontSize: '0.88rem' }}>
            依据每日视频时长、码率、下载量与节点倍率动态估算真实所需流量，明确区分理论估算与实际账单记录。
          </p>
        </div>
        <a href="/tools/calculator/" class="btn-silver" style={{ minHeight: '38px', fontSize: '0.84rem' }}>
          前往套餐性价比计算器
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '20px' }}>
        <label style={labelStyle}>
          <span>每月预算上限（人民币 ¥）</span>
          <input type="number" min="0" value={monthlyBudget} onInput={(e) => setMonthlyBudget(Number((e.target as HTMLInputElement).value))} style={inputStyle} />
        </label>
        <label style={labelStyle}>
          <span>每日视频观看时间（小时）</span>
          <input type="number" min="0" step="0.5" value={dailyVideoHours} onInput={(e) => setDailyVideoHours(Number((e.target as HTMLInputElement).value))} style={inputStyle} />
        </label>
        <label style={labelStyle}>
          <span>视频清晰度 / 平均码率</span>
          <select value={videoGbPerHour} onChange={(e) => setVideoGbPerHour(Number((e.target as HTMLSelectElement).value))} style={inputStyle}>
            {BITRATE_OPTIONS.map((opt) => (
              <option key={opt.label} value={opt.gbPerHour}>{opt.label}</option>
            ))}
          </select>
        </label>
        <label style={labelStyle}>
          <span>每日 AI 及网页流量（GB/天）</span>
          <input type="number" min="0" step="0.1" value={dailyWebAiGb} onInput={(e) => setDailyWebAiGb(Number((e.target as HTMLInputElement).value))} style={inputStyle} />
        </label>
        <label style={labelStyle}>
          <span>每月游戏更新下载量（GB）</span>
          <input type="number" min="0" step="5" value={monthlyGameGb} onInput={(e) => setMonthlyGameGb(Number((e.target as HTMLInputElement).value))} style={inputStyle} />
        </label>
        <label style={labelStyle}>
          <span>每月软件及文件下载量（GB）</span>
          <input type="number" min="0" step="5" value={monthlySoftwareGb} onInput={(e) => setMonthlySoftwareGb(Number((e.target as HTMLInputElement).value))} style={inputStyle} />
        </label>
        <label style={labelStyle}>
          <span>使用设备数量（台）</span>
          <input type="number" min="1" max="15" value={deviceCount} onInput={(e) => setDeviceCount(Number((e.target as HTMLInputElement).value))} style={inputStyle} />
        </label>
        <label style={labelStyle}>
          <span>常用节点平均倍率（x）</span>
          <input type="number" min="0.1" max="10" step="0.1" value={multiplier} onInput={(e) => setMultiplier(Number((e.target as HTMLInputElement).value))} style={inputStyle} />
        </label>
        <label style={labelStyle}>
          <span>每月实际使用天数</span>
          <input type="number" min="1" max="31" value={activeDays} onInput={(e) => setActiveDays(Number((e.target as HTMLInputElement).value))} style={inputStyle} />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '18px' }}>
        <div style={metricBox}>
          <span style={metricLabel}>每月预计原始流量</span>
          <strong style={metricVal}>{calc.estimatedRawGb.toFixed(1)} GB</strong>
        </div>
        <div style={metricBox}>
          <span style={metricLabel}>建议预留流量（含 20% 冗余）</span>
          <strong style={metricVal}>{calc.recommendedBufferGb.toFixed(1)} GB</strong>
        </div>
        <div style={metricBox}>
          <span style={metricLabel}>按 {multiplier}x 倍率实际计费流量</span>
          <strong style={{ ...metricVal, color: '#8FD6FF' }}>{calc.billedGb.toFixed(1)} GB</strong>
        </div>
        <div style={metricBox}>
          <span style={metricLabel}>目标每月平均消费上限</span>
          <strong style={metricVal}>¥{calc.budget.toFixed(2)} / 月</strong>
        </div>
      </div>

      {calc.matchedPlans.length > 0 ? (
        <div style={{ padding: '14px', borderRadius: '8px', background: 'rgba(66,185,255,0.08)', border: '1px solid rgba(66,185,255,0.3)' }}>
          <strong style={{ color: '#8FD6FF' }}>预算与流量匹配的已核验套餐（{calc.matchedPlans.length} 档）：</strong>
          <ul style={{ margin: '8px 0 0', paddingLeft: '18px' }}>
            {calc.matchedPlans.map(({ brand, plan }) => (
              <li key={plan.id}>
                <a href={`/airports/${brand.slug}/`}>{brand.nameZh}</a> — {plan.name}（¥{plan.priceCny} / {plan.trafficGb ?? '不限'} GB）
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div style={{ padding: '14px', borderRadius: '8px', background: 'rgba(245,189,96,0.06)', border: '1px solid rgba(245,189,96,0.32)', fontSize: '0.88rem' }}>
          <strong style={{ color: '#F6D58E' }}>估算说明与套餐关联提示：</strong>
          以上流量与预算结果为基于您输入参数的理论估算值。当前站点已收录 {AIRPORTS.length} 家品牌总索引（含优惠码、注册链接与历史记录数），但单档套餐具体金额与流量配额需等待各品牌独立详情 MD 文件导入后方可精准匹配。您可先前往{' '}
          <a href="/airports/">全部机场品牌档案库</a> 查看各品牌现有资料与官网入口。
        </div>
      )}
    </div>
  );
}

const labelStyle = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '6px',
  fontSize: '0.82rem',
  color: 'var(--silver-moon)',
};

const inputStyle = {
  minHeight: '40px',
  padding: '8px 10px',
  borderRadius: '6px',
  border: '1px solid rgba(198, 205, 216, 0.24)',
  background: 'rgba(5, 7, 13, 0.78)',
  color: '#F1F4F9',
  fontSize: '0.9rem',
};

const metricBox = {
  padding: '12px 14px',
  borderRadius: '8px',
  background: 'rgba(5, 7, 13, 0.62)',
  border: '1px solid rgba(198, 205, 216, 0.16)',
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '4px',
};

const metricLabel = { fontSize: '0.76rem', color: 'var(--text-muted)' };
const metricVal = { fontSize: '1.15rem', color: '#F1F4F9' };
