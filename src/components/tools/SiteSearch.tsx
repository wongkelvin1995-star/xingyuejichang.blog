import { useEffect, useMemo, useState } from 'preact/hooks';
import { addSearchHistory, clearSearchHistory, getSearchHistory } from '../../utils/storage';

export interface SearchDoc {
  id: string;
  category: '品牌档案' | '专题文章' | '选购指南与工具';
  title: string;
  subtitle: string;
  url: string;
  keywords: string;
}

function getBigrams(str: string): string[] {
  const s = str.toLowerCase().replace(/\s+/g, '');
  const out: string[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    out.push(s.slice(i, i + 2));
  }
  return out;
}

function scoreDoc(doc: SearchDoc, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  const title = doc.title.toLowerCase();
  const hay = `${doc.title} ${doc.subtitle} ${doc.keywords}`.toLowerCase();

  if (title === q) return 100;
  if (title.includes(q)) return 80;
  if (hay.includes(q)) return 60;

  const tokens = q.split(/\s+/).filter(Boolean);
  let tokenHits = 0;
  for (const t of tokens) {
    if (hay.includes(t)) tokenHits += 1;
  }
  if (tokens.length > 1 && tokenHits === tokens.length) return 50;

  const qBigrams = getBigrams(q);
  if (qBigrams.length === 0) return tokenHits * 20;
  let bigramHits = 0;
  for (const bg of qBigrams) {
    if (hay.includes(bg)) bigramHits += 1;
  }
  const ratio = bigramHits / qBigrams.length;
  return ratio >= 0.4 ? Math.round(ratio * 45) : 0;
}

