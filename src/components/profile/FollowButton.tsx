import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { profilesApi } from '../../api';
import { Profile } from '../../types';

interface FollowButtonProps {
  profile: Profile;
  onToggle?: (profile: Profile) => void;
}

export function FollowButton({ profile, onToggle }: FollowButtonProps) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClick = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setIsSubmitting(true);
    try {
      let updatedProfile: Profile;
      if (profile.following) {
        updatedProfile = await profilesApi.unfollow(profile.username);
      } else {
        updatedProfile = await profilesApi.follow(profile.username);
      }
      onToggle?.(updatedProfile);
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <button
      className={`btn btn-sm action-btn ${profile.following ? 'btn-secondary' : 'btn-outline-secondary'}`}
      onClick={handleClick}
      disabled={isSubmitting}
    >
      <i className="ion-plus-round"></i>
      &nbsp;
      {profile.following ? 'Unfollow' : 'Follow'} {profile.username}
    </button>
  );
}
