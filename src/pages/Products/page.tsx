import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

const products = [
  { id: 1, name: 'Peak Explorer', price: '$1,899.00', img: '/images/mountain-bike-real.webp', alt: 'Peak Explorer' },
  { id: 2, name: 'Metro Glide', price: '$1,299.00', img: '/images/city-bike-real.jpg', alt: 'Metro Glide' },
  { id: 3, name: 'Aero Speedster', price: '$2,499.00', img: '/images/racing-bike-real.webp', alt: 'Aero Speedster' },
  { id: 4, name: 'City Folder X', price: '$1,099.00', img: '/images/folding-bike-real.png', alt: 'City Folder X' },
];

export default function Products() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">All E-Bikes</h1>

        <section className="card-container">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.img} alt={product.alt} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <div className="flex-center mt-4">
                <button className="sm-button" onClick={() => navigate('/cart')}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
