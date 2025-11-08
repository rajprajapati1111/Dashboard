import React from 'react';
import Footer from '../component/Footer';
import Navbar from '../component/Navbar';

const Analytics = () => {
  const metrics = [
    { id: 1, label: 'Users', value: '14,532', icon: 'bi-people-fill', color: 'primary' },
    { id: 2, label: 'Orders', value: '9,847', icon: 'bi-basket-fill', color: 'success' },
    { id: 3, label: 'Revenue', value: '$124,895', icon: 'bi-currency-dollar', color: 'warning' },
    { id: 4, label: 'Returns', value: '234', icon: 'bi-arrow-counterclockwise', color: 'danger' },
  ];

  const recentStats = [
    { id: 1, day: '2024-06-01', users: 320, orders: 210, revenue: 3400, returns: 10 },
    { id: 2, day: '2024-06-02', users: 410, orders: 250, revenue: 4200, returns: 8 },
    { id: 3, day: '2024-06-03', users: 380, orders: 200, revenue: 3900, returns: 12 },
    { id: 4, day: '2024-06-04', users: 450, orders: 280, revenue: 4800, returns: 9 },
    { id: 5, day: '2024-06-05', users: 520, orders: 300, revenue: 5300, returns: 7 },
  ];

  return (
    <>
    <Navbar/>
    <div className="container-fluid p-4" style={{fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"}}>
      <h1 className="mb-4 text-primary">OrderMap Dashboard</h1>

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
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header bg-white">
              <h5 className="mb-0">User & Order Trends</h5>
            </div>
            <div className="card-body" style={{ height: '320px' }}>
              {/* Chart Placeholder: Replace with Chart.js or other library */}
              <svg width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="none" style={{ backgroundColor: '#f0f2f5', borderRadius: 8 }}>
                <polyline
                  fill="none"
                  stroke="#0d6efd"
                  strokeWidth="2"
                  points="0,35 15,28 30,25 45,20 60,15 75,13 90,10 100,8"
                />
                <polyline
                  fill="none"
                  stroke="#198754"
                  strokeWidth="2"
                  points="0,33 15,30 30,27 45,23 60,18 75,15 90,12 100,10"
                />
              </svg>
              <small className="text-muted mt-2 d-block">Chart placeholders - integrate a charting library for dynamic data visualization.</small>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-header bg-white">
              <h5 className="mb-0">Recent Statistics</h5>
            </div>
            <div className="card-body p-0" style={{ maxHeight: '320px', overflowY: 'auto' }}>
              <table className="table table-striped table-hover mb-0">
                <thead className="table-light sticky-top">
                  <tr>
                    <th>Date</th>
                    <th>Users</th>
                    <th>Orders</th>
                    <th>Revenue</th>
                    <th>Returns</th>
                  </tr>
                </thead>
                <tbody>
                  {recentStats.map(({ id, day, users, orders, revenue, returns }) => (
                    <tr key={id}>
                      <td>{day}</td>
                      <td>{users}</td>
                      <td>{orders}</td>
                      <td>${revenue.toLocaleString()}</td>
                      <td>{returns}</td>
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

export default Analytics;

