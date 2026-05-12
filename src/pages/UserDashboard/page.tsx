import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function UserDashboard() {
  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">My Account</h1>
        <p className="text-center">Welcome back! Manage your orders, bikes, and account settings here.</p>

        {/* Top Metrics */}
        <section className="card-container">
          <div className="card">
            <h3>My Rewards Points</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-primary-color)' }}>450</p>
            <div className="mt-4"><button className="sm-button">Redeem Points</button></div>
          </div>
          <div className="card">
            <h3>Account Status</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'green' }}>Active Member</p>
            <div className="mt-4"><button className="sm-button border-button">Edit Profile</button></div>
          </div>
          <div className="card">
            <h3>My Wishlist</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-accent-color)' }}>2 Items</p>
            <div className="mt-4"><button className="sm-button border-button">View Wishlist</button></div>
          </div>
          <div className="card">
            <h3>Store Credit</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-primary-color)' }}>$25.00</p>
            <div className="mt-4"><button className="sm-button border-button">Add Funds</button></div>
          </div>
        </section>

        {/* Loyalty Progress */}
        <section className="w-full" style={{ maxWidth: '1200px', marginTop: '2rem' }}>
          <h2>Loyalty Tier: <span style={{ color: 'silver' }}>Silver</span></h2>
          <div style={{ background: '#e0e0e0', borderRadius: '8px', width: '100%', height: '20px', overflow: 'hidden', marginBottom: '0.5rem' }}>
            <div style={{ background: 'var(--brand-primary-color)', width: '65%', height: '100%' }} />
          </div>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: 0 }}>
            You are 350 points away from the <strong>Gold</strong> tier! Keep riding!
          </p>
        </section>

        {/* Garage & Ride Stats */}
        <section
          className="w-full"
          style={{ maxWidth: '1200px', display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem', justifyContent: 'space-between' }}
        >
          <div style={{ flex: 1.5, minWidth: '300px' }}>
            <h2>My Garage (Registered Bikes)</h2>
            <div className="card" style={{ padding: '1.5rem', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '80px', height: '80px', background: '#f4f4f4', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                    ⛰️
                  </div>
                  <div>
                    <strong style={{ fontSize: '1.2rem' }}>Peak Explorer Mountain</strong>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>Serial: <span style={{ fontFamily: 'monospace' }}>VR-MTB-2026-8901</span></p>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'green', fontWeight: 'bold' }}>Warranty Active until Oct 2028</p>
                  </div>
                </div>
                <button className="sm-button border-button">Book Service</button>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '80px', height: '80px', background: '#e0f7fa', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', border: '2px dashed #00bcd4' }}>
                  ➕
                </div>
                <div>
                  <strong style={{ fontSize: '1.1rem', color: '#00bcd4' }}>Register New Bike</strong>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>Activate warranty &amp; tracking.</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2>My Impact Stats</h2>
            <div className="card" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem' }}>
              {[
                { icon: '🌍', label: 'CO2 Saved', value: '145 kg', color: '#4CAF50' },
                { icon: '🛣️', label: 'Distance Ridden', value: '850 miles', color: 'var(--brand-primary-color)' },
                { icon: '⏱️', label: 'Time in Saddle', value: '42 hrs', color: 'var(--brand-accent-color)' },
              ].map((stat) => (
                <div key={stat.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.1rem' }}>{stat.icon} {stat.label}</span>
                  <strong style={{ fontSize: '1.5rem', color: stat.color }}>{stat.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recommended, Support, Addresses */}
        <section
          className="w-full"
          style={{ maxWidth: '1200px', display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem', justifyContent: 'space-between' }}
        >
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2>Recommended for You</h2>
            <div className="card" style={{ padding: '1rem', height: '100%' }}>
              {[
                { icon: '🚲', name: 'City Commuter Pro', price: '$1,499', oldPrice: '$1,699' },
                { icon: '🪖', name: 'Advanced LED Helmet', price: '$89', oldPrice: null },
              ].map((item) => (
                <div key={item.name} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                  <div style={{ width: '60px', height: '60px', background: '#f4f4f4', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                    {item.icon}
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <p style={{ margin: 0, color: 'var(--brand-primary-color)', fontWeight: 'bold' }}>
                      {item.price}{' '}
                      {item.oldPrice && <span style={{ fontSize: '0.8rem', color: 'gray', textDecoration: 'line-through' }}>{item.oldPrice}</span>}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2>My Support Tickets</h2>
            <div className="card" style={{ padding: '1rem', height: '100%' }}>
              <div style={{ marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                <strong>Ticket #T-4029</strong>{' '}
                <span style={{ fontSize: '0.8rem', background: '#e0f2f1', color: '#00796b', padding: '2px 6px', borderRadius: '4px', marginLeft: '0.5rem' }}>Resolved</span>
                <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>Issue with battery charger.</p>
              </div>
              <div>
                <strong>Ticket #T-5192</strong>{' '}
                <span style={{ fontSize: '0.8rem', background: '#fff3e0', color: '#e65100', padding: '2px 6px', borderRadius: '4px', marginLeft: '0.5rem' }}>Open</span>
                <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>Inquiry about warranty extension.</p>
              </div>
              <div className="mt-4">
                <button className="sm-button border-button" style={{ width: '100%' }}>Create New Ticket</button>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2>Saved Information</h2>
            <div className="card" style={{ padding: '1rem', height: '100%' }}>
              <div style={{ marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                <h4 style={{ margin: '0 0 0.5rem 0' }}>Primary Address</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>123 Electric Ave<br />Seattle, WA 98101</p>
                <a href="#" style={{ fontSize: '0.8rem', color: 'var(--brand-primary-color)' }}>Edit Address</a>
              </div>
              <div>
                <h4 style={{ margin: '0 0 0.5rem 0' }}>Payment Method</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>Visa ending in **** 4242</p>
                <a href="#" style={{ fontSize: '0.8rem', color: 'var(--brand-primary-color)' }}>Manage Cards</a>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Orders Table */}
        <section className="w-full" style={{ maxWidth: '1200px', marginTop: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>My Recent Orders</h2>
            <a href="#" style={{ color: 'var(--brand-primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>View Order History →</a>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th style={{ minWidth: '100px' }}>Order ID</th>
                  <th style={{ minWidth: '200px' }}>Product</th>
                  <th style={{ minWidth: '100px' }}>Date</th>
                  <th style={{ minWidth: '100px' }}>Status</th>
                  <th style={{ minWidth: '100px' }}>Total</th>
                  <th style={{ minWidth: '100px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#ORD-8901</td>
                  <td>Peak Explorer Mountain E-Bike</td>
                  <td>Oct 12, 2026</td>
                  <td style={{ color: 'green', fontWeight: 'bold' }}>Shipped</td>
                  <td>$1,899.00</td>
                  <td><button className="sm-button border-button">Track</button></td>
                </tr>
                <tr>
                  <td>#ORD-8850</td>
                  <td>Safety Helmet &amp; Lock Bundle</td>
                  <td>Sep 05, 2026</td>
                  <td style={{ color: 'green', fontWeight: 'bold' }}>Delivered</td>
                  <td>$125.00</td>
                  <td><button className="sm-button border-button">Invoice</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
