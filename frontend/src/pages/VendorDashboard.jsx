import React, { useState } from 'react';
import { useQueryClient, useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { useCreateProduct } from '../queries/products';
import Spinner from '../components/Spinner';
import { pushToast } from '../components/Toast';
import {useAuthStore} from '../auth/authStore';

export default function VendorDashboard() {
  const user = useAuthStore(state => state.user);
  // user may be { id, name, email, role } or { _id, ... } depending on your backend
  const vendorId = user?.id || user?._id;

  const qc = useQueryClient();

  // fetch only this vendor's products
  const { data: vendorResp, isLoading } = useQuery({
    queryKey: ['vendorProducts', vendorId],
    queryFn: async () => {
      if (!vendorId) return { data: [] };
      const res = await api.get('/products', { params: { vendor: vendorId } });
      return res.data; // backend returns { data, meta }
    },
    enabled: Boolean(vendorId)
  });

  const create = useCreateProduct();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!title || !price) {
      pushToast('Title and price are required', 'error');
      return;
    }
    try {
      await create.mutateAsync({ title, price: Number(price), description: '', images: [], stock: 10 });
      // invalidate lists so Products page and Vendor page refresh
      qc.invalidateQueries({ queryKey: ['products'] });
      qc.invalidateQueries({ queryKey: ['vendorProducts', vendorId] });
      pushToast('Product created', 'success');
      setTitle(''); setPrice('');
    } catch (err) {
      pushToast(err?.response?.data?.message || 'Create failed', 'error');
      console.error('Create product error', err);
    }
  };

  return (
    <div>
      <h2>Vendor Dashboard</h2>

      <div className="vendor-grid">
        <div className="card">
          <h3>Create product</h3>
          <form onSubmit={submit}>
            <label>Title<input placeholder="Product title" value={title} onChange={e=>setTitle(e.target.value)} required /></label>
            <label>Price<input type="number" placeholder="0.00" value={price} onChange={e=>setPrice(e.target.value)} required /></label>
            <button className="btn-primary" type="submit" disabled={create.isLoading}>
              {create.isLoading ? 'Creating…' : 'Create'}
            </button>
          </form>
        </div>

        <div>
          <h3>Your products</h3>
          {isLoading ? <Spinner /> : (
            <div className="products-grid">
              {(vendorResp?.data || []).map(p => (
                <div key={p._id} className="product-card">
                  <img src={p.images?.[0] || '/placeholder.png'} alt={p.title} />
                  <div className="product-body">
                    <h4>{p.title}</h4>
                    <p className="price">${(p.price ?? 0).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
