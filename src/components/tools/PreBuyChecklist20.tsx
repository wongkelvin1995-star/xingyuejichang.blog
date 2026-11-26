import { useEffect, useState } from 'preact/hooks';
import { CHECKLIST_20_ITEMS } from '../../data/beginnerData';

const STORAGE_KEY = 'starmoon_beginner_checklist_20';

export default function PreBuyChecklist20() {
  const [checked, setChecked] = useState<number[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setChecked(parsed);
      }
    } catch {}
  }, []);

  function toggleItem(idx: number) {
    const next = checked.includes(idx) ? checked.filter((i) => i !== idx) : [...checked, idx];
    setChecked(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  function resetAll() {
    setChecked([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  const pct = Math.round((checked.length / CHECKLIST_20_ITEMS.length) * 100);

  return (
    <div class="astral-panel" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
        <div>
          <span class="badge badge-astral">购买前 20 项确认清单 · 本地自动保存</span>
          <h3 style={{ marginTop: '8px', marginBottom: '4px' }}>逐项核对，降低首购与续费风险</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <strong style={{ color: '#8FD6FF', fontSize: '0.95rem' }}>
            已完成 {checked.length} / {CHECKLIST_20_ITEMS.length} 项（{pct}%）
          </strong>
          <button type="button" class="btn-silver" onClick={resetAll} style={{ minHeight: '36px', padding: '6px 12px', fontSize: '0.82rem' }}>
            重新检查
          </button>
        </div>
      </div>

      <div style={{ width: '100%', height: '8px', borderRadius: '999px', background: 'rgba(198,205,216,0.14)', overflow: 'hidden', marginBottom: '18px' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #42B9FF, #2CE6A8)', transition: 'width 0.25s ease' }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
        {CHECKLIST_20_ITEMS.map((label, idx) => {
          const isChecked = checked.includes(idx);
          return (
            <label
              key={label}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '8px',
                border: isChecked ? '1px solid rgba(44,230,168,0.45)' : '1px solid rgba(198,205,216,0.16)',
                background: isChecked ? 'rgba(44,230,168,0.08)' : 'rgba(5,7,13,0.56)',
                cursor: 'pointer',
                fontSize: '0.88rem',
                color: isChecked ? '#F1F4F9' : 'var(--text-secondary)',
              }}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggleItem(idx)}
                style={{ marginTop: '4px', flexShrink: 0 }}
              />
              <span>{label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
