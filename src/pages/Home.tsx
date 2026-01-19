import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { tagsApi } from '../api';
import { ArticleList } from '../components/article/ArticleList';
import { ArticleListConfig } from '../types';

export function Home() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [tags, setTags] = useState<string[]>([]);
  const [tagsLoaded, setTagsLoaded] = useState(false);
  const [listConfig, setListConfig] = useState<ArticleListConfig>({
    type: isAuthenticated ? 'feed' : 'all',
    filters: {},
  });

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const fetchedTags = await tagsApi.getAll();
        setTags(fetchedTags);
      } catch (error) {
        console.error('Failed to fetch tags:', error);
      } finally {
        setTagsLoaded(true);
      }
    };

    fetchTags();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      setListConfig({ type: 'feed', filters: {} });
    } else {
      setListConfig({ type: 'all', filters: {} });
    }
  }, [isAuthenticated]);

  const setListTo = (type: 'all' | 'feed', filters: ArticleListConfig['filters'] = {}) => {
    if (type === 'feed' && !isAuthenticated) {
      navigate('/login');
      return;
    }
    setListConfig({ type, filters });
  };

  const selectedTag = listConfig.filters.tag;

  return (
    <div className="home-page">
      {!isAuthenticated && (
        <div className="banner">
          <div className="container">
            <h1 className="logo-font">conduit</h1>
            <p>A place to share your knowledge.</p>
          </div>
        </div>
      )}

      <div className="container page">
        <div className="row">
          <div className="col-md-9">
            <div className="feed-toggle">
              <ul className="nav nav-pills outline-active">
                {isAuthenticated && (
                  <li className="nav-item">
                    <button
                      className={`nav-link ${listConfig.type === 'feed' && !selectedTag ? 'active' : ''}`}
                      onClick={() => setListTo('feed')}
                    >
                      Your Feed
                    </button>
                  </li>
                )}
                <li className="nav-item">
                  <button
                    className={`nav-link ${listConfig.type === 'all' && !selectedTag ? 'active' : ''}`}
                    onClick={() => setListTo('all')}
                  >
                    Global Feed
                  </button>
                </li>
                {selectedTag && (
                  <li className="nav-item">
                    <span className="nav-link active">
                      <i className="ion-pound"></i> {selectedTag}
                    </span>
                  </li>
                )}
              </ul>
            </div>

            <ArticleList config={listConfig} limit={10} />
          </div>

          <div className="col-md-3">
            <div className="sidebar">
              <p>Popular Tags</p>
              {!tagsLoaded ? (
                <span>Loading tags...</span>
              ) : tags.length === 0 ? (
                <span>No tags are here... yet.</span>
              ) : (
                <div className="tag-list">
                  {tags.map(tag => (
                    <button key={tag} className="tag-pill tag-default" onClick={() => setListTo('all', { tag })}>
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
