export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Tribal Crafts</h3>
          <p>Connecting artisans with customers worldwide, preserving cultural heritage through authentic handcrafted products.</p>
          <img src="/images/logo.png" alt="Tribal Crafts Logo" className="footer-logo" />
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li><a href="/products?category=basketry">Basketry</a></li>
            <li><a href="/products?category=pottery">Pottery</a></li>
            <li><a href="/products?category=textiles">Textiles</a></li>
            <li><a href="/products?category=woodwork">Woodwork</a></li>
            <li><a href="/products?category=jewelry">Jewelry</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Connect With Us</h4>
          <ul>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">YouTube</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Tribal Crafts. All rights reserved. | Made with ❤️ for cultural preservation</p>
      </div>
    </footer>
  );
}