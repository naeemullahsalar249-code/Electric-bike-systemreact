import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function Dashboard() {
  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">Admin Dashboard</h1>
        <p className="text-center">Manage your store's performance, orders, and inventory.</p>

        {/* Quick Actions */}
        <section
          className="w-full"
          style={{ maxWidth: '1200px', marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button className="sm-button">➕ Add New Product</button>
          <button className="sm-button border-button">📊 Generate Sales Report</button>
          <button className="sm-button border-button">📧 Send Newsletter</button>
          <button className="sm-button border-button">⚙️ Store Settings</button>
          <button className="sm-button border-button">👥 Manage Users</button>
        </section>

        {/* Key Metrics */}
        <section className="card-container">
          <div className="card">
            <h3>Total Revenue</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-primary-color)' }}>$45,230</p>
            <p style={{ fontSize: '0.9rem', color: 'green' }}>▲ +12% from last month</p>
          </div>
          <div className="card">
            <h3>Active Orders</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-accent-color)' }}>12</p>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>4 pending shipment</p>
          </div>
          <div className="card">
            <h3>Total Customers</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-primary-color)' }}>1,284</p>
            <p style={{ fontSize: '0.9rem', color: 'green' }}>▲ +35 new this week</p>
          </div>
          <div className="card">
            <h3>Inventory Alerts</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'red' }}>3 Models</p>
            <div className="mt-4">
              <button className="sm-button border-button" style={{ width: '100%' }}>Restock</button>
            </div>
          </div>
        </section>

        {/* Middle Row: Analytics & Activity Feed */}
        <section
          className="w-full"
          style={{ maxWidth: '1200px', display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem', justifyContent: 'space-between' }}
        >
          {/* Revenue Breakdown */}
          <div style={{ flex: 1.5, minWidth: '300px' }}>
            <h2>Revenue by Category</h2>
            <div className="card" style={{ padding: '1.5rem', height: '100%' }}>
              {[
                { label: 'Mountain E-Bikes', amount: '$22,500', pct: '65%', color: 'var(--brand-primary-color)' },
                { label: 'City Commuters', amount: '$15,200', pct: '45%', color: 'var(--brand-accent-color)' },
                { label: 'Racing E-Bikes', amount: '$5,800', pct: '20%', color: '#2196F3' },
                { label: 'Accessories & Parts', amount: '$1,730', pct: '8%', color: '#FF9800' },
              ].map((row) => (
                <div key={row.label} style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <span>{row.label}</span>
                    <strong>{row.amount}</strong>
                  </div>
                  <div style={{ background: '#e0e0e0', borderRadius: '4px', width: '100%', height: '15px' }}>
                    <div style={{ background: row.color, width: row.pct, height: '100%', borderRadius: '4px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2>Recent Activity</h2>
            <div className="card" style={{ padding: '1.5rem', height: '100%', overflowY: 'auto', maxHeight: '300px' }}>
              {[
                { icon: '🛒', color: 'var(--brand-primary-color)', text: <><strong>Jane Doe</strong> purchased Peak Explorer Mountain.</>, time: '10 minutes ago' },
                { icon: '👤', color: '#4CAF50', text: <>New user <strong>Michael B.</strong> registered.</>, time: '1 hour ago' },
                { icon: '⭐', color: '#FF9800', text: <><strong>Sarah W.</strong> left a 4-star review.</>, time: '3 hours ago' },
                { icon: '⚠️', color: '#F44336', text: <>Stock low: <strong>Advanced LED Helmet</strong>.</>, time: '5 hours ago' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ color: item.color, fontSize: '1.2rem' }}>{item.icon}</div>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{item.text}</p>
                    <span style={{ fontSize: '0.75rem', color: 'gray' }}>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lower Row: Top Products & Support */}
        <section
          className="w-full"
          style={{ maxWidth: '1200px', display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem', justifyContent: 'space-between' }}
        >
          {/* Top Selling Products */}
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2>Top Selling E-Bikes</h2>
            <div className="card" style={{ padding: '1rem', height: '100%' }}>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                {[
                  { medal: '🥇', name: 'Peak Explorer Mountain', units: '45 units' },
                  { medal: '🥈', name: 'Metro Glide City E-Bike', units: '32 units' },
                  { medal: '🥉', name: 'Aero Speedster Racing', units: '28 units' },
                  { medal: '⭐', name: 'Off-Road Beast Pro', units: '15 units' },
                ].map((item) => (
                  <li
                    key={item.name}
                    style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #ddd' }}
                  >
                    <span>{item.medal} {item.name}</span>
                    <strong style={{ color: 'green' }}>{item.units}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Support Messages */}
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2>Support Messages</h2>
            <div className="card" style={{ padding: '1rem', height: '100%' }}>
              {[
                { name: 'Jane Doe', time: '2 hours ago', msg: 'Question about battery range for Peak Explorer...' },
                { name: 'Mark Smith', time: '5 hours ago', msg: 'Need to change shipping address on my order.' },
              ].map((ticket) => (
                <div key={ticket.name} style={{ marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                  <strong>{ticket.name}</strong>{' '}
                  <span style={{ fontSize: '0.8rem', color: 'gray' }}>({ticket.time})</span>
                  <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>{ticket.msg}</p>
                  <a href="#" style={{ fontSize: '0.8rem', color: 'var(--brand-primary-color)' }}>Reply</a>
                  {' | '}
                  <a href="#" style={{ fontSize: '0.8rem', color: 'red' }}>Dismiss</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Orders Table */}
        <section className="w-full" style={{ maxWidth: '1200px', marginTop: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Recent Orders</h2>
            <a href="#" style={{ color: 'var(--brand-primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>
              View All Orders →
            </a>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th style={{ minWidth: '100px' }}>Order ID</th>
                  <th style={{ minWidth: '150px' }}>Customer Name</th>
                  <th style={{ minWidth: '200px' }}>Product</th>
                  <th style={{ minWidth: '100px' }}>Status</th>
                  <th style={{ minWidth: '100px' }}>Total</th>
                  <th style={{ minWidth: '100px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: '#ORD-8901', customer: 'Jane Doe', product: 'Peak Explorer Mountain E-Bike', status: 'Shipped', statusColor: 'green', total: '$1,899.00' },
                  { id: '#ORD-8902', customer: 'John Smith', product: 'Aero Speedster Racing E-Bike', status: 'Processing', statusColor: 'orange', total: '$2,499.00' },
                  { id: '#ORD-8903', customer: 'Emily Chen', product: 'Metro Glide City E-Bike', status: 'Processing', statusColor: 'orange', total: '$1,299.00' },
                  { id: '#ORD-8904', customer: 'Michael Brown', product: 'Peak Explorer Mountain E-Bike', status: 'Cancelled', statusColor: 'red', total: '$1,899.00' },
                ].map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.product}</td>
                    <td style={{ color: order.statusColor, fontWeight: 'bold' }}>{order.status}</td>
                    <td>{order.total}</td>
                    <td><button className="sm-button border-button">Manage</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer minimal />
    </>
  );
}
