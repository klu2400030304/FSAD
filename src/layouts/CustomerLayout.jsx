import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export default function CustomerLayout({ children }) {
  console.log('CustomerLayout rendering');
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