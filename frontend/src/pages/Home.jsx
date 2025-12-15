import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="home-hero">
      <div className="home-content">
        <h1 className="home-title">
          <span className="gradient-text">Azlan Vendor</span>  
          <br />E-Commerce Platform
        </h1>

        <p className="home-subtitle">
          A modern multi-vendor marketplace where vendors manage products  
          and customers explore, shop, and order with ease.
        </p>

        <div className="home-actions">
          <Link to="/products" className="btn-primary home-btn">
            Browse Products
          </Link>
        </div>
      </div>

      <div className="home-graphic">
        <div className="hero-card">
        <img
  src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
  alt="Shop illustration"
/>
        </div>
      </div>
    </section>
  );
}
