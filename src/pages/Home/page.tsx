import { Link } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function Home() {
  return (
    <>
      <Header />

      <main className="page">
        <section className="w-full text-center mb-4">
          <h1>Welcome to VoltRider E-Bikes</h1>
          <p>Experience the future of commuting and adventure with our premium electric bikes.</p>
          <div className="flex-center mt-4">
            <Link to="/products" style={{ textDecoration: 'none' }}>
              <button className="lg-button">Shop Now</button>
            </Link>
          </div>
        </section>

        <section className="w-full">
          <h2 className="text-center mt-4">Featured Models</h2>
          <div className="card-container">
            <div className="card">
              <img src="/images/mountain-bike-real.webp" alt="Mountain E-Bike" />
              <h3>Peak Explorer</h3>
              <p>Conquer any trail with our high-torque mountain e-bike.</p>
              <div className="flex-center mt-4">
                <Link to="/products">View Details</Link>
              </div>
            </div>

            <div className="card">
              <img src="/images/city-bike-real.jpg" alt="City E-Bike" />
              <h3>Metro Glide</h3>
              <p>The perfect companion for your daily urban commute.</p>
              <div className="flex-center mt-4">
                <Link to="/products">View Details</Link>
              </div>
            </div>

            <div className="card">
              <img src="/images/racing-bike-real.webp" alt="Racing E-Bike" />
              <h3>Aero Speedster</h3>
              <p>Lightweight and lightning fast for the road.</p>
              <div className="flex-center mt-4">
                <Link to="/products">View Details</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
