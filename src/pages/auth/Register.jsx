import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const Register = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const password = watch('password');

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError('');
    try {
      // Mock register - replace with actual API call
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (response.ok) {
        // Save user data to localStorage so login can use it
        const userData = {
          id: Date.now(),
          name: data.name,
          email: data.email,
          role: data.role || 'customer',
          avatar: '/images/avathar.png'
        };
        localStorage.setItem('user', JSON.stringify(userData));
        navigate('/login');
      } else {
        setError(result.message);
      }
    } catch (err) {
      // If API fails (dev mode), still save user locally
      const userData = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        role: data.role || 'customer',
        avatar: '/images/avathar.png'
      };
      localStorage.setItem('user', JSON.stringify(userData));
      navigate('/login');
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <span className="error">{errors.name.message}</span>}
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
            />
            {errors.email && <span className="error">{errors.email.message}</span>}
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters' } })}
            />
            {errors.password && <span className="error">{errors.password.message}</span>}
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: value => value === password || 'Passwords do not match'
              })}
            />
            {errors.confirmPassword && <span className="error">{errors.confirmPassword.message}</span>}
          </div>
          <div className="form-group">
            <label>Role</label>
            <select {...register('role')}>
              <option value="customer">Customer</option>
              <option value="artisan">Artisan</option>
              <option value="consultant">Consultant</option>
            </select>
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? <Loader /> : 'Register'}
          </Button>
        </form>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
};

export default Register;