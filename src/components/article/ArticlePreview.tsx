import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../../types';
import { ArticleMeta } from './ArticleMeta';
import { FavoriteButton } from './FavoriteButton';

interface ArticlePreviewProps {
  article: Article;
}

export function ArticlePreview({ article: initialArticle }: ArticlePreviewProps) {
  const [article, setArticle] = useState(initialArticle);

  const handleToggleFavorite = (favorited: boolean) => {
    setArticle(prev => ({
      ...prev,
      favorited,
      favoritesCount: favorited ? prev.favoritesCount + 1 : prev.favoritesCount - 1,
    }));
  };

  return (
    <div className="article-preview">
      <ArticleMeta article={article} />
      <div className="pull-xs-right">
        <FavoriteButton article={article} onToggle={handleToggleFavorite}>
          {article.favoritesCount}
        </FavoriteButton>
      </div>
      <Link to={`/article/${article.slug}`} className="preview-link">
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <span>Read more...</span>
        {article.tagList.length > 0 && (
          <ul className="tag-list">
            {article.tagList.map(tag => (
              <li key={tag} className="tag-default tag-pill tag-outline">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </Link>
    </div>
  );
}
