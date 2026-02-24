import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero" style={{backgroundImage: `url('/images/banner.png')`}}>
        <div className="hero-overlay">
          <h1>About Tribal Crafts</h1>
          <p>We connect tribal artisans with customers worldwide and preserve cultural heritage through authentic handcrafted products.</p>
          <Link to="/">
            <Button variant="secondary">Go Home</Button>
          </Link>
        </div>
      </section>

      <section className="about-content">
        <h2>Our Mission</h2>
        <p>
          Tribal Crafts was founded to support artisans who keep traditional crafts alive. We provide a platform for artisans to sell their work directly to customers, ensuring fair compensation and cultural respect.
        </p>

        <h3>What We Offer</h3>
        <ul>
          <li>Authentic handmade products sourced ethically</li>
          <li>Stories behind each craft and its creator</li>
          <li>Support for artisan communities</li>
        </ul>

        <h3>Contact</h3>
        <p>If you'd like to partner with us or learn more, please reach out via the Contact page.</p>
      </section>
    </div>
  );
}
