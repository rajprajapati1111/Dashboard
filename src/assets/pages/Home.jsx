import React, { useEffect } from 'react';
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';

const Home = () => {
  useEffect(() => {
    // Sales Chart
    const salesCtx = document.getElementById('salesChart')?.getContext('2d');
    if (salesCtx) {
      new Chart(salesCtx, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
          datasets: [{
            label: 'Sales',
            data: [1200, 1900, 3000, 2500, 2700],
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1
          }]
        }
      });
    }

    // Category Chart
    const categoryCtx = document.getElementById('categoryChart')?.getContext('2d');
    if (categoryCtx) {
      new Chart(categoryCtx, {
        type: 'doughnut',
        data: {
          labels: ['Electronics', 'Clothing', 'Accessories'],
          datasets: [{
            data: [300, 500, 100],
            backgroundColor: [
              'rgba(54, 162, 235, 0.7)',
              'rgba(255, 206, 86, 0.7)',
              'rgba(75, 192, 192, 0.7)'
            ],
            borderWidth: 1
          }]
        }
      });
    }

    // Leaflet Map
    const map = L.map('map').setView([51.505, -0.09], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);
  }, []);

  return (
    <div>
      <Navbar />

      <div className="row mb-4">
        {[
          { icon: 'fa-dollar-sign', label: 'Revenue', value: '$45,678', color: 'primary', change: '+8%' },
          { icon: 'fa-cart-plus', label: 'Orders', value: '1,234', color: 'success', change: '+12%' },
          { icon: 'fa-users', label: 'Customers', value: '5,678', color: 'warning', change: '+15%' },
          { icon: 'fa-box-open', label: 'Products', value: '245', color: 'info', change: '32 New arrivals' }
        ].map((stat, i) => (
          <div className="col-md-3 mb-3" key={i}>
            <div className={`card stat-card bg-${stat.color} ${stat.color === 'warning' ? 'text-dark' : 'text-white'}`}>
              <div className="card-body">
                <h5><i className={`fas ${stat.icon} me-2`}></i>{stat.label}</h5>
                <h2>{stat.value}</h2>
                <p className="mb-0">{stat.change}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="container-fluid mt-5">
        <div className="row">
          <div className="col-md-6">
            <h3 className="mb-4">Best Selling Products</h3>
            <div className="row row-cols-1 row-cols-md-2 g-4">
              {[
                {
                  img: 'https://www.pngall.com/wp-content/uploads/4/Wireless-Headphone-PNG-HD-Quality.png',
                  title: 'Wireless Headphones',
                  price: '$29.99'
                },
                {
                  img: 'https://img.freepik.com/premium-photo/smartwatch-screen-mockup-psd-digital-device_53876-1020745.jpg?semt=ais_hybrid&w=740',
                  title: 'Smartwatch',
                  price: '$49.99'
                }
              ].map((product, i) => (
                <div className="col" key={i}>
                  <div className="card">
                    <img src={product.img} className="card-img-top" alt={product.title} />
                    <div className="card-body">
                      <h5 className="card-title">{product.title}</h5>
                      <p className="card-text">{product.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

<div className="col-md-6">
  <h3 className="mb-4">Top Sellers</h3>
  <ul className="list-group">
    {[
      {
        name: 'Alice Johnson',
        sales: 120,
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        rating: 4.5,
        badge: 'Top Performer'
      },
      {
        name: 'John Smith',
        sales: 95,
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        rating: 4.2,
        badge: 'Consistent'
      },
      {
        name: 'Emma Davis',
        sales: 80,
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        rating: 4.0,
        badge: 'Rising Star'
      },
      {
        name: 'Emma Davis',
        sales: 80,
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        rating: 4.0,
        badge: 'Rising Star'
      },
      {
        name: 'Emma Davis',
        sales: 80,
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        rating: 4.0,
        badge: 'Rising Star'
      },
      {
        name: 'Emma Davis',
        sales: 80,
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        rating: 4.0,
        badge: 'Rising Star'
      }
    
    ].map((seller, index) => (
      <li className="list-group-item d-flex align-items-center justify-content-between" key={index}>
        <div className="d-flex align-items-center">
          <img src={seller.avatar} alt={seller.name} className="rounded-circle me-3" style={{ width: 50, height: 50 }} />
          <div>
            <h6 className="mb-0">{seller.name}</h6>
            <small className="text-muted">{seller.badge}</small>
          </div>
        </div>
        <div className="text-end">
          <span className="badge bg-primary">{seller.sales} Sales</span><br />
          <small>
            {'⭐'.repeat(Math.floor(seller.rating))}{seller.rating % 1 >= 0.5 ? '½' : ''}
          </small>
        </div>
      </li>
    ))}
  </ul>
</div>

        </div>
      </div>

      <div className="row my-5">
        <div className="col-md-8 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Sales Chart</h5>
            </div>
            <div className="card-body">
              <canvas id="salesChart"></canvas>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Product Categories</h5>
            </div>
            <div className="card-body">
              <canvas id="categoryChart"></canvas>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Recent Orders Map</h5>
            </div>
            <div className="card-body">
              <div id="map" style={{ height: '300px' }}></div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">New Products</h5>
            </div>
            <div className="card-body">
              {[{
                title: 'Wireless Headphones',
                price: '$199.99',
                status: 'In Stock',
                badge: 'success',
                img: 'https://www.pngall.com/wp-content/uploads/4/Wireless-Headphone-PNG-HD-Quality.png'
              },
              {
                title: 'Smart Watch',
                price: '$299.99',
                status: 'Low Stock',
                badge: 'warning',
                img: 'https://img.freepik.com/premium-photo/smartwatch-screen-mockup-psd-digital-device_53876-1020745.jpg?semt=ais_hybrid&w=740'
              },
            ].map((product, i) => (
                <div className="card product-card mb-3" key={i}>
                  <img src={product.img} className="card-img-top product-img" alt={product.title} />
                  <div className="card-body">
                    <h6 className="card-title">{product.title}</h6>
                    <p className="card-text">
                      {product.price}
                      <span className={`badge bg-${product.badge} float-end`}>{product.status}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Home;
