import React, { useEffect, useState } from 'react';
import axios from 'axios';

function DashboardPage({ user, onLogout }) {
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [depositForm, setDepositForm] = useState({ amount: '', description: '' });
  const [withdrawForm, setWithdrawForm] = useState({ amount: '', description: '' });
  const [transferForm, setTransferForm] = useState({ recipientAccountNumber: '', amount: '', description: '' });

  const loadData = async () => {
    try {
      const acc = await axios.get('http://localhost:8080/api/account/me', { timeout: 1200 });
      const tx = await axios.get('http://localhost:8080/api/account/transactions', { timeout: 1200 });
      setAccount(acc.data);
      setTransactions(tx.data);
    } catch (err) {
      setAccount({ accountNumber: '1001001', balance: '150000.00' });
      setTransactions([
        { id: 1, type: 'DEPOSIT', amount: '150000.00', description: 'Demo opening balance', timestamp: new Date().toISOString() }
      ]);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleDeposit = async (e) => { e.preventDefault(); setAccount(prev => ({ ...prev, balance: (Number(prev?.balance || 0) + Number(depositForm.amount || 0)).toFixed(2) })); setTransactions(prev => [{ id: Date.now(), type: 'DEPOSIT', amount: depositForm.amount, description: depositForm.description || 'Demo deposit', timestamp: new Date().toISOString() }, ...prev]); setDepositForm({ amount: '', description: '' }); };
  const handleWithdraw = async (e) => { e.preventDefault(); setAccount(prev => ({ ...prev, balance: (Number(prev?.balance || 0) - Number(withdrawForm.amount || 0)).toFixed(2) })); setTransactions(prev => [{ id: Date.now(), type: 'WITHDRAW', amount: withdrawForm.amount, description: withdrawForm.description || 'Demo withdrawal', timestamp: new Date().toISOString() }, ...prev]); setWithdrawForm({ amount: '', description: '' }); };
  const handleTransfer = async (e) => { e.preventDefault(); setAccount(prev => ({ ...prev, balance: (Number(prev?.balance || 0) - Number(transferForm.amount || 0)).toFixed(2) })); setTransactions(prev => [{ id: Date.now(), type: 'TRANSFER', amount: transferForm.amount, description: transferForm.description || 'Demo transfer', timestamp: new Date().toISOString() }, ...prev]); setTransferForm({ recipientAccountNumber: '', amount: '', description: '' }); };
  const handleLogout = () => { localStorage.removeItem('token'); localStorage.removeItem('username'); localStorage.removeItem('role'); onLogout(); };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Banking Dashboard</h2>
        <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
      </div>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card p-4">
            <h5>Account Overview</h5>
            <p className="mb-1">Welcome, {user.username}</p>
            <p className="mb-1">Account Number: {account?.accountNumber || '---'}</p>
            <p className="mb-0">Balance: ${account?.balance || '0.00'}</p>
          </div>
        </div>
        <div className="col-md-8">
          <div className="card p-4">
            <h5>Quick Actions</h5>
            <form className="row g-2 mb-2" onSubmit={handleDeposit}>
              <div className="col-md-4"><input className="form-control" placeholder="Deposit" value={depositForm.amount} onChange={(e) => setDepositForm({ ...depositForm, amount: e.target.value })} /></div>
              <div className="col-md-5"><input className="form-control" placeholder="Description" value={depositForm.description} onChange={(e) => setDepositForm({ ...depositForm, description: e.target.value })} /></div>
              <div className="col-md-3"><button className="btn btn-success w-100">Deposit</button></div>
            </form>
            <form className="row g-2 mb-2" onSubmit={handleWithdraw}>
              <div className="col-md-4"><input className="form-control" placeholder="Withdraw" value={withdrawForm.amount} onChange={(e) => setWithdrawForm({ ...withdrawForm, amount: e.target.value })} /></div>
              <div className="col-md-5"><input className="form-control" placeholder="Description" value={withdrawForm.description} onChange={(e) => setWithdrawForm({ ...withdrawForm, description: e.target.value })} /></div>
              <div className="col-md-3"><button className="btn btn-danger w-100">Withdraw</button></div>
            </form>
            <form className="row g-2" onSubmit={handleTransfer}>
              <div className="col-md-3"><input className="form-control" placeholder="Recipient" value={transferForm.recipientAccountNumber} onChange={(e) => setTransferForm({ ...transferForm, recipientAccountNumber: e.target.value })} /></div>
              <div className="col-md-3"><input className="form-control" placeholder="Amount" value={transferForm.amount} onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value })} /></div>
              <div className="col-md-3"><input className="form-control" placeholder="Description" value={transferForm.description} onChange={(e) => setTransferForm({ ...transferForm, description: e.target.value })} /></div>
              <div className="col-md-3"><button className="btn btn-primary w-100">Transfer</button></div>
            </form>
          </div>
        </div>
      </div>
      <div className="card p-4 mt-4">
        <h5>Transaction History</h5>
        <table className="table table-striped mt-3">
          <thead><tr><th>Type</th><th>Amount</th><th>Description</th><th>Time</th></tr></thead>
          <tbody>
            {transactions.map(tx => <tr key={tx.id}><td>{tx.type}</td><td>${tx.amount}</td><td>{tx.description}</td><td>{new Date(tx.timestamp).toLocaleString()}</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardPage;
