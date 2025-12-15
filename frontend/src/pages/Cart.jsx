import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import {useAuthStore} from '../auth/authStore';
import toast from 'react-hot-toast';
import Spinner from '../components/Spinner';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();
  const token = useAuthStore(state => state.token);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('mve_cart_v1');
    setCart(raw ? JSON.parse(raw) : []);
  }, []);

  const remove = (productId) => {
    const updated = cart.filter(c => c.product !== productId);
    setCart(updated);
    localStorage.setItem('mve_cart_v1', JSON.stringify(updated));
    toast('Removed from cart', { icon: '🗑️' });
  };

  // Build a plain-text receipt and trigger download
  function downloadReceipt(order) {
    const lines = [];
    lines.push('--- Azlan Vendor E-Commerce — Order Receipt ---');
    lines.push('');
    lines.push(`Order ID: ${order._id}`);
    lines.push(`Customer: ${order.customer?.name || 'Unknown'} (${order.customer?.email || ''})`);
    lines.push(`Date: ${new Date(order.createdAt || Date.now()).toLocaleString()}`);
    lines.push('');
    lines.push('Items:');
    order.items.forEach((it, idx) => {
      const title = it.product?.title || it.product;
      const vendor = it.vendor ? ` (vendor: ${it.vendor})` : '';
      lines.push(`${idx + 1}. ${title} x ${it.qty} — $${(it.price).toFixed(2)}${vendor}`);
    });
    lines.push('');
    lines.push(`Total: $${(order.total).toFixed(2)}`);
    lines.push('');
    lines.push('Thank you for shopping with Azlan Vendor!');
    lines.push('------------------------------------------------');

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `order-${order._id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  const checkout = async () => {
    if (!token) {
      toast('Please login to checkout', { icon: '🔒' });
      navigate('/login');
      return;
    }
    if (!cart.length) {
      toast('Cart is empty', { icon: '🛒' });
      return;
    }

    setLoading(true);
    const loadingId = toast.loading('Placing your order...', { icon: '⏳' });
    try {
      const items = cart.map(i => ({ product: i.product, qty: i.qty }));
      const res = await api.post('/orders', { items, shippingAddress: {}, paymentInfo: {} });
      const order = res.data;

      // clear cart locally
      localStorage.removeItem('mve_cart_v1');
      setCart([]);

      // update loading toast to success
      toast.success('Order placed successfully 🎉', { id: loadingId });

      // show a custom confirmation and offer download
      const shouldDownload = window.confirm('Your order was placed successfully. Would you like to download the receipt now?');
      if (shouldDownload) {
        try {
          downloadReceipt(order);
          toast.success('Receipt downloaded ✅');
        } catch (err) {
          console.error('Download failed', err);
          toast.error('Could not download receipt');
        }
      }

      // navigate to orders page
      navigate('/orders');
    } catch (err) {
      console.error('Checkout error', err);
      const message = err?.response?.data?.message || 'Checkout failed';
      toast.error(message);
      toast.dismiss(loadingId);
    } finally {
      setLoading(false);
    }
  };

  const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);

  if (loading) return <div className="center"><Spinner size={40} /></div>;

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 && <div className="card">Cart is empty</div>}
      {cart.map(item => (
        <div key={item.product} className="cart-item">
          <div>
            <strong>{item.title}</strong>
            <div>Qty: {item.qty}</div>
          </div>
          <div>
            <div>${item.price}</div>
            <button className="btn-ghost" onClick={() => remove(item.product)}>Remove</button>
          </div>
        </div>
      ))}
      {cart.length > 0 && (
        <div className="card" style={{marginTop:12}}>
          <div><strong>Total: ${total.toFixed(2)}</strong></div>
          <div style={{marginTop:8}}>
            <button className="btn-primary" onClick={checkout}>Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
