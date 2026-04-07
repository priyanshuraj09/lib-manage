import React, { useState } from 'react';
import axios from 'axios';

export default function Transactions() {
  const [issueData, setIssueData] = useState({ name: '', author: '', serial: '', issueDate: '' });

  const handleIssue = async () => {
    if(!issueData.name || !issueData.issueDate) return alert("Fill mandatory fields");
    const res = await axios.post('http://localhost:5000/api/issue', issueData);
    alert(`Book Issued! Expected Return Date: ${res.data.returnDate}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Transactions - Book Issue</h2>
      <input placeholder="Book Name" onChange={e => setIssueData({...issueData, name: e.target.value})} /><br/><br/>
      <input placeholder="Author" onChange={e => setIssueData({...issueData, author: e.target.value})} /><br/><br/>
      <label>Issue Date: </label>
      <input type="date" onChange={e => setIssueData({...issueData, issueDate: e.target.value})} /><br/><br/>
      <button onClick={handleIssue}>Issue Book</button>
    </div>
  );
}