import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterFormData } from '../../schemas/authSchema';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import './Auth.css';

function Register({ onSuccess }: { onSuccess: () => void }) {
  const { register: registerUser } = useAuth();
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setError('');
    try {
      await registerUser(data.email, data.password, data.name);
      onSuccess();
    } catch (err) {
      setError('Registration failed. That email might already be in use.');
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Create your account</h2>
      <p className="auth-subtitle">Sign up to start tracking the weather</p>

      <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        <div className="auth-field">
          <label>Full Name</label>
          <input {...register('name')} type="text" placeholder="Jane Doe" />
          {errors.name && <p className="auth-error">{errors.name.message}</p>}
        </div>

        <div className="auth-field">
          <label>Email</label>
          <input {...register('email')} type="email" placeholder="you@example.com" />
          {errors.email && <p className="auth-error">{errors.email.message}</p>}
        </div>

        <div className="auth-field">
          <label>Password</label>
          <input {...register('password')} type="password" placeholder="At least 6 characters" />
          {errors.password && <p className="auth-error">{errors.password.message}</p>}
        </div>

        {error && <p className="auth-error auth-error-general">{error}</p>}

        <button type="submit" className="auth-submit-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Register'}
        </button>
      </form>
    </div>
  );
}

export default Register;