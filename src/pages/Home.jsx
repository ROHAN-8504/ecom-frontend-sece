import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to the <span className="highlight">ShopKart</span></h1>
          <p className="hero-subtitle">
            Discover amazing products at unbeatable prices. 
            Your one-stop destination for all your shopping needs.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              Shop Now
            </Link>
            {!isAuthenticated && (
              <Link to="/signup" className="btn btn-secondary">
                Get Started
              </Link>
            )}
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-shape"></div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your orders delivered quickly to your doorstep.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Competitive prices on all our products.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payment</h3>
            <p>Your payment information is always safe with us.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Quality Products</h3>
            <p>Only the best quality products for our customers.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;