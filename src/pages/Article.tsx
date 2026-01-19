import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { articlesApi, commentsApi } from '../api';
import { Article as ArticleType, Comment, Errors, Profile } from '../types';
import { ArticleMeta } from '../components/article/ArticleMeta';
import { FavoriteButton } from '../components/article/FavoriteButton';
import { FollowButton } from '../components/profile/FollowButton';
import { ArticleComment } from '../components/article/ArticleComment';
import { ListErrors } from '../components/shared/ListErrors';
import { renderMarkdown } from '../utils/markdown';

export function Article() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [article, setArticle] = useState<ArticleType | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentBody, setCommentBody] = useState('');
  const [commentErrors, setCommentErrors] = useState<Errors | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [renderedBody, setRenderedBody] = useState('');

  const canModify = user?.username === article?.author.username;

  useEffect(() => {
    if (!slug) return;

    const fetchData = async () => {
      try {
        const [fetchedArticle, fetchedComments] = await Promise.all([articlesApi.get(slug), commentsApi.getAll(slug)]);
        setArticle(fetchedArticle);
        setComments(fetchedComments);

        const html = await renderMarkdown(fetchedArticle.body);
        setRenderedBody(html);
      } catch {
        navigate('/');
      }
    };

    fetchData();
  }, [slug, navigate]);

  const handleToggleFavorite = (favorited: boolean) => {
    if (article) {
      setArticle({
        ...article,
        favorited,
        favoritesCount: favorited ? article.favoritesCount + 1 : article.favoritesCount - 1,
      });
    }
  };

  const handleToggleFollowing = (profile: Profile) => {
    if (article) {
      setArticle({
        ...article,
        author: profile,
      });
    }
  };

  const handleDeleteArticle = async () => {
    if (!article) return;

    setIsDeleting(true);
    try {
      await articlesApi.delete(article.slug);
      navigate('/');
    } catch {
      setIsDeleting(false);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slug || !commentBody.trim()) return;

    setIsSubmitting(true);
    setCommentErrors(null);

    try {
      const comment = await commentsApi.add(slug, commentBody);
      setComments([comment, ...comments]);
      setCommentBody('');
    } catch (err) {
      setCommentErrors(err as Errors);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteComment = async (comment: Comment) => {
    if (!slug) return;

    try {
      await commentsApi.delete(slug, comment.id);
      setComments(comments.filter(c => c.id !== comment.id));
    } catch (error) {
      console.error('Failed to delete comment:', error);
    }
  };

  if (!article) {
    return <div className="article-page">Loading...</div>;
  }

  return (
    <div className="article-page">
      <div className="banner">
        <div className="container">
          <h1>{article.title}</h1>

          <ArticleMeta article={article} />

          {canModify ? (
            <>
              <Link to={`/editor/${article.slug}`} className="btn btn-sm btn-outline-secondary">
                <i className="ion-edit"></i> Edit Article
              </Link>
              &nbsp;
              <button className="btn btn-sm btn-outline-danger" onClick={handleDeleteArticle} disabled={isDeleting}>
                <i className="ion-trash-a"></i> Delete Article
              </button>
            </>
          ) : (
            <>
              <FollowButton profile={article.author} onToggle={handleToggleFollowing} />
              &nbsp;
              <FavoriteButton article={article} onToggle={handleToggleFavorite}>
                {article.favorited ? 'Unfavorite' : 'Favorite'} Article ({article.favoritesCount})
              </FavoriteButton>
            </>
          )}
        </div>
      </div>

      <div className="container page">
        <div className="row article-content">
          <div className="col-md-12">
            <div dangerouslySetInnerHTML={{ __html: renderedBody }} />
            {article.tagList.length > 0 && (
              <ul className="tag-list">
                {article.tagList.map(tag => (
                  <li key={tag} className="tag-default tag-pill tag-outline">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <hr />

        <div className="article-actions">
          <ArticleMeta article={article} />

          {canModify ? (
            <>
              <Link to={`/editor/${article.slug}`} className="btn btn-sm btn-outline-secondary">
                <i className="ion-edit"></i> Edit Article
              </Link>
              &nbsp;
              <button className="btn btn-sm btn-outline-danger" onClick={handleDeleteArticle} disabled={isDeleting}>
                <i className="ion-trash-a"></i> Delete Article
              </button>
            </>
          ) : (
            <>
              <FollowButton profile={article.author} onToggle={handleToggleFollowing} />
              &nbsp;
              <FavoriteButton article={article} onToggle={handleToggleFavorite}>
                {article.favorited ? 'Unfavorite' : 'Favorite'} Article ({article.favoritesCount})
              </FavoriteButton>
            </>
          )}
        </div>

        <div className="row">
          <div className="col-xs-12 col-md-8 offset-md-2">
            {isAuthenticated ? (
              <form className="card comment-form" onSubmit={handleAddComment}>
                <ListErrors errors={commentErrors} />
                <div className="card-block">
                  <textarea
                    className="form-control"
                    placeholder="Write a comment..."
                    rows={3}
                    value={commentBody}
                    onChange={e => setCommentBody(e.target.value)}
                  ></textarea>
                </div>
                <div className="card-footer">
                  <img
                    src={user?.image || 'https://api.realworld.io/images/smiley-cyrus.jpeg'}
                    className="comment-author-img"
                    alt={user?.username}
                  />
                  <button className="btn btn-sm btn-primary" type="submit" disabled={isSubmitting}>
                    Post Comment
                  </button>
                </div>
              </form>
            ) : (
              <p>
                <Link to="/login">Sign in</Link> or <Link to="/register">sign up</Link> to add comments on this article.
              </p>
            )}

            {comments.map(comment => (
              <ArticleComment key={comment.id} comment={comment} onDelete={handleDeleteComment} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
