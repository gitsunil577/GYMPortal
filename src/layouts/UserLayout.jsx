import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function UserLayout({ children, noFooter = false }) {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <main className="flex-1 pt-16">
        {children}
      </main>
      {!noFooter && <Footer />}
    </div>
  );
}
