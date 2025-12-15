import { useParams } from 'react-router-dom';
import { useProduct } from '../queries/products';
import Spinner from '../components/Spinner';
import { pushToast } from '../components/Toast';

export const ProductDetails = ()=> {
  const { id } = useParams();
  const { data, isLoading } = useProduct(id);

  if (isLoading) return <div className="center"><Spinner size={40} /></div>;
  if (!data) return <div className="card">Product not found</div>;

  const add = () => {
    const raw = localStorage.getItem('mve_cart_v1');
    const cart = raw ? JSON.parse(raw) : [];
    const exists = cart.find(i => i.product === data._id);
    if (exists) exists.qty += 1;
    else cart.push({ product: data._id, title: data.title, price: data.price, qty: 1 });
    localStorage.setItem('mve_cart_v1', JSON.stringify(cart));
    pushToast('Added to cart', 'success');
  };

  return (
    <div className="product-detail">
      <img src={data.images?.[0] || '/placeholder.png'} alt={data.title}/>
      <div className="product-detail-body">
        <h2>{data.title}</h2>
        <p className="price">${data.price.toFixed(2)}</p>
        <p>{data.description}</p>
        <div style={{marginTop:16}}>
          <button className="btn-primary" onClick={add}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