export default function SiteSearch({ docs }: { docs: SearchDoc[] }) {
  const [query, setQuery] = useState<string>('');
  const [history, setHistory] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [focused, setFocused] = useState<boolean>(false);

  useEffect(() => {
    setHistory(getSearchHistory());
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      if (q) setQuery(q);
    } catch {}
  }, []);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return docs
      .map((doc) => ({ doc, score: scoreDoc(doc, query) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.doc);
  }, [docs, query]);

  const suggestions = useMemo(() => results.slice(0, 6), [results]);

  const grouped = useMemo(() => {
    const groups: Record<SearchDoc['category'], SearchDoc[]> = {
      品牌档案: [],
      专题文章: [],
      选购指南与工具: [],
    };
    for (const r of results) {
      groups[r.category].push(r);
    }
    return groups;
  }, [results]);

  function commitSearch(q: string) {
    const clean = q.trim();
    if (!clean) return;
    setHistory(addSearchHistory(clean));
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        e.preventDefault();
        commitSearch(query);
        window.location.href = suggestions[activeIndex].url;
      } else {
        commitSearch(query);
      }
    }
  }

  const hotTags = ['灵动云', '飞V', 'U1S1', 'Clash', 'Shadowrocket', '性价比计算器', '稳定机场', '新手', '倍率'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div class="astral-panel" style={{ padding: '22px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <img src="/images/nova-sprite.webp" alt="NOVA 星核精灵" width="36" height="36" style={{ borderRadius: '50%', border: '1px solid rgba(66,185,255,0.45)' }} />
          <div>
            <span class="badge badge-astral">StarMoon Search · NOVA 辅助检索</span>
            <p style={{ margin: '4px 0 0', fontSize: '0.84rem' }}>
              支持中文品牌名、英文名、简称、设备客户端（如 Clash / Shadowrocket）、套餐关键词与专题文章检索。
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="search"
            value={query}
            placeholder="输入品牌名、客户端、关键词（如：灵动云、V2云、流量倍率、新手）..."
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            onInput={(e) => {
              setQuery((e.target as HTMLInputElement).value);
              setActiveIndex(-1);
            }}
            onKeyDown={handleKeyDown as any}
            aria-label="全站搜索输入框"
            style={{
              flex: '1 1 260px',
              minHeight: '46px',
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid rgba(66, 185, 255, 0.45)',
              background: 'rgba(5, 7, 13, 0.85)',
              color: '#F1F4F9',
              fontSize: '0.96rem',
            }}
          />
          <button
            type="button"
            class="btn-astral"
            onClick={() => commitSearch(query)}
          >
            搜索
          </button>
        </div>

        {focused && suggestions.length > 0 && (
          <div
            role="listbox"
            aria-label="实时搜索联想"
            style={{
              marginTop: '8px',
              borderRadius: '8px',
              border: '1px solid rgba(66,185,255,0.35)',
              background: '#0A0F1C',
              overflow: 'hidden',
            }}
          >
            {suggestions.map((s, idx) => (
              <a
                key={s.id}
                href={s.url}
                onClick={() => commitSearch(query)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  background: idx === activeIndex ? 'rgba(66,185,255,0.16)' : 'transparent',
                  borderBottom: '1px solid rgba(198,205,216,0.08)',
                  color: '#F1F4F9',
                }}
              >
                <span>{s.title}</span>
                <span class="badge">{s.category}</span>
              </a>
            ))}
          </div>
        )}

        <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>热门检索：</span>
          {hotTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setQuery(tag);
                commitSearch(tag);
              }}
              style={{
                padding: '4px 10px',
                borderRadius: '999px',
                border: '1px solid rgba(198,205,216,0.2)',
                background: 'rgba(16,23,39,0.75)',
                color: '#C6CDD8',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {history.length > 0 && (
          <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>搜索历史：</span>
            {history.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setQuery(h)}
                style={{
                  padding: '3px 10px',
                  borderRadius: '6px',
                  border: '1px solid rgba(66,185,255,0.25)',
                  background: 'rgba(5,7,13,0.6)',
                  color: '#8FD6FF',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                {h}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                clearSearchHistory();
                setHistory([]);
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                fontSize: '0.78rem',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              清除历史
            </button>
          </div>
        )}
      </div>

      {query.trim() && results.length === 0 && (
        <div class="astral-panel" style={{ padding: '22px' }}>
          <h3 style={{ marginBottom: '8px' }}>未找到与“{query}”直接匹配的内容</h3>
          <p style={{ fontSize: '0.9rem', marginBottom: '14px' }}>
            建议尝试使用品牌中文名（如“灵动云”、“暮光加速”）、英文简称或核心主题词（如“稳定”、“性价比”、“年付”、“倍率”）。您也可以直接前往以下核心入口：
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <a href="/airports/" class="btn-astral" style={{ minHeight: '38px' }}>全部 18 家机场品牌档案</a>
            <a href="/tools/calculator/" class="btn-silver" style={{ minHeight: '38px' }}>性价比计算器</a>
            <a href="/guides/buying/" class="btn-silver" style={{ minHeight: '38px' }}>机场购买指南</a>
          </div>
        </div>
      )}

      {query.trim() && results.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--silver-moon)' }}>
            共找到 <strong style={{ color: '#8FD6FF' }}>{results.length}</strong> 条相关结果：
          </div>
          {(['品牌档案', '选购指南与工具', '专题文章'] as const).map((cat) =>
            grouped[cat].length > 0 ? (
              <section key={cat} class="astral-panel" style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '12px', fontSize: '1.08rem' }}>
                  {cat}（{grouped[cat].length}）
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                  {grouped[cat].map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      onClick={() => commitSearch(query)}
                      style={{
                        display: 'block',
                        padding: '14px',
                        borderRadius: '8px',
                        border: '1px solid rgba(198,205,216,0.16)',
                        background: 'rgba(5,7,13,0.62)',
                      }}
                    >
                      <div style={{ fontWeight: 600, color: '#F1F4F9', marginBottom: '4px' }}>{item.title}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{item.subtitle}</div>
                    </a>
                  ))}
                </div>
              </section>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}
