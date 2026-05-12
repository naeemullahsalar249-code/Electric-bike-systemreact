import { Link } from 'react-router-dom';

interface FooterProps {
  minimal?: boolean;
}

export default function Footer({ minimal = false }: FooterProps) {
  if (minimal) {
    return (
      <footer>
        <div className="footer-container">
          <div>
            <h2>VoltRider E-Bikes</h2>
            <p>&copy; 2026 VoltRider E-Bikes.</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer>
      <div className="footer-container">
        <div>
          <h2>VoltRider E-Bikes</h2>
          <p>Powering your journey forward.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/services">Services &amp; Support</Link>
        </div>
        <div>
          <h3>Follow Us</h3>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>
      </div>
      <div className="text-center mt-4">
        <p>&copy; 2026 VoltRider E-Bikes. All rights reserved.</p>
      </div>
    </footer>
  );
}
