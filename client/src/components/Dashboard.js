import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard({ user }) {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome, {user.username}!</h1>
      <p>Role: <strong style={{ color: 'blue' }}>{user.role.toUpperCase()}</strong></p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
        <div style={{ border: '1px solid #ccc', padding: '15px' }}>
          <h3>Available Modules</h3>
          <ul>
            <li style={{ cursor: 'pointer', color: 'blue' }} onClick={() => navigate('/reports')}>View Reports</li>
            <li style={{ cursor: 'pointer', color: 'blue' }} onClick={() => navigate('/transactions')}>Issue/Return Books</li>
            {user.role === 'admin' && (
              <li style={{ cursor: 'pointer', color: 'red' }} onClick={() => navigate('/maintenance')}>System Maintenance (Admin Only)</li>
            )}
          </ul>
        </div>

        <div style={{ border: '1px solid #ccc', padding: '15px' }}>
          <h3>Product Category Codes</h3>
          <p>Science: SC(B/M)</p>
          <p>Economics: EC(B/M)</p>
          <p>Fiction: FC(B/M)</p>
        </div>
      </div>
    </div>
  );
}