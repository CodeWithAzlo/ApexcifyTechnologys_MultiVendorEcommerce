import { Link } from 'react-router-dom';
import { useProducts } from '../queries/products';
import Spinner from '../components/Spinner';

export const Products=()=> {
  const { data: resp, isLoading, error } = useProducts();

  if (isLoading) return <div className="center"><Spinner size={40} /></div>;
  if (error) return <div className="card">Error loading products: {error?.message || ''}</div>;

  const products = resp?.data ?? [];
  const meta = resp?.meta;

  if (!products.length) return <div className="card">No products yet</div>;

  return (
    <div>
      <h2>Products</h2>
      <div className="products-grid">
        {products.map(p => (
          <article key={p._id} className="product-card">
            <img src={p.images?.[0] || '/placeholder.png'} alt={p.title} />
            <div className="product-body">
              <h3>{p.title}</h3>
              <p className="price">${(p.price ?? 0).toFixed(2)}</p>
              <p className="muted small">By {p.vendor?.name || 'Unknown'}</p>
              <div className="product-actions">
                <Link to={`/products/${p._id}`} className="btn-ghost">View</Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {meta && (
        <div style={{ marginTop: 12, color: '#555' }}>
          Page {meta.page} of {meta.pages} — {meta.total} product(s)
        </div>
      )}
    </div>
  );
}
