import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

const products = [
  { id: 1, name: 'Budget Commuter', price: 899, img: '/images/folding-bike-updated.webp', alt: 'E-Bike under 1000' },
  { id: 2, name: 'Metro Glide', price: 1299, img: '/images/city-bike-real.jpg', alt: 'E-Bike under 2000' },
  { id: 3, name: 'Aero Speedster', price: 2499, img: '/images/racing-bike-real.webp', alt: 'E-Bike over 2000' },
];

export default function Price() {
  const navigate = useNavigate();
  const [minPrice, setMinPrice] = useState(500);
  const [maxPrice, setMaxPrice] = useState(5000);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/products');
  };

  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">Shop by Price</h1>

        <div className="form-container" style={{ maxWidth: '600px', marginBottom: '24px' }}>
          <h2 className="text-center">Select Your Budget</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <label htmlFor="min-price">Min Price ($)</label>
              <input
                type="number"
                id="min-price"
                value={minPrice}
                onChange={(e) => setMinPrice(parseInt(e.target.value) || 0)}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label htmlFor="max-price">Max Price ($)</label>
              <input
                type="number"
                id="max-price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value) || 0)}
              />
            </div>
            <div>
              <button type="submit" style={{ padding: '10px 24px' }}>Filter</button>
            </div>
          </form>
        </div>

        <section className="card-container">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.img} alt={product.alt} />
              <h3>{product.name}</h3>
              <p>Price: ${product.price.toLocaleString()}.00</p>
              <div className="flex-center mt-4">
                <button className="sm-button">Add to Cart</button>
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
