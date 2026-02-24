import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export default function ArtisanLayout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
}