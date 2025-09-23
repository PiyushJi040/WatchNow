import React, { useState } from 'react';
import Web3 from 'web3';
import './Login.css';

const Login = () => {
  const [account, setAccount] = useState('');
  const [loading, setLoading] = useState(false);

  const connectWallet = async () => {
    if (window.ethereum) {
      setLoading(true);
      const web3 = new Web3(window.ethereum);
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await web3.eth.getAccounts();
        setAccount(accounts[0]);
        localStorage.setItem('walletAddress', accounts[0]);
        // Navigate to home or send to backend
        window.location.href = '/';
      } catch (error) {
        console.error(error);
        alert('Failed to connect wallet');
      }
      setLoading(false);
    } else {
      alert('MetaMask not installed. Please install MetaMask to continue.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Connect Your Wallet</h1>
        <p>Use MetaMask to authenticate and access the Hotstar Clone</p>
        <button onClick={connectWallet} disabled={loading}>
          {loading ? 'Connecting...' : 'Connect MetaMask'}
        </button>
        {account && <p className="account">Connected: {account}</p>}
      </div>
    </div>
  );
};

export default Login;
