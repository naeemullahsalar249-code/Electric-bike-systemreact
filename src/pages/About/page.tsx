import { Link } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function About() {
  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">About VoltRider</h1>

        <section style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.8' }}>
          <p>
            At <strong>VoltRider E-Bikes</strong>, our mission is to revolutionize the way people commute,
            explore, and experience the outdoors. Founded in 2020, we believe that electric bikes represent
            the future of sustainable, accessible, and thrilling transportation.
          </p>
          <p>
            Our team of engineers and cycling enthusiasts design each model with a singular focus: combining
            cutting-edge motor technology with uncompromising build quality. Whether you're navigating crowded
            city streets on our Metro Glide or conquering rocky mountain trails with the Peak Explorer, every
            VoltRider is built to empower your journey.
          </p>
          <p>
            We are committed to reducing the global carbon footprint one ride at a time, without sacrificing
            performance or style. Join the VoltRider family today and experience the difference.
          </p>

          <div className="flex-center mt-4">
            <Link to="/products" style={{ textDecoration: 'none' }}>
              <button className="lg-button border-button">View Our E-Bikes</button>
            </Link>
          </div>
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
