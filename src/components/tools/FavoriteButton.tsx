import { useEffect, useState } from 'preact/hooks';
import {
  getFavArticles,
  getFavBrands,
  recordVisit,
  toggleFavArticle,
  toggleFavBrand,
} from '../../utils/storage';

interface Props {
  type: 'brand' | 'article';
  slug: string;
  title: string;
  url: string;
}

export default function FavoriteButton({ type, slug, title, url }: Props) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    recordVisit({ type, slug, title, url });
    const list = type === 'brand' ? getFavBrands() : getFavArticles();
    setSaved(list.includes(slug));
  }, [type, slug, title, url]);

  function handleClick() {
    const next = type === 'brand' ? toggleFavBrand(slug) : toggleFavArticle(slug);
    setSaved(next.includes(slug));
  }

  return (
    <button
      type="button"
      class={saved ? 'btn-astral' : 'btn-silver'}
      onClick={handleClick}
      style={{ minHeight: '40px', fontSize: '0.86rem' }}
    >
      {saved ? '★ 已收藏至个人中心' : '☆ 收藏此页面'}
    </button>
  );
}
