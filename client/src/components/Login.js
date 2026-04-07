import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login({ setUser }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', form);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      navigate('/dashboard');
    } catch (err) { alert("Invalid Credentials"); }
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h2>Library Management System Login</h2>
      <form onSubmit={handleLogin}>
        <input type="text" placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} required /><br/><br/>
        <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} required /><br/><br/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}