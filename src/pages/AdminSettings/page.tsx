import { FormEvent, useState } from 'react';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

export default function AdminSettings() {
  const [storeName, setStoreName] = useState('VoltRider E-Bikes');
  const [taxRate, setTaxRate] = useState(8.5);
  const [adminEmail, setAdminEmail] = useState('admin@voltrider.com');
  const [payCard, setPayCard] = useState(true);
  const [payPaypal, setPayPaypal] = useState(true);
  const [payCrypto, setPayCrypto] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <Header />

      <main className="page">
        <h1 className="text-center">Admin Configuration</h1>
        <p className="text-center mb-4">Manage store-wide settings and administrative preferences.</p>

        <div className="form-container" style={{ maxWidth: '600px' }}>
          {saved && (
            <p style={{ color: 'green', textAlign: 'center' }}>✅ Settings saved successfully!</p>
          )}
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="store-name">Store Name</label>
              <input
                type="text"
                id="store-name"
                name="store-name"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="tax-rate">Default Tax Rate (%)</label>
              <input
                type="number"
                id="tax-rate"
                name="tax-rate"
                value={taxRate}
                step={0.1}
                onChange={(e) => setTaxRate(parseFloat(e.target.value))}
              />
            </div>
            <div>
              <label htmlFor="admin-email">Admin Notifications Email</label>
              <input
                type="email"
                id="admin-email"
                name="admin-email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
              />
            </div>

            <h3 className="mt-4">Payment Methods</h3>
            <div style={{ flexDirection: 'row', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
              <input
                type="checkbox"
                id="pay-card"
                checked={payCard}
                style={{ width: 'auto' }}
                onChange={(e) => setPayCard(e.target.checked)}
              />
              <label htmlFor="pay-card" style={{ marginBottom: 0 }}> Credit/Debit Cards</label>
            </div>
            <div style={{ flexDirection: 'row', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
              <input
                type="checkbox"
                id="pay-paypal"
                checked={payPaypal}
                style={{ width: 'auto' }}
                onChange={(e) => setPayPaypal(e.target.checked)}
              />
              <label htmlFor="pay-paypal" style={{ marginBottom: 0 }}> PayPal</label>
            </div>
            <div style={{ flexDirection: 'row', gap: '10px', alignItems: 'center' }}>
              <input
                type="checkbox"
                id="pay-crypto"
                checked={payCrypto}
                style={{ width: 'auto' }}
                onChange={(e) => setPayCrypto(e.target.checked)}
              />
              <label htmlFor="pay-crypto" style={{ marginBottom: 0 }}> Cryptocurrency</label>
            </div>

            <div className="mt-4 flex-center">
              <button type="submit" className="w-full lg-button">Save Settings</button>
            </div>
          </form>
        </div>
      </main>

      <Footer minimal />
    </>
  );
}
