import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function Services() {
  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">Our Services</h1>
        <p className="text-center mb-4">Comprehensive support for your e-bike journey.</p>

        <section className="card-container">
          <div className="card" style={{ alignItems: 'center', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--brand-primary-color)', fontSize: '2rem' }}>🛠️</h3>
            <h3>Maintenance &amp; Repairs</h3>
            <p>Expert tuning, brake adjustments, and battery health checks to keep you riding smoothly.</p>
          </div>
          <div className="card" style={{ alignItems: 'center', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--brand-primary-color)', fontSize: '2rem' }}>🛡️</h3>
            <h3>Extended Warranty</h3>
            <p>Protect your investment with our comprehensive 3-year motor and battery warranty plans.</p>
          </div>
          <div className="card" style={{ alignItems: 'center', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--brand-primary-color)', fontSize: '2rem' }}>🚚</h3>
            <h3>White-Glove Delivery</h3>
            <p>Get your e-bike delivered fully assembled and ready to ride right to your doorstep.</p>
          </div>
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
