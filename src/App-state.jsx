import React, { useState } from 'react';
import './style.css';

export default function App() {
  const [name, setName] = useState('');
  const [rating, setRating] = useState('0');
  const [fruits, setFruits] = useState([]);
  const [error, setError] = useState(false);

  function add() {
    setError(false);
    if (!name || !rating || +rating > 10 || +rating < 0) {
      return setError(true);
    }

    setFruits([...fruits, { name, rating }]);

    setName('');
    setRating('0');
  }

  return (
    <>
      <h1>Favourate Fruits</h1>

      <input
        type="text"
        placeholder="name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <input
        type="number"
        placeholder="rating"
        value={rating}
        onChange={(e) => {
          setRating(e.target.value);
        }}
      />

      <button onClick={add}>Add</button>

      {error && <p style={{ color: 'red' }}>Please fill all the values</p>}

      <h3>Current Fruits:</h3>
      <ul>
        {fruits.map((value, index) => (
          <li key={index}>
            {value.name} - Rating {value.rating}
          </li>
        ))}
      </ul>
    </>
  );
}
