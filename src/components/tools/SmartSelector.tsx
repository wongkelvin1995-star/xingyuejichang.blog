import { useMemo, useState } from 'preact/hooks';
import { AIRPORTS, type AirportBrand } from '../../data/airports';

export default function SmartSelector() {
  const [budget, setBudget] = useState<string>('all');
  const [device, setDevice] = useState<string>('all');
  const [traffic, setTraffic] = useState<string>('all');
  const [webNeed, setWebNeed] = useState<boolean>(true);
  const [aiNeed, setAiNeed] = useState<boolean>(false);
  const [streamingNeed, setStreamingNeed] = useState<boolean>(false);
  const [multiDeviceNeed, setMultiDeviceNeed] = useState<boolean>(false);
  const [longTermNeed, setLongTermNeed] = useState<boolean>(false);

  const hasAnyFilter =
    budget !== 'all' ||
    device !== 'all' ||
    traffic !== 'all' ||
    aiNeed ||
    streamingNeed ||
    multiDeviceNeed ||
    longTermNeed;

  const { matched, insufficient } = useMemo(() => {
    const matchedList: Array<{ brand: AirportBrand; reason: string }> = [];
    const insufficientList: AirportBrand[] = [];

    for (const brand of AIRPORTS) {
      const hasPlans = brand.plans.length > 0;
      const hasAiInfo = brand.aiSupport !== null;
      const hasStreamInfo = brand.streamingSupport !== null;
      const hasDeviceInfo = brand.clients.length > 0 || brand.deviceLimit !== null;

      if (!hasPlans || (aiNeed && !hasAiInfo) || (streamingNeed && !hasStreamInfo) || (device !== 'all' && !hasDeviceInfo)) {
        insufficientList.push(brand);
        continue;
      }

      // Real filtering when verified data is present
      let ok = true;
      if (budget !== 'all') {
        const maxBudget = Number(budget);
        ok = brand.plans.some((p) => p.priceCny <= maxBudget);
      }
      if (ok && traffic !== 'all') {
        const minTraffic = Number(traffic);
        ok = brand.plans.some((p) => p.trafficGb !== null && p.trafficGb >= minTraffic);
      }
      if (ok && device !== 'all') {
        ok = brand.clients.some((c) => c.toLowerCase().includes(device.toLowerCase()));
      }
      if (ok) {
        matchedList.push({
          brand,
          reason: `已核验套餐（${brand.plans.length} 档）符合当前筛选条件，核验日期 ${brand.verifiedDate}。`,
        });
      }
    }

    return { matched: matchedList, insufficient: insufficientList };
  }, [budget, device, traffic, aiNeed, streamingNeed, multiDeviceNeed, longTermNeed]);

  return (
    <div class="astral-panel" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '20px' }}>
        <div>
          <span class="badge badge-astral">StarMoon Smart Selector</span>
          <h3 style={{ marginTop: '8px', marginBottom: '4px' }}>星月智能机场选购助手</h3>
          <p style={{ fontSize: '0.88rem', margin: 0 }}>
            基于统一品牌数据库进行实时筛选。资料不足的品牌将明确提示“无法判断”，绝不随机输出虚构推荐。
          </p>
        </div>
        <a href="/methodology/" class="btn-silver" style={{ minHeight: '38px', fontSize: '0.84rem' }}>
          查看推荐评价标准
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '18px' }}>
        <label style={labelStyle}>
          <span>月度预算上限</span>
          <select value={budget} onChange={(e) => setBudget((e.target as HTMLSelectElement).value)} style={inputStyle}>
            <option value="all">不限预算</option>
            <option value="15">¥15 / 月以内</option>
            <option value="30">¥30 / 月以内</option>
            <option value="60">¥60 / 月以内</option>
            <option value="120">¥120 / 月以内</option>
          </select>
        </label>

        <label style={labelStyle}>
          <span>主要使用设备</span>
          <select value={device} onChange={(e) => setDevice((e.target as HTMLSelectElement).value)} style={inputStyle}>
            <option value="all">全部常见设备</option>
            <option value="Windows">Windows</option>
            <option value="macOS">macOS</option>
            <option value="iOS">iOS (Shadowrocket/Stash)</option>
            <option value="Android">Android</option>
            <option value="Router">软路由 / OpenWrt</option>
          </select>
        </label>

        <label style={labelStyle}>
          <span>每月流量需求</span>
          <select value={traffic} onChange={(e) => setTraffic((e.target as HTMLSelectElement).value)} style={inputStyle}>
            <option value="all">不限流量</option>
            <option value="50">50 GB 及以上（轻度）</option>
            <option value="150">150 GB 及以上（日常）</option>
            <option value="300">300 GB 及以上（中重度）</option>
            <option value="500">500 GB 及以上（高流量）</option>
          </select>
        </label>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '22px' }}>
        {[
          { label: '日常网页与资料检索', checked: webNeed, set: setWebNeed },
          { label: 'AI 工具访问需求', checked: aiNeed, set: setAiNeed },
          { label: '视频与流媒体需求', checked: streamingNeed, set: setStreamingNeed },
          { label: '多设备同时在线需求', checked: multiDeviceNeed, set: setMultiDeviceNeed },
          { label: '长期稳定订阅需求', checked: longTermNeed, set: setLongTermNeed },
        ].map((item) => (
          <label
            key={item.label}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 14px',
              borderRadius: '999px',
              border: item.checked ? '1px solid rgba(66,185,255,0.6)' : '1px solid rgba(198,205,216,0.2)',
              background: item.checked ? 'rgba(66,185,255,0.12)' : 'rgba(5,7,13,0.6)',
              color: '#F1F4F9',
              fontSize: '0.86rem',
              cursor: 'pointer',
              minHeight: '40px',
            }}
          >
            <input
              type="checkbox"
              checked={item.checked}
              onChange={(e) => item.set((e.target as HTMLInputElement).checked)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>

      {matched.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
          {matched.map(({ brand, reason }) => (
            <div key={brand.slug} style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <strong>{brand.nameZh}</strong>
                <span class="badge badge-astral">{brand.verifiedDate}</span>
              </div>
              <p style={{ fontSize: '0.85rem', marginBottom: '10px' }}>{reason}</p>
              <a href={`/airports/${brand.slug}/`} class="btn-silver" style={{ minHeight: '36px', fontSize: '0.82rem' }}>
                查看品牌档案
              </a>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            padding: '18px',
            borderRadius: '10px',
            border: '1px solid rgba(245, 189, 96, 0.35)',
            background: 'rgba(245, 189, 96, 0.06)',
          }}
        >
          <div style={{ fontWeight: 600, color: '#F6D58E', marginBottom: '6px' }}>
            资料不足，无法自动匹配具体套餐
          </div>
          <p style={{ fontSize: '0.88rem', marginBottom: '12px' }}>
            {hasAnyFilter
              ? `当前已收录 ${AIRPORTS.length} 家初始品牌名录，但尚未导入对应品牌的套餐价格、节点线路、设备限制与 AI/流媒体实测 MD 资料，因此系统无法依据您选择的条件输出可信推荐。`
              : `当前数据库已建档 ${AIRPORTS.length} 家初始品牌，待导入完整 MD 资料后即可启用多维智能筛选。`}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <a href="/airports/" class="btn-astral" style={{ minHeight: '38px', fontSize: '0.85rem' }}>
              浏览全部 {insufficient.length} 家品牌档案
            </a>
            <a href="/tools/calculator/" class="btn-silver" style={{ minHeight: '38px', fontSize: '0.85rem' }}>
              使用自定义性价比计算器
            </a>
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

const cardStyle = {
  padding: '16px',
  borderRadius: '10px',
  border: '1px solid rgba(198, 205, 216, 0.18)',
  background: 'rgba(5, 7, 13, 0.65)',
};
