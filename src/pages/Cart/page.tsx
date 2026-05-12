import { useState } from 'react';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

interface CartItem {
  id: number;
  img: string;
  alt: string;
  name: string;
  price: number;
  qty: number;
}

const initialItems: CartItem[] = [
  { id: 1, img: '/images/mountain-bike-real.webp', alt: 'Peak Explorer', name: 'Peak Explorer Mountain E-Bike', price: 1899, qty: 1 },
  { id: 2, img: '/images/city-bike-real.jpg', alt: 'Metro Glide', name: 'Metro Glide City E-Bike', price: 1299, qty: 2 },
];

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>(initialItems);

  const updateQty = (id: number, qty: number) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, qty) } : item)));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 50;
  const total = subtotal + shipping;

  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">Your Shopping Cart</h1>

        <section className="w-full" style={{ maxWidth: '1000px' }}>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th style={{ minWidth: '80px', maxWidth: '120px' }}>Image</th>
                  <th style={{ minWidth: '200px', maxWidth: '300px' }}>Product Name</th>
                  <th style={{ minWidth: '80px', maxWidth: '120px' }}>Quantity</th>
                  <th style={{ minWidth: '100px', maxWidth: '150px' }}>Price</th>
                  <th style={{ minWidth: '100px', maxWidth: '150px' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={item.img}
                        alt={item.alt}
                        style={{ width: '80px', borderRadius: 'var(--radius-sm)' }}
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>
                      <input
                        type="number"
                        value={item.qty}
                        min={1}
                        style={{ width: '60px' }}
                        onChange={(e) => updateQty(item.id, parseInt(e.target.value) || 1)}
                      />
                    </td>
                    <td>${item.price.toLocaleString()}.00</td>
                    <td style={{ fontWeight: 'bold' }}>
                      ${(item.price * item.qty).toLocaleString()}.00
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card" style={{ marginTop: '24px', marginLeft: 'auto', width: '350px' }}>
            <h2>Order Summary</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString()}.00</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Shipping</span>
              <span>${shipping}.00</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '16px',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                borderTop: '1px solid var(--border-muted-color)',
                paddingTop: '8px',
              }}
            >
              <span>Total</span>
              <span>${total.toLocaleString()}.00</span>
            </div>
            <button className="w-full">Proceed to Checkout</button>
          </div>
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
