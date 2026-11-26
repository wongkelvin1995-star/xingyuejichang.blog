import { useEffect, useState } from 'preact/hooks';
import { AIRPORTS } from '../../data/airports';
import {
  clearAllLocalData,
  getCompareSlugs,
  getFavArticles,
  getFavBrands,
  getVisitHistory,
  type HistoryItem,
} from '../../utils/storage';

interface ArticleMeta {
  slug: string;
  title: string;
}

export default function ProfileCenter({ articles }: { articles: ArticleMeta[] }) {
  const [favBrands, setFavBrands] = useState<string[]>([]);
  const [favArticles, setFavArticles] = useState<string[]>([]);
  const [compareSlugs, setCompareSlugsState] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [readingMode, setReadingMode] = useState<boolean>(false);
  const [clearedMsg, setClearedMsg] = useState<string>('');

  function refresh() {
    setFavBrands(getFavBrands());
    setFavArticles(getFavArticles());
    setCompareSlugsState(getCompareSlugs());
    setHistory(getVisitHistory());
    setReadingMode(document.documentElement.getAttribute('data-reading-mode') === 'true');
  }

  useEffect(() => {
    refresh();
  }, []);

  function toggleReading() {
    const next = !readingMode;
    document.documentElement.setAttribute('data-reading-mode', String(next));
    try {
      localStorage.setItem('starmoon_reading_mode', String(next));
    } catch {}
    setReadingMode(next);
  }

  function handleClear() {
    clearAllLocalData();
    refresh();
    setClearedMsg('已清除本浏览器内保存的所有收藏、浏览历史、对比清单与阅读偏好。');
  }

  const favBrandObjs = AIRPORTS.filter((a) => favBrands.includes(a.slug));
  const compareBrandObjs = AIRPORTS.filter((a) => compareSlugs.includes(a.slug));
  const favArticleObjs = articles.filter((art) => favArticles.includes(art.slug));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div class="astral-panel" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div>
            <span class="badge badge-astral">本地数据模式 · 无需登录</span>
            <h1 style={{ marginTop: '8px', marginBottom: '4px', fontSize: '1.5rem' }}>星月个人中心</h1>
            <p style={{ margin: 0, fontSize: '0.88rem' }}>
              所有收藏、对比清单、浏览记录与阅读偏好均仅保存在您当前设备的浏览器本地存储（localStorage）中，不上传至任何服务器。
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" class="btn-silver" onClick={toggleReading}>
              阅读模式：{readingMode ? '已开启' : '未开启'}
            </button>
            <button type="button" class="btn-silver" onClick={handleClear} style={{ borderColor: 'rgba(245, 189, 96, 0.45)', color: '#F6D58E' }}>
              清除本地数据
            </button>
          </div>
        </div>
        {clearedMsg && (
          <div style={{ marginTop: '12px', fontSize: '0.86rem', color: '#8FD6FF' }}>{clearedMsg}</div>
        )}
      </div>

      <section id="favorites" class="astral-panel" style={{ padding: '22px' }}>
        <h3 style={{ marginBottom: '12px' }}>我的收藏品牌（{favBrandObjs.length}）</h3>
        {favBrandObjs.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {favBrandObjs.map((b) => (
              <a key={b.slug} href={`/airports/${b.slug}/`} class="btn-silver" style={{ minHeight: '38px' }}>
                {b.nameZh}（{b.nameEn}）
              </a>
            ))}
          </div>
        ) : (
          <p style={{ fontSize: '0.88rem', margin: 0 }}>
            暂无收藏品牌。可在 <a href="/airports/">全部机场品牌档案</a> 中点击“收藏品牌”添加。
          </p>
        )}

        <h3 style={{ marginTop: '22px', marginBottom: '12px' }}>收藏文章（{favArticleObjs.length}）</h3>
        {favArticleObjs.length > 0 ? (
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {favArticleObjs.map((art) => (
              <li key={art.slug}>
                <a href={`/articles/${art.slug}/`}>{art.title}</a>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ fontSize: '0.88rem', margin: 0 }}>
            暂无收藏文章。阅读专题文章时可点击“收藏文章”保存至此。
          </p>
        )}
      </section>

      <section class="astral-panel" style={{ padding: '22px' }}>
        <h3 style={{ marginBottom: '12px' }}>当前套餐对比清单（{compareBrandObjs.length}）</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
          {compareBrandObjs.map((b) => (
            <span key={b.slug} class="badge badge-astral">
              {b.nameZh}（{b.nameEn}）
            </span>
          ))}
        </div>
        <a href="/compare/" class="btn-astral" style={{ minHeight: '38px', fontSize: '0.86rem' }}>
          前往套餐横向对比引擎
        </a>
      </section>

      <section class="astral-panel" style={{ padding: '22px' }}>
        <h3 style={{ marginBottom: '12px' }}>最近浏览历史（{history.length}）</h3>
        {history.length > 0 ? (
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {history.map((item) => (
              <li key={`${item.type}-${item.slug}`}>
                <a href={item.url}>{item.title}</a>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                  ({item.visitedAt})
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ fontSize: '0.88rem', margin: 0 }}>暂无浏览记录，访问品牌档案或专题文章后将自动记录。</p>
        )}
      </section>
    </div>
  );
}
