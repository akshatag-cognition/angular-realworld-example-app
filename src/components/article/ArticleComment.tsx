import { Link } from 'react-router-dom';
import { Comment } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface ArticleCommentProps {
  comment: Comment;
  onDelete: (comment: Comment) => void;
}

export function ArticleComment({ comment, onDelete }: ArticleCommentProps) {
  const { user } = useAuth();
  const canModify = user?.username === comment.author.username;

  return (
    <div className="card">
      <div className="card-block">
        <p className="card-text">{comment.body}</p>
      </div>
      <div className="card-footer">
        <Link to={`/profile/${comment.author.username}`} className="comment-author">
          <img
            src={comment.author.image || 'https://api.realworld.io/images/smiley-cyrus.jpeg'}
            className="comment-author-img"
            alt={comment.author.username}
          />
        </Link>
        &nbsp;
        <Link to={`/profile/${comment.author.username}`} className="comment-author">
          {comment.author.username}
        </Link>
        <span className="date-posted">
          {new Date(comment.createdAt).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
        {canModify && (
          <span className="mod-options">
            <i className="ion-trash-a" onClick={() => onDelete(comment)} style={{ cursor: 'pointer' }}></i>
          </span>
        )}
      </div>
    </div>
  );
}
