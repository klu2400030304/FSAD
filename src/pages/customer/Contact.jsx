import { useState } from 'react';
import Button from '../../components/common/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert('Thank you for contacting us! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero" style={{backgroundImage: `url('/images/banner.png')`}}>
        <div className="hero-overlay">
          <h1>Contact Us</h1>
          <p>Get in touch with our team. We're here to help!</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-container">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <div className="info-item">
              <h3>Main Phone</h3>
              <p><a href="tel:+917013344060">+91 7013344060</a></p>
            </div>
            <div className="info-item">
              <h3>Additional Numbers</h3>
              <p><a href="tel:+918977198346">+91 8977198346</a></p>
              <p><a href="tel:+917386557738">+91 7386557738</a></p>
            </div>
            <div className="info-item">
              <h3>Email</h3>
              <p><a href="mailto:support@tribalcrafts.com">support@tribalcrafts.com</a></p>
            </div>

            <div className="info-item">
              <h3>Connect With Us</h3>
              <div className="social-links">
                <a href="https://www.facebook.com/tribalcrafts" target="_blank" rel="noopener noreferrer" className="social-btn facebook" title="Follow us on Facebook">
                  <img src="/facebook.avif" alt="Facebook" />
                </a>
                <a href="https://www.instagram.com/tribalcrafts" target="_blank" rel="noopener noreferrer" className="social-btn instagram" title="Follow us on Instagram">
                  <img src="/instagram.jpg" alt="Instagram" />
                </a>
                <a href="https://www.twitter.com/tribalcrafts" target="_blank" rel="noopener noreferrer" className="social-btn twitter" title="Follow us on Twitter">
                  <img src="/twitter.png" alt="Twitter" />
                </a>
                <a href="https://www.youtube.com/@tribalcrafts" target="_blank" rel="noopener noreferrer" className="social-btn youtube" title="Subscribe on YouTube">
                  <img src="/youtube.avif" alt="YouTube" />
                </a>
              </div>
            </div>

          </div>

          <div className="contact-form-wrapper">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone (Optional)</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              <Button type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}