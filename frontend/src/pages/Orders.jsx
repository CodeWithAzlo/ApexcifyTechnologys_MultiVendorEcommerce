import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import Spinner from '../components/Spinner';

export default function Orders() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['myOrders'],
    queryFn: async () => {
      const res = await api.get('/orders/my');
      return res.data;
    }
  });

  if (isLoading) return <div className="center"><Spinner size={40} /></div>;
  if (error) return <div className="card">Error loading orders: {error.message || ''}</div>;

  const orders = data || [];

  return (
    <div>
      <h2>My Orders</h2>
      {orders.length === 0 && <div className="card">No orders yet.</div>}
      {orders.map(o => (
        <div key={o._id} className="card order-card">
          <div>Order ID: {o._id}</div>
          <div>Total: ${o.total}</div>
          <div>Status: {o.status}</div>
          <div>Items:</div>
          <ul>
            {o.items.map(it => (
              <li key={it.product._id}>
                {it.product.title} x {it.qty}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
