import React, { useState } from 'react';
import { subscriptionAPI } from '../services/api';
import Navbar from './Navbar';
import '../App.css';

const Subscription = () => {
  const [selectedPlan, setSelectedPlan] = useState('basic');
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      name: 'Basic',
      price: '₹499/month',
      features: ['Watch on 1 device', 'HD quality', 'Ad-free experience', 'Access to all content']
    },
    {
      name: 'Premium',
      price: '₹1499/month',
      features: ['Watch on 4 devices', '4K quality', 'Ad-free experience', 'Download content', 'Access to all content']
    }
  ];

  const handleSubscribe = async (plan) => {
    setLoading(true);
    try {
      await subscriptionAPI.upgrade(plan.toLowerCase());
      alert(`Successfully subscribed to ${plan} plan!`);
    } catch (error) {
      alert('Please login to subscribe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <Navbar />
      <div style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', marginBottom: '50px' }}>Choose Your Plan</h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', padding: '0 20px' }}>
          {plans.map((plan) => (
            <div key={plan.name} style={{
              background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
              padding: '40px',
              borderRadius: '15px',
              width: '300px',
              border: '2px solid #0f3460',
              transition: 'transform 0.3s'
            }}>
              <h2 style={{ color: '#00d9ff', marginBottom: '20px' }}>{plan.name}</h2>
              <h3 style={{ color: 'white', fontSize: '32px', marginBottom: '30px' }}>{plan.price}</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '30px' }}>
                {plan.features.map((feature, idx) => (
                  <li key={idx} style={{ color: '#ccc', padding: '10px 0', borderBottom: '1px solid #333' }}>
                    ✓ {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSubscribe(plan.name)}
                disabled={loading}
                style={{
                  background: 'linear-gradient(90deg, #0f3460 0%, #00d9ff 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '15px 40px',
                  borderRadius: '25px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                {loading ? 'Processing...' : 'Subscribe Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Subscription;
