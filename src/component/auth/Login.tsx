import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '../../schemas/authSchema';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import './Auth.css';

function Login({ justRegistered }: { justRegistered?: boolean }) {
  const { login, loginWithGoogle, loginWithGithub, resetPassword } = useAuth();
  const [error, setError] = useState('');
  const [socialLoading, setSocialLoading] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setError('');
    try {
      await login(data.email, data.password);
    } catch (err) {
      setError('Login failed. Check your email and password.');
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setSocialLoading('google');
    try {
      await loginWithGoogle();
    } catch (err) {
      setError('Google sign-in failed. Please try again.');
    } finally {
      setSocialLoading('');
    }
  };

  const handleGithubLogin = async () => {
    setError('');
    setSocialLoading('github');
    try {
      await loginWithGithub();
    } catch (err) {
      setError('GitHub sign-in failed. Please try again.');
    } finally {
      setSocialLoading('');
    }
  };

  const handleForgotPassword = async () => {
    setError('');
    setResetMessage('');
    const email = getValues('email');
    if (!email) {
      setError('Enter your email above first, then click "Forgot password?"');
      return;
    }
    try {
      await resetPassword(email);
      setResetMessage('Password reset email sent — check your inbox.');
    } catch (err) {
      setError('Could not send reset email. Check the address and try again.');
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Welcome back</h2>
      <p className="auth-subtitle">
        {justRegistered ? 'Account created — log in to continue' : 'Log in to your account'}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        <div className="auth-field">
          <label>Email</label>
          <input {...register('email')} type="email" placeholder="you@example.com" />
          {errors.email && <p className="auth-error">{errors.email.message}</p>}
        </div>

        <div className="auth-field">
          <label>Password</label>
          <input {...register('password')} type="password" placeholder="Your password" />
          {errors.password && <p className="auth-error">{errors.password.message}</p>}
        </div>

        {error && <p className="auth-error auth-error-general">{error}</p>}
        {resetMessage && <p className="auth-success">{resetMessage}</p>}

        <button type="submit" className="auth-submit-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Login'}
        </button>

        <button type="button" className="auth-link-btn" onClick={handleForgotPassword}>
          Forgot password?
        </button>
      </form>

      <div className="auth-divider"><span>or continue with</span></div>

      <div className="auth-social-row">
        <button
          type="button"
          className="auth-social-btn"
          onClick={handleGoogleLogin}
          disabled={socialLoading !== ''}
        >
          {socialLoading === 'google' ? 'Connecting...' : 'Google'}
        </button>
        <button
          type="button"
          className="auth-social-btn"
          onClick={handleGithubLogin}
          disabled={socialLoading !== ''}
        >
          {socialLoading === 'github' ? 'Connecting...' : 'GitHub'}
        </button>
      </div>
    </div>
  );
}

export default Login;