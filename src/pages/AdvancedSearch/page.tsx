import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function AdvancedSearch() {
  const navigate = useNavigate();
  const [category, setCategory] = useState('all');
  const [motor, setMotor] = useState('all');
  const [battery, setBattery] = useState('all');
  const [priceRange, setPriceRange] = useState(5000);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/products');
  };

  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">Advanced Search</h1>
        <p className="text-center mb-4">Find your exact match using multiple filters.</p>

        <div className="form-container" style={{ maxWidth: '800px', marginBottom: '32px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ flex: '1 1 200px' }}>
              <label htmlFor="category">Category</label>
              <div className="select-container">
                <select id="category" name="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="all">All Categories</option>
                  <option value="mountain">Mountain</option>
                  <option value="city">City / Commuter</option>
                  <option value="racing">Racing</option>
                  <option value="folding">Folding</option>
                </select>
              </div>
            </div>

            <div style={{ flex: '1 1 200px' }}>
              <label htmlFor="motor">Motor Power</label>
              <div className="select-container">
                <select id="motor" name="motor" value={motor} onChange={(e) => setMotor(e.target.value)}>
                  <option value="all">Any Power</option>
                  <option value="250w">250W</option>
                  <option value="500w">500W</option>
                  <option value="750w">750W</option>
                </select>
              </div>
            </div>

            <div style={{ flex: '1 1 200px' }}>
              <label htmlFor="battery">Battery Range</label>
              <div className="select-container">
                <select id="battery" name="battery" value={battery} onChange={(e) => setBattery(e.target.value)}>
                  <option value="all">Any Range</option>
                  <option value="30">Up to 30 miles</option>
                  <option value="50">Up to 50 miles</option>
                  <option value="70">70+ miles</option>
                </select>
              </div>
            </div>

            <div style={{ flex: '1 1 200px' }}>
              <label htmlFor="price-range">Price Limit: ${priceRange.toLocaleString()}</label>
              <input
                type="range"
                id="price-range"
                name="price-range"
                min={500}
                max={5000}
                step={100}
                style={{ width: '100%' }}
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
              />
            </div>

            <div className="w-full mt-4 flex-center">
              <button type="submit" className="lg-button">Search E-Bikes</button>
            </div>
          </form>
        </div>

        <section className="card-container">
          <div className="card">
            <img src="/images/mountain-bike-real.webp" alt="Peak Explorer" />
            <h3>Peak Explorer</h3>
            <p>750W | 50mi Range | $1,899</p>
            <div className="flex-center mt-4">
              <button className="sm-button">View Details</button>
            </div>
          </div>
          <div className="card">
            <img src="/images/racing-bike-real.webp" alt="Aero Speedster" />
            <h3>Aero Speedster</h3>
            <p>500W | 70mi Range | $2,499</p>
            <div className="flex-center mt-4">
              <button className="sm-button">View Details</button>
            </div>
          </div>
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
