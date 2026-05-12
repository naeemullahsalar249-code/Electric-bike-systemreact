import { Link } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

const categories = [
  { name: 'Mountain E-Bikes', desc: 'Built for rough terrain and steep inclines.', img: '/images/mountain-bike-real.webp', alt: 'Mountain E-Bikes' },
  { name: 'City Commuters', desc: 'Sleek design for navigating urban environments.', img: '/images/city-bike-real.jpg', alt: 'City E-Bikes' },
  { name: 'Racing E-Bikes', desc: 'High speed, aerodynamic, and incredibly lightweight.', img: '/images/racing-bike-real.webp', alt: 'Racing E-Bikes' },
  { name: 'Folding E-Bikes', desc: 'Compact and perfect for those with limited storage.', img: '/images/folding-bike-real.png', alt: 'Folding E-Bikes' },
];

export default function Categories() {
  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">Shop by Category</h1>
        <p className="text-center mb-4">Find the perfect e-bike for your lifestyle.</p>

        <section className="card-container">
          {categories.map((cat) => (
            <div className="card" key={cat.name}>
              <img src={cat.img} alt={cat.alt} />
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
              <div className="flex-center mt-4">
                <Link to="/products">Explore Collection</Link>
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
