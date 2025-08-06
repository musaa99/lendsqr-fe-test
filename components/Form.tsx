'use client';

import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Form() {
  const router = useRouter();

  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [hide, setHide] = useState<boolean>(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.email) &&
    credentials.password.length >= 8;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (validateForm()) {
      router.push('/dashboard/users');
    }
  };

  const togglePasswordVisibility = () => {
    setHide(prev => {
      const newState = !prev;

      if (!newState) {
        if (!credentials.password) {
          toast.error('No password entered');
        } else {
          toast.info(`Password: ${credentials.password}`, {
            duration: 3000,
          });
        }
      }

      return newState;
    });
  };

  return (
    <form onSubmit={handleSubmit} className='login-form-section'>
      <div className='form-header'>
        <h1>Welcome!</h1>
        <p>Enter details to login.</p>
      </div>

      <div className='form-control'>
        <input
          name='email'
          type='email'
          placeholder='Email'
          required
          value={credentials.email}
          onChange={handleChange}
        />
      </div>

      <div className='form-control password-control'>
        <input
          name='password'
          type={hide ? 'password' : 'text'}
          placeholder='Password'
          required
          value={credentials.password}
          onChange={handleChange}
          minLength={8}
        />
        <button
          type='button'
          className='toggle-password'
          onClick={togglePasswordVisibility}
        >
          {hide ? 'SHOW' : 'HIDE'}
        </button>
      </div>

      <p className='forgot-password'>Forgot Password?</p>

      <button type='submit' className='login-button'>LOG IN</button>
    </form>
  );
}
