import { useEffect, useMemo, useState } from 'preact/hooks';
import { AIRPORTS } from '../../data/airports';
import { getCompareSlugs, setCompareSlugs } from '../../utils/storage';

export default function CompareEngine() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(['lingdongyun', 'muguang']);
  const [addSlug, setAddSlug] = useState<string>(AIRPORTS[2]?.slug ?? '');

  useEffect(() => {
    const saved = getCompareSlugs();
    if (saved.length >= 2) {
      setSelectedSlugs(saved);
    }
  }, []);

  const selectedBrands = useMemo(
    () => selectedSlugs.map((slug) => AIRPORTS.find((a) => a.slug === slug)).filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [selectedSlugs]
  );

  const availableToAdd = useMemo(
    () => AIRPORTS.filter((a) => !selectedSlugs.includes(a.slug)),
    [selectedSlugs]
  );

  function handleAdd() {
    if (!addSlug || selectedSlugs.length >= 4 || selectedSlugs.includes(addSlug)) return;
    const next = [...selectedSlugs, addSlug];
    setSelectedSlugs(next);
    setCompareSlugs(next);
    const remaining = AIRPORTS.find((a) => !next.includes(a.slug));
    setAddSlug(remaining?.slug ?? '');
  }

  function handleRemove(slug: string) {
    const next = selectedSlugs.filter((s) => s !== slug);
    setSelectedSlugs(next);
    setCompareSlugs(next);
  }

  function handleReplace(index: number, newSlug: string) {
    if (selectedSlugs.includes(newSlug)) return;
    const next = [...selectedSlugs];
    next[index] = newSlug;
    setSelectedSlugs(next);
    setCompareSlugs(next);
  }

  const rows: Array<{ label: string; render: (b: (typeof AIRPORTS)[number]) => string }> = [
    { label: '资料状态', render: (b) => (b.dataStatus === 'verified' ? '已核验' : '已导入总索引（待补单品牌 MD）') },
    { label: '索引核验日期', render: (b) => b.verifiedDate },
    { label: '历史价格记录', render: (b) => `${b.historicalPriceRecordCount} 条（历史日期 ${b.historicalPriceDate}）` },
    { label: '优惠证据性质', render: (b) => b.evidenceType },
    {
      label: '套餐价格与周期',
      render: (b) =>
        b.plans.length > 0
          ? b.plans.map((p) => `${p.name}: ¥${p.priceCny}`).join(' / ')
          : '待补充（未导入官方套餐资料）',
    },
    { label: '流量重置与倍率', render: (b) => b.trafficPolicy ?? '待补充' },
    { label: '节点覆盖地区', render: (b) => (b.regions.length > 0 ? b.regions.join('、') : '待补充') },
    { label: '线路与协议', render: (b) => (b.routesAndProtocols.length > 0 ? b.routesAndProtocols.join('、') : '待补充') },
    { label: '客户端支持', render: (b) => (b.clients.length > 0 ? b.clients.join('、') : '待补充') },
    { label: '同时在线设备限制', render: (b) => b.deviceLimit ?? '待补充' },
    { label: 'AI / 流媒体支持', render: (b) => (b.aiSupport || b.streamingSupport ? `${b.aiSupport ?? '-'} / ${b.streamingSupport ?? '-'}` : '待补充') },
    {
      label: '优惠码',
      render: (b) => (b.promoCodes.length > 0 ? b.promoCodes.map((c) => `${c.code} (${c.discountText})`).join('；') : '暂无已核验优惠码'),
    },
    { label: '退款与升级政策', render: (b) => b.refundAndUpgradePolicy ?? '待补充' },
    { label: '资料来源', render: (b) => b.dataSource },
  ];

  return (
    <div class="astral-panel" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
        <div>
          <span class="badge badge-astral">StarMoon Compare Engine</span>
          <h3 style={{ marginTop: '8px', marginBottom: '4px' }}>星月机场横向对比引擎（2–4 家）</h3>
          <p style={{ fontSize: '0.88rem', margin: 0 }}>
            支持自由增删与替换对比对象，移动端支持横向滑动查看完整参数表。
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <select
            value={addSlug}
            onChange={(e) => setAddSlug((e.target as HTMLSelectElement).value)}
            disabled={selectedSlugs.length >= 4 || availableToAdd.length === 0}
            style={{
              minHeight: '40px',
              padding: '6px 12px',
              borderRadius: '6px',
              border: '1px solid rgba(198,205,216,0.24)',
              background: 'rgba(5,7,13,0.8)',
              color: '#F1F4F9',
            }}
          >
            {availableToAdd.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.nameZh}（{a.nameEn}）
              </option>
            ))}
          </select>
          <button
            type="button"
            class="btn-astral"
            onClick={handleAdd}
            disabled={selectedSlugs.length >= 4 || !addSlug}
            style={{ minHeight: '40px', padding: '6px 16px' }}
          >
            + 添加对比 ({selectedSlugs.length}/4)
          </button>
        </div>
      </div>

      {selectedBrands.length < 2 && (
        <div class="badge badge-warning" style={{ marginBottom: '14px', borderRadius: '8px', padding: '8px 12px' }}>
          请至少保留 2 家机场进行横向对比。
        </div>
      )}

      <div class="table-scroll">
        <table class="astral-table">
          <thead>
            <tr>
              <th style={{ minWidth: '150px' }}>对比维度</th>
              {selectedBrands.map((brand, idx) => (
                <th key={brand.slug} style={{ minWidth: '210px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <a href={`/airports/${brand.slug}/`} style={{ color: '#F1F4F9', fontWeight: 700 }}>
                        {brand.nameZh}
                      </a>
                      {selectedBrands.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemove(brand.slug)}
                          aria-label={`移除 ${brand.nameZh}`}
                          style={{
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(198,205,216,0.2)',
                            color: '#C6CDD8',
                            borderRadius: '4px',
                            padding: '2px 8px',
                            cursor: 'pointer',
                            fontSize: '0.76rem',
                          }}
                        >
                          移除
                        </button>
                      )}
                    </div>
                    <select
                      aria-label={`更换第 ${idx + 1} 列对比品牌`}
                      value={brand.slug}
                      onChange={(e) => handleReplace(idx, (e.target as HTMLSelectElement).value)}
                      style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        border: '1px solid rgba(198,205,216,0.2)',
                        background: 'rgba(5,7,13,0.75)',
                        color: '#C6CDD8',
                        fontSize: '0.8rem',
                      }}
                    >
                      {AIRPORTS.map((opt) => (
                        <option key={opt.slug} value={opt.slug} disabled={opt.slug !== brand.slug && selectedSlugs.includes(opt.slug)}>
                          切换：{opt.nameZh}
                        </option>
                      ))}
                    </select>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <td style={{ fontWeight: 600, color: '#F1F4F9' }}>{row.label}</td>
                {selectedBrands.map((brand) => (
                  <td key={brand.slug} style={{ color: 'var(--text-secondary)' }}>
                    {row.render(brand)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
