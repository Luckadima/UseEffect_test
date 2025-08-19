import React, { useState } from 'react';

export default function MyFruits() {
  const [fruits, setFruits] = useState([]);
  const [fruitName, setFruitName] = useState('');
  const [rating, setRating] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleFruitNameChange = (event) => {
    setFruitName(event.target.value);
  };

  const handleRatingChange = (event) => {
    setRating(event.target.value);
  };

  const handleAddFruit = () => {
    if (!fruitName || !rating) {
      setErrorMessage('Please provide both fruit name and rating.');
      return;
    }

    const newFruit = {
      name: fruitName,
      rating: parseInt(rating),
    };

    setFruits([...fruits, newFruit]);
    setFruitName('');
    setRating('');
    setErrorMessage('');
  };
  return (
    <>
      <div className="fruit-List">
        <h1 style={{ textAlign: 'center' }}>
          My Favourite <br /> Fruits
        </h1>
        <input
          type="text"
          placeholder="Enter a fruit Name"
          value={fruitName}
          onChange={handleFruitNameChange}
        />
        <input
          type="number"
          placeholder="Enter"
          value={rating}
          onChange={handleRatingChange}
        />
        <br />
        <button onClick={handleAddFruit}>Add</button>
      </div>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      <h2>Added Fruits:</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>
            {fruit.name} - Rating: {fruit.rating}
          </li>
        ))}
      </ul>
    </>
  );
}
// export default MyFruits;
