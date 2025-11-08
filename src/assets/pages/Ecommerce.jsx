import React from 'react';
import Footer from '../component/Footer';
import Navbar from '../component/Navbar';

const Ecommerce = () => {
  const metrics = [
    { id: 1, label: 'Total Sales', value: '$254,320', icon: 'bi-bag-check-fill', color: 'primary' },
    { id: 2, label: 'Orders', value: '4,820', icon: 'bi-basket-fill', color: 'success' },
    { id: 3, label: 'Customers', value: '3,450', icon: 'bi-people-fill', color: 'warning' },
    { id: 4, label: 'Revenue', value: '$198,750', icon: 'bi-currency-dollar', color: 'danger' },
  ];

  const recentOrders = [
    { id: 1, date: '2024-06-10', orderId: '#1001', customer: 'John Doe', amount: 120.5, status: 'Completed' },
    { id: 2, date: '2024-06-11', orderId: '#1002', customer: 'Jane Smith', amount: 98.99, status: 'Processing' },
    { id: 3, date: '2024-06-12', orderId: '#1003', customer: 'Alice Johnson', amount: 150.0, status: 'Completed' },
    { id: 4, date: '2024-06-13', orderId: '#1004', customer: 'Bob Brown', amount: 75.49, status: 'Cancelled' },
    { id: 5, date: '2024-06-14', orderId: '#1005', customer: 'Emily Davis', amount: 220.0, status: 'Completed' },
  ];

  return (
    <>
    <Navbar/>
    <div className="container-fluid p-4" style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h1 className="mb-4 text-primary">Ecommerce  Dashboard</h1>

      <div className="row g-4 mb-5">
        {metrics.map(({ id, label, value, icon, color }) => (
          <div key={id} className="col-sm-6 col-md-3">
            <div className={`card text-white bg-${color} shadow-sm h-100`}>
              <div className="card-body d-flex align-items-center">
                <i className={`bi ${icon} fs-1 me-3`}></i>
                <div>
                  <h5 className="card-title">{label}</h5>
                  <h3 className="card-text">{value}</h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mb-5">
        <div className="col-lg-7">
          <div className="card shadow-sm">
            <div className="card-header bg-white">
              <h5 className="mb-0">Sales Trend</h5>
            </div>
            <div className="card-body" style={{ height: '320px' }}>
              {/* Chart Placeholder */}
              <svg width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="none" style={{ backgroundColor: '#f0f2f5', borderRadius: 8 }}>
                <polyline
                  fill="none"
                  stroke="#0d6efd"
                  strokeWidth="2"
                  points="0,35 15,28 30,25 45,20 60,18 75,15 90,12 100,10"
                />
              </svg>
              <small className="text-muted mt-2 d-block">Chart placeholder - integrate chart library for real data.</small>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-header bg-white">
              <h5 className="mb-0">Recent Orders</h5>
            </div>
            <div className="card-body p-0" style={{ maxHeight: '320px', overflowY: 'auto' }}>
              <table className="table table-striped table-hover mb-0">
                <thead className="table-light sticky-top">
                  <tr>
                    <th>Date</th>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(({ id, date, orderId, customer, amount, status }) => (
                    <tr key={id}>
                      <td>{date}</td>
                      <td>{orderId}</td>
                      <td>{customer}</td>
                      <td>${amount.toFixed(2)}</td>
                      <td>
                        <span
                          className={
                            status === 'Completed'
                              ? 'badge bg-success'
                              : status === 'Processing'
                              ? 'badge bg-warning text-dark'
                              : 'badge bg-danger'
                          }
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default Ecommerce;


