import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { ListErrors } from '../components/shared/ListErrors';
import { Errors, UpdateUser } from '../types';

interface SettingsForm {
  image: string;
  username: string;
  bio: string;
  email: string;
  password: string;
}

export function Settings() {
  const navigate = useNavigate();
  const { user, updateUser, logout } = useAuth();
  const [errors, setErrors] = useState<Errors | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, reset } = useForm<SettingsForm>();

  useEffect(() => {
    if (user) {
      reset({
        image: user.image || '',
        username: user.username,
        bio: user.bio || '',
        email: user.email,
        password: '',
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: SettingsForm) => {
    setIsSubmitting(true);
    setErrors(null);

    try {
      const updateData: UpdateUser = {
        image: data.image,
        username: data.username,
        bio: data.bio,
        email: data.email,
      };

      if (data.password) {
        updateData.password = data.password;
      }

      const updatedUser = await updateUser(updateData);
      navigate(`/profile/${updatedUser.username}`);
    } catch (err) {
      setErrors(err as Errors);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="settings-page">
      <div className="container page">
        <div className="row">
          <div className="col-md-6 offset-md-3 col-xs-12">
            <h1 className="text-xs-center">Your Settings</h1>

            <ListErrors errors={errors} />

            <form onSubmit={handleSubmit(onSubmit)}>
              <fieldset disabled={isSubmitting}>
                <fieldset className="form-group">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="URL of profile picture"
                    {...register('image')}
                  />
                </fieldset>
                <fieldset className="form-group">
                  <input
                    className="form-control form-control-lg"
                    type="text"
                    placeholder="Your Name"
                    {...register('username')}
                  />
                </fieldset>
                <fieldset className="form-group">
                  <textarea
                    className="form-control form-control-lg"
                    rows={8}
                    placeholder="Short bio about you"
                    {...register('bio')}
                  ></textarea>
                </fieldset>
                <fieldset className="form-group">
                  <input
                    className="form-control form-control-lg"
                    type="email"
                    placeholder="Email"
                    {...register('email')}
                  />
                </fieldset>
                <fieldset className="form-group">
                  <input
                    className="form-control form-control-lg"
                    type="password"
                    placeholder="New Password"
                    {...register('password')}
                  />
                </fieldset>
                <button className="btn btn-lg btn-primary pull-xs-right" type="submit">
                  Update Settings
                </button>
              </fieldset>
            </form>

            <hr />

            <button className="btn btn-outline-danger" onClick={handleLogout}>
              Or click here to logout.
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
