import { useState } from 'react';
import axios from 'axios';

export default function Maintenance() {
  const [book, setBook] = useState({ type: 'Book', name: '', author: '', category: 'Science' });

  const submitBook = async () => {
    if(!book.name || !book.author) return alert("All fields mandatory (Instruction #19)");
    const res = await axios.post('http://localhost:5000/api/add-item', book);
    alert(`Success! Generated Serial: ${res.data.serial}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Maintenance - Add Book/Movie</h3>
      <select onChange={e => setBook({...book, type: e.target.value})}>
        <option value="Book">Book</option>
        <option value="Movie">Movie</option>
      </select>
      <input placeholder="Name" onChange={e => setBook({...book, name: e.target.value})} />
      <input placeholder="Author" onChange={e => setBook({...book, author: e.target.value})} />
      <select onChange={e => setBook({...book, category: e.target.value})}>
        <option value="Science">Science</option>
        <option value="Economics">Economics</option>
        <option value="Fiction">Fiction</option>
      </select>
      <button onClick={submitBook}>Confirm</button>
    </div>
  );
}