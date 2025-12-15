import React, { useState } from 'react';
import api from '../api/axios';
import {useAuthStore} from '../auth/authStore';

export const Login=()=> {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const setAuth = useAuthStore(state => state.setAuth);

  const handle = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setAuth(data.token, data.user);
      // redirect to home...
    } catch (err) {
      console.error(err?.response?.data || err);
      alert(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handle}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
      <button>Login</button>
    </form>
  );
}
