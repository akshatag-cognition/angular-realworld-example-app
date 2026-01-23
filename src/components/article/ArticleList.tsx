import { useState, useEffect } from 'react';
import { articlesApi } from '../../api';
import { Article, ArticleListConfig } from '../../types';
import { ArticlePreview } from './ArticlePreview';

interface ArticleListProps {
  config: ArticleListConfig;
  limit?: number;
}

type LoadingState = 'not_loaded' | 'loading' | 'loaded';

export function ArticleList({ config, limit = 10 }: ArticleListProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [articlesCount, setArticlesCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState<LoadingState>('not_loaded');

  useEffect(() => {
    setCurrentPage(1);
  }, [config.type, config.filters.tag, config.filters.author, config.filters.favorited]);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading('loading');
      try {
        const queryConfig: ArticleListConfig = {
          ...config,
          filters: {
            ...config.filters,
            limit,
            offset: limit * (currentPage - 1),
          },
        };
        const data = await articlesApi.query(queryConfig);
        setArticles(data.articles);
        setArticlesCount(data.articlesCount);
      } catch (error) {
        console.error('Failed to fetch articles:', error);
      } finally {
        setLoading('loaded');
      }
    };

    fetchArticles();
  }, [config, currentPage, limit]);

  const totalPages = Math.ceil(articlesCount / limit);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (loading === 'loading') {
    return <div className="article-preview">Loading articles...</div>;
  }

  if (loading === 'loaded' && articles.length === 0) {
    return <div className="article-preview">No articles are here... yet.</div>;
  }

  return (
    <>
      {articles.map(article => (
        <ArticlePreview key={article.slug} article={article} />
      ))}

      {totalPages > 1 && (
        <nav>
          <ul className="pagination">
            {pageNumbers.map(pageNumber => (
              <li key={pageNumber} className={`page-item ${pageNumber === currentPage ? 'active' : ''}`}>
                <button className="page-link" onClick={() => setCurrentPage(pageNumber)} style={{ cursor: 'pointer' }}>
                  {pageNumber}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
