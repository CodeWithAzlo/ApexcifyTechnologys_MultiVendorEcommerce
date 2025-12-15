import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import {useAuthStore} from '../auth/authStore';
import { pushToast } from '../components/Toast';

export const Register = ()=> {
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [role,setRole] = useState('customer');
  const setAuth = useAuthStore(state => state.setAuth);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { name, email, password, role });
      setAuth(res.data.token, res.data.user);
      pushToast('Account created', 'success');
      navigate('/products');
    } catch (err) {
      pushToast(err?.response?.data?.message || 'Registration failed', 'error');
    } finally { setLoading(false); }
  };

  return (
    <div className="card form-card">
      <h2>Create an account</h2>
      <form onSubmit={submit}>
        <label>Full name<input style={{display:"block",width:"490px", height:"35px", border:"1px solid #e5e7eb"}} value={name} onChange={e=>setName(e.target.value)} required /></label>
        <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" required /></label>
        <label>Password<input value={password} onChange={e=>setPassword(e.target.value)} type="password" required minLength={6} /></label>
        <div className="radio-row">
          <label><input type="radio" checked={role==='customer'} onChange={()=>setRole('customer')} /> Customer</label>
          <label><input type="radio" checked={role==='vendor'} onChange={()=>setRole('vendor')} /> Vendor</label>
        </div>
        <button className="btn-primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Sign Up'}</button>
      </form>
    </div>
  );
}
