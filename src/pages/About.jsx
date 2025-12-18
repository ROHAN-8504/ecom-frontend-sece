import React from 'react';

function About() {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>About Us</h1>
        <p>Learn more about ShopKart and our mission.</p>
      </div>

      <section className="about-content">
        <div className="about-card">
          <h2>Our Story</h2>
          <p>
            ShopKart was founded with a simple mission: to make quality products 
            accessible to everyone. We believe that shopping should be easy, 
            enjoyable, and affordable.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            We strive to provide our customers with the best shopping experience 
            by offering a wide range of products at competitive prices, coupled 
            with excellent customer service.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Values</h2>
          <ul className="values-list">
            <li>✅ Customer Satisfaction</li>
            <li>✅ Quality Products</li>
            <li>✅ Transparent Pricing</li>
            <li>✅ Fast & Reliable Delivery</li>
          </ul>
        </div>
      </section>

      <section className="contact-section">
        <h2>Get In Touch</h2>
        <p>Have questions? We'd love to hear from you!</p>
        <div className="contact-info">
          <p>📧 Email: support@shopkart.com</p>
          <p>📞 Phone: +91 1234567890</p>
        </div>
      </section>
    </div>
  );
}

export default About;