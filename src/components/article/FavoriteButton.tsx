import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { articlesApi } from '../../api';
import { Article } from '../../types';

interface FavoriteButtonProps {
  article: Article;
  onToggle?: (favorited: boolean) => void;
  children?: React.ReactNode;
}

export function FavoriteButton({ article, onToggle, children }: FavoriteButtonProps) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClick = async () => {
    if (!isAuthenticated) {
      navigate('/register');
      return;
    }

    setIsSubmitting(true);
    try {
      if (article.favorited) {
        await articlesApi.unfavorite(article.slug);
        onToggle?.(false);
      } else {
        await articlesApi.favorite(article.slug);
        onToggle?.(true);
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <button
      className={`btn btn-sm ${article.favorited ? 'btn-primary' : 'btn-outline-primary'}`}
      onClick={handleClick}
      disabled={isSubmitting}
    >
      <i className="ion-heart"></i> {children}
    </button>
  );
}
