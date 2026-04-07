import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

// --- COMPONENTS ---

const Login = ({ setUser }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', form);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    } catch (err) { alert("Invalid credentials!"); }
  };
  return (
    <div className="container" style={{maxWidth: '400px', marginTop: '100px'}}>
      <h2>LMS Login</h2>
      <form onSubmit={login}>
        <input type="text" placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} required />
        <input type="password" placeholder="Password (Instruction #7)" onChange={e => setForm({...form, password: e.target.value})} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

const Dashboard = ({ user }) => (
  <div className="container">
    <h1>Welcome, {user.username}</h1>
    <p>Status: <strong>Active</strong> | Role: <strong>{user.role.toUpperCase()}</strong></p>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
      <div style={{border: '1px solid #eee', padding: '15px'}}>
        <h3>Category Codes</h3>
        <ul><li>Science: SC</li><li>Economics: EC</li><li>Fiction: FC</li></ul>
      </div>
      <div style={{border: '1px solid #eee', padding: '15px'}}>
        <h3>Quick Rules</h3>
        <ul><li>Books return in 15 days</li><li>Admin only Maintenance</li></ul>
      </div>
    </div>
  </div>
);

const Maintenance = () => {
  const [data, setData] = useState({ type: 'Book', name: '', author: '', category: 'Science' });
  const addItem = async () => {
    if(!data.name || !data.author) return alert("All fields mandatory!");
    const res = await axios.post('http://localhost:5000/api/add-item', data);
    alert("Added! Serial No: " + res.data.serial_no);
  };
  return (
    <div className="container">
      <h2>Add Book/Movie (Admin Only)</h2>
      <select onChange={e => setData({...data, type: e.target.value})}>
        <option value="Book">Book</option><option value="Movie">Movie</option>
      </select>
      <input placeholder="Name" onChange={e => setData({...data, name: e.target.value})} />
      <input placeholder="Author" onChange={e => setData({...data, author: e.target.value})} />
      <select onChange={e => setData({...data, category: e.target.value})}>
        <option value="Science">Science</option>
        <option value="Economics">Economics</option>
        <option value="Fiction">Fiction</option>
      </select>
      <button onClick={addItem}>Add Item</button>
    </div>
  );
};

const Transactions = () => {
  const [form, setForm] = useState({ name: '', author: '', issueDate: '' });
  const issue = async () => {
    const res = await axios.post('http://localhost:5000/api/issue', form);
    alert("Issued! Must return by: " + res.data.returnDate);
  };
  return (
    <div className="container">
      <h2>Issue Book</h2>
      <input placeholder="Book Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Author" onChange={e => setForm({...form, author: e.target.value})} />
      <input type="date" onChange={e => setForm({...form, issueDate: e.target.value})} />
      <button onClick={issue}>Confirm Issue</button>
    </div>
  );
};

const Reports = () => {
  const [books, setBooks] = useState([]);
  useEffect(() => { axios.get('http://localhost:5000/api/reports/books').then(r => setBooks(r.data)); }, []);
  return (
    <div className="container">
      <h2>Master List of Books</h2>
      <table>
        <thead><tr><th>Serial</th><th>Name</th><th>Author</th><th>Category</th><th>Status</th></tr></thead>
        <tbody>{books.map(b => (
          <tr key={b.id}><td>{b.serial_no}</td><td>{b.name}</td><td>{b.author}</td><td>{b.category}</td><td>{b.status}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
};

// --- MAIN APP ---

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const logout = () => { localStorage.clear(); setUser(null); };

  return (
    <Router>
      {user && (
        <div className="navbar">
          <Link to="/">Home</Link>
          {user.role === 'admin' && <Link to="/maintenance">Maintenance</Link>}
          <Link to="/transactions">Transactions</Link>
          <Link to="/reports">Reports</Link>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      )}
      <Routes>
        <Route path="/" element={user ? <Dashboard user={user} /> : <Login setUser={setUser} />} />
        <Route path="/maintenance" element={user?.role === 'admin' ? <Maintenance /> : <Navigate to="/" />} />
        <Route path="/transactions" element={user ? <Transactions /> : <Navigate to="/" />} />
        <Route path="/reports" element={user ? <Reports /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;