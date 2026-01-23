import { useState, useEffect } from 'react';
import { useParams, useNavigate, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { profilesApi } from '../api';
import { Profile as ProfileType, ArticleListConfig } from '../types';
import { FollowButton } from '../components/profile/FollowButton';
import { ArticleList } from '../components/article/ArticleList';

export function Profile() {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [activeTab, setActiveTab] = useState<'my' | 'favorited'>('my');

  const isCurrentUser = user?.username === username;

  useEffect(() => {
    if (!username) return;

    const fetchProfile = async () => {
      try {
        const fetchedProfile = await profilesApi.get(username);
        setProfile(fetchedProfile);
      } catch {
        navigate('/');
      }
    };

    fetchProfile();
  }, [username, navigate]);

  const handleToggleFollowing = (updatedProfile: ProfileType) => {
    setProfile(updatedProfile);
  };

  const getListConfig = (): ArticleListConfig => {
    if (activeTab === 'favorited') {
      return {
        type: 'all',
        filters: { favorited: username },
      };
    }
    return {
      type: 'all',
      filters: { author: username },
    };
  };

  if (!profile) {
    return <div className="profile-page">Loading...</div>;
  }

  return (
    <div className="profile-page">
      <div className="user-info">
        <div className="container">
          <div className="row">
            <div className="col-xs-12 col-md-10 offset-md-1">
              <img
                src={profile.image || 'https://api.realworld.io/images/smiley-cyrus.jpeg'}
                className="user-img"
                alt={profile.username}
              />
              <h4>{profile.username}</h4>
              <p>{profile.bio}</p>

              {isCurrentUser ? (
                <NavLink to="/settings" className="btn btn-sm btn-outline-secondary action-btn">
                  <i className="ion-gear-a"></i> Edit Profile Settings
                </NavLink>
              ) : (
                <FollowButton profile={profile} onToggle={handleToggleFollowing} />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-xs-12 col-md-10 offset-md-1">
            <div className="articles-toggle">
              <ul className="nav nav-pills outline-active">
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'my' ? 'active' : ''}`}
                    onClick={() => setActiveTab('my')}
                  >
                    My Articles
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'favorited' ? 'active' : ''}`}
                    onClick={() => setActiveTab('favorited')}
                  >
                    Favorited Articles
                  </button>
                </li>
              </ul>
            </div>

            <ArticleList config={getListConfig()} limit={5} />
          </div>
        </div>
      </div>

      <Outlet />
    </div>
  );
}
