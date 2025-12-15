import React from 'react';
import { useProducts } from '../queries/products';
import { Link } from 'react-router-dom';

export default function ProductList() {
  const { data, isLoading, error } = useProducts();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;

  return (
    <div className="grid">
      {data.map(p => (
        <div key={p._id} className="card">
          <img src={p.images?.[0] || '/placeholder.png'} alt={p.title} />
          <h3>{p.title}</h3>
          <p>${p.price.toFixed(2)}</p>
          <Link to={`/products/${p._id}`}>View</Link>
        </div>
      ))}
    </div>
  );
}
