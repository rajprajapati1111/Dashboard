import React, { useState, useEffect } from 'react';
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';

const PRODUCTS = [
  {
    id: 1,
    title: 'Wireless Headphones',
    price: 99.99,
    image:
      'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    title: 'Smartwatch Pro',
    price: 199.99,
    image:
      'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    title: 'Vintage Camera',
    price: 249.99,
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    title: 'Gaming Laptop',
    price: 1299.99,
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 5,
    title: 'Bluetooth Speaker',
    price: 59.99,
    image:
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 6,
    title: 'Electric Guitar',
    price: 499.99,
    image:
      'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 7,
    title: 'Fitness Tracker',
    price: 89.99,
    image:
      'https://images.unsplash.com/photo-1556741533-f6acd647d2fb?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 8,
    title: '4K Drone',
    price: 899.99,
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 9,
    title: 'Mechanical Keyboard',
    price: 129.99,
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 10,
    title: 'LED Desk Lamp',
    price: 39.99,
    image:
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=400&q=80',
  },
];

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <>
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex align-items-stretch">
      <div className="card shadow-sm w-100 rounded-4" style={{transition: 'transform 0.3s ease, box-shadow 0.3s ease', cursor: 'pointer'}}>
        <img
          src={product.image}
          alt={product.title}
          className="card-img-top rounded-top-4"
          loading="lazy"
          style={{ height: '180px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.title}</h5>
          <p className="fw-bold text-primary fs-5 mt-auto mb-3">${product.price.toFixed(2)}</p>
          <button
            className="btn btn-primary w-100"
            onClick={() => onAddToCart(product.id)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
    
    </>
  );
};
 
export default function ProductDashboard() {
  const [products, setProducts] = useState(PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const filtered = PRODUCTS.filter((p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setProducts(filtered);
  }, [searchTerm]);

  function handleAddToCart(productId) {
    alert('Added product ID ' + productId + ' to cart!');
  }

  return (
        <>
        <Navbar/>
    <div className="container py-4" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <header className="d-flex flex-column flex-md-row align-items-center justify-content-between mb-4">
        <h1 className="text-primary fw-bold mb-3 mb-md-0" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Dashboard Products
        </h1>
        <input
          type="search"
          className="form-control w-100 w-md-auto"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search products"
          style={{ maxWidth: '400px' }}
        />
      </header>

      {products.length === 0 ? (
        <div className="text-center text-muted py-5 fs-5">
          No products found.
        </div>
      ) : (
        <div className="row" >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
    <Footer/>
    </>
  );
}

