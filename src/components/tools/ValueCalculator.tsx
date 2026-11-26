import { useMemo, useState } from 'preact/hooks';
import { AIRPORTS } from '../../data/airports';

type PlanMode = 'recurring' | 'onetime';
type CycleMonths = 1 | 3 | 6 | 12;

export default function ValueCalculator() {
  const [selectedBrandSlug, setSelectedBrandSlug] = useState<string>('custom');
  const [planMode, setPlanMode] = useState<PlanMode>('recurring');
  const [cycleMonths, setCycleMonths] = useState<CycleMonths>(1);
  const [rawPrice, setRawPrice] = useState<number>(30);
  const [monthlyTrafficGb, setMonthlyTrafficGb] = useState<number>(150);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [multiplier, setMultiplier] = useState<number>(1);

  const selectedBrand = useMemo(
    () => AIRPORTS.find((b) => b.slug === selectedBrandSlug),
    [selectedBrandSlug]
  );

  const results = useMemo(() => {
    const safePrice = Math.max(0, Number(rawPrice) || 0);
    const safeTraffic = Math.max(1, Number(monthlyTrafficGb) || 1);
    const safeDiscount = Math.min(95, Math.max(0, Number(discountPercent) || 0));
    const safeMultiplier = Math.max(0.1, Number(multiplier) || 1);

    const effectivePay = safePrice * (1 - safeDiscount / 100);
    const effectiveTrafficGb = safeTraffic / safeMultiplier;

    if (planMode === 'recurring') {
      const monthlyEquivalent = effectivePay / cycleMonths;
      const annualEquivalent = monthlyEquivalent * 12;
      const costPerGb = monthlyEquivalent / safeTraffic;
      const effectiveCostPerGb = monthlyEquivalent / effectiveTrafficGb;

      return {
        mode: 'recurring' as const,
        effectivePay,
        monthlyEquivalent,
        annualEquivalent,
        costPerGb,
        effectiveCostPerGb,
        effectiveTrafficGb,
        cycleComparison: ([1, 3, 6, 12] as CycleMonths[]).map((m) => ({
          months: m,
          label: m === 1 ? '按月付折算' : m === 3 ? '按季付(3月)推算' : m === 6 ? '按半年付(6月)推算' : '按年付(12月)推算',
          total: monthlyEquivalent * m,
        })),
      };
    }

    // One-time traffic package formula (strictly separated from recurring monthly reset)
    const costPerGb = effectivePay / safeTraffic;
    const effectiveCostPerGb = effectivePay / effectiveTrafficGb;

    return {
      mode: 'onetime' as const,
      effectivePay,
      costPerGb,
      effectiveCostPerGb,
      effectiveTrafficGb,
    };
  }, [planMode, cycleMonths, rawPrice, monthlyTrafficGb, discountPercent, multiplier]);

  return (
    <div class="astral-panel" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginBottom: '20px' }}>
        <div>
          <span class="badge badge-astral">StarMoon Value Calculator</span>
          <h3 style={{ marginTop: '8px', marginBottom: '4px' }}>星月套餐性价比计算器</h3>
          <p style={{ fontSize: '0.88rem', margin: 0 }}>
            严格区分“每月重置周期套餐”与“一次性流量包”计算公式，支持优惠码折扣与节点倍率换算。
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <label style={labelStyle}>
          <span>数据来源 / 品牌预选</span>
          <select
            value={selectedBrandSlug}
            onChange={(e) => setSelectedBrandSlug((e.target as HTMLSelectElement).value)}
            style={inputStyle}
          >
            <option value="custom">自定义参数计算（手动输入）</option>
            {AIRPORTS.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.nameZh}（{b.nameEn}）{b.plans.length === 0 ? ' - 待导入套餐' : ''}
              </option>
            ))}
          </select>
        </label>

        <label style={labelStyle}>
          <span>套餐计费模式（独立公式）</span>
          <select
            value={planMode}
            onChange={(e) => setPlanMode((e.target as HTMLSelectElement).value as PlanMode)}
            style={inputStyle}
          >
            <option value="recurring">每月重置周期套餐（月/季/半年/年）</option>
            <option value="onetime">一次性流量包（用完为止，不按月重置）</option>
          </select>
        </label>

        {planMode === 'recurring' && (
          <label style={labelStyle}>
            <span>当前输入价格对应的付款周期</span>
            <select
              value={cycleMonths}
              onChange={(e) => setCycleMonths(Number((e.target as HTMLSelectElement).value) as CycleMonths)}
              style={inputStyle}
            >
              <option value={1}>月付（1 个月）</option>
              <option value={3}>季付（3 个月）</option>
              <option value={6}>半年付（6 个月）</option>
              <option value={12}>年付（12 个月）</option>
            </select>
          </label>
        )}

        <label style={labelStyle}>
          <span>套餐标价（人民币 ¥）</span>
          <input
            type="number"
            min="0"
            step="0.1"
            value={rawPrice}
            onInput={(e) => setRawPrice(Number((e.target as HTMLInputElement).value))}
            style={inputStyle}
          />
        </label>

        <label style={labelStyle}>
          <span>{planMode === 'recurring' ? '每月重置流量（GB）' : '一次性总流量（GB）'}</span>
          <input
            type="number"
            min="1"
            step="10"
            value={monthlyTrafficGb}
            onInput={(e) => setMonthlyTrafficGb(Number((e.target as HTMLInputElement).value))}
            style={inputStyle}
          />
        </label>

        <label style={labelStyle}>
          <span>优惠码折扣（%，如九折填 10）</span>
          <input
            type="number"
            min="0"
            max="95"
            step="1"
            value={discountPercent}
            onInput={(e) => setDiscountPercent(Number((e.target as HTMLInputElement).value))}
            style={inputStyle}
          />
        </label>

        <label style={labelStyle}>
          <span>常用节点平均倍率（如 1x / 1.5x / 2x）</span>
          <input
            type="number"
            min="0.1"
            max="10"
            step="0.1"
            value={multiplier}
            onInput={(e) => setMultiplier(Number((e.target as HTMLInputElement).value))}
            style={inputStyle}
          />
        </label>
      </div>

      {selectedBrand && selectedBrand.plans.length === 0 && (
        <div class="badge badge-warning" style={{ display: 'flex', borderRadius: '8px', padding: '10px 14px', marginBottom: '18px', whiteSpace: 'normal' }}>
          提示：{selectedBrand.nameZh} 当前尚未导入官方套餐 MD 资料（核验日期 {selectedBrand.verifiedDate}），下方计算结果基于您上方手动输入的试算参数。
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
        <div style={metricBoxStyle}>
          <span style={metricLabelStyle}>折后实际支付</span>
          <strong style={metricValStyle}>¥{results.effectivePay.toFixed(2)}</strong>
        </div>

        {results.mode === 'recurring' ? (
          <>
            <div style={metricBoxStyle}>
              <span style={metricLabelStyle}>折合每月价格</span>
              <strong style={metricValStyle}>¥{results.monthlyEquivalent.toFixed(2)} / 月</strong>
            </div>
            <div style={metricBoxStyle}>
              <span style={metricLabelStyle}>按当前单价年付推算</span>
              <strong style={metricValStyle}>¥{results.annualEquivalent.toFixed(2)} / 年</strong>
            </div>
          </>
        ) : (
          <div style={metricBoxStyle}>
            <span style={metricLabelStyle}>计费类型</span>
            <strong style={{ ...metricValStyle, fontSize: '1.05rem' }}>一次性流量包（无月费折算）</strong>
          </div>
        )}

        <div style={metricBoxStyle}>
          <span style={metricLabelStyle}>名义每 GB 成本（1x）</span>
          <strong style={metricValStyle}>¥{results.costPerGb.toFixed(3)} / GB</strong>
        </div>

        <div style={metricBoxStyle}>
          <span style={metricLabelStyle}>按 {multiplier}x 倍率折算实际每 GB</span>
          <strong style={{ ...metricValStyle, color: '#8FD6FF' }}>¥{results.effectiveCostPerGb.toFixed(3)} / GB</strong>
        </div>

        <div style={metricBoxStyle}>
          <span style={metricLabelStyle}>倍率后实际可用流量</span>
          <strong style={metricValStyle}>{results.effectiveTrafficGb.toFixed(1)} GB</strong>
        </div>
      </div>

      {results.mode === 'recurring' && (
        <div style={{ marginTop: '18px', paddingTop: '16px', borderTop: '1px solid rgba(198,205,216,0.14)' }}>
          <div style={{ fontSize: '0.86rem', color: 'var(--silver-moon)', marginBottom: '10px' }}>
            不同付款周期等价费用参考（按当前折后月均 ¥{results.monthlyEquivalent.toFixed(2)} 估算，未含额外周期赠礼）：
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
            {results.cycleComparison.map((c) => (
              <div key={c.months} style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(5,7,13,0.55)', border: '1px solid rgba(198,205,216,0.12)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.label}</div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-starlight)' }}>¥{c.total.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const labelStyle = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '6px',
  fontSize: '0.84rem',
  color: 'var(--silver-moon)',
};

const inputStyle = {
  minHeight: '42px',
  padding: '8px 12px',
  borderRadius: '6px',
  border: '1px solid rgba(198, 205, 216, 0.24)',
  background: 'rgba(5, 7, 13, 0.78)',
  color: '#F1F4F9',
  fontSize: '0.92rem',
};

const metricBoxStyle = {
  padding: '14px',
  borderRadius: '10px',
  background: 'rgba(5, 7, 13, 0.65)',
  border: '1px solid rgba(198, 205, 216, 0.16)',
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '4px',
};

const metricLabelStyle = {
  fontSize: '0.78rem',
  color: 'var(--text-muted)',
};

const metricValStyle = {
  fontSize: '1.22rem',
  color: '#F1F4F9',
};
