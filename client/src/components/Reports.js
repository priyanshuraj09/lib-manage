import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Reports() {
  const [view, setView] = useState('books'); // 'books' or 'members'
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, [view]);

  const fetchData = async () => {
    try {
      const endpoint = view === 'books' ? 'books' : 'memberships';
      const res = await axios.get(`http://localhost:5000/api/reports/${endpoint}`);
      setData(res.data);
    } catch (err) {
      console.error("Error fetching report data");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Reports Module</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setView('books')} style={{ marginRight: '10px', fontWeight: view === 'books' ? 'bold' : 'normal' }}>
          Master List of Books
        </button>
        <button onClick={() => setView('members')} style={{ fontWeight: view === 'members' ? 'bold' : 'normal' }}>
          Master List of Memberships
        </button>
      </div>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead style={{ background: '#eee' }}>
          {view === 'books' ? (
            <tr>
              <th>Serial No</th>
              <th>Name</th>
              <th>Author</th>
              <th>Category</th>
              <th>Status</th>
            </tr>
          ) : (
            <tr>
              <th>User ID</th>
              <th>Username</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          )}
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              {view === 'books' ? (
                <>
                  <td>{item.serial_no}</td>
                  <td>{item.name}</td>
                  <td>{item.author}</td>
                  <td>{item.category}</td>
                  <td>{item.status}</td>
                </>
              ) : (
                <>
                  <td>{item.id}</td>
                  <td>{item.username}</td>
                  <td>{item.role}</td>
                  <td>{item.status}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && <p>No records found.</p>}
    </div>
  );
}