import React, { useState } from 'react';
import '../styles/HomeMain.css';
const books = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self Help',
    price: 399,
    image: 'https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg',
  },
  {
    id: 2,
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki',
    category: 'Finance',
    price: 299,
    image: 'https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg',
  },
  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Programming',
    price: 550,
    image: 'https://m.media-amazon.com/images/I/41xShlnTZTL.jpg',
  },
  {
    id: 4,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    price: 249,
    image: 'https://m.media-amazon.com/images/I/51Z0nLAfLmL.jpg',
  },
  {
    id: 5,
    title: 'The Lean Startup',
    author: 'Eric Ries',
    category: 'Business',
    price: 459,
    image: 'https://m.media-amazon.com/images/I/81-QB7nDh4L.jpg',
  },
  {
    id: 6,
    title: 'You Can Win',
    author: 'Shiv Khera',
    category: 'Self Help',
    price: 199,
    image: 'https://m.media-amazon.com/images/I/61QxY3Qd6pL.jpg',
  },
  {
    id: 7,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    price: 320,
    image: 'https://m.media-amazon.com/images/I/71g2ednj0JL.jpg',
  },
  {
    id: 8,
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford',
    category: 'Programming',
    price: 475,
    image: 'https://m.media-amazon.com/images/I/51gdVAEfPUL.jpg',
  },
  {
    id: 9,
    title: 'Zero to One',
    author: 'Peter Thiel',
    category: 'Business',
    price: 499,
    image: 'https://m.media-amazon.com/images/I/71m-MxdJ2WL.jpg',
  },
  {
    id: 10,
    title: 'Think and Grow Rich',
    author: 'Napoleon Hill',
    category: 'Self Help',
    price: 189,
    image: 'https://m.media-amazon.com/images/I/61HSMrB1zJL.jpg',
  },
  {
    id: 11,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'Fiction',
    price: 399,
    image: 'https://m.media-amazon.com/images/I/81aY1lxk+XL.jpg',
  },
  {
    id: 12,
    title: 'Python Crash Course',
    author: 'Eric Matthes',
    category: 'Programming',
    price: 630,
    image: 'https://m.media-amazon.com/images/I/91b7dy3-3uL.jpg',
  },
];

const categories = ['All', 'Self Help', 'Finance', 'Programming', 'Fiction', 'Business'];

const HomeMain=() => {
      const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBooks =
    selectedCategory === 'All'
      ? books
      : books.filter((book) => book.category === selectedCategory);
return (
<>
      <main className="landing-main">
        <aside className="sidebar">
          <h3>Categories</h3>
          <ul>
            {categories.map((cat) => (
              <li
                key={cat}
                className={selectedCategory === cat ? 'active' : ''}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </aside>

        <section className="book-section">
          <h2>{selectedCategory} Books</h2>
          <div className="book-grid">
            {filteredBooks.map((book) => (
              <div className="book-card" key={book.id}>
                <img src={book.image} alt={book.title} className="book-image" />
                <h4>{book.title}</h4>
                <p className="author">By {book.author}</p>
                <p className="price">₹{book.price}</p>
                <button className="view-btn">View More</button>
              </div>
            ))}
          </div>
        </section>
      </main>
</>

);
};


export default HomeMain;
