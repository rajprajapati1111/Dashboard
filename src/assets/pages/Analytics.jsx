import React from 'react';
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';

const Analytics = () => {
  // Sample data for summary cards
  const metrics = [
    { id: 1, label: 'Users', value: '12,345', icon: 'bi-people-fill', color: 'primary' },
    { id: 2, label: 'Sales', value: '$67,890', icon: 'bi-cart-fill', color: 'success' },
    { id: 3, label: 'Sessions', value: '23,456', icon: 'bi-bar-chart-fill', color: 'warning' },
    { id: 4, label: 'Bounce Rate', value: '34%', icon: 'bi-arrow-counterclockwise', color: 'danger' },
  ];

  // Sample recent data for table
  const recentData = [
    { id: 1, date: '2024-06-01', users: 345, sales: 120, sessions: 780, bounceRate: '32%' },
    { id: 2, date: '2024-06-02', users: 410, sales: 160, sessions: 900, bounceRate: '28%' },
    { id: 3, date: '2024-06-03', users: 380, sales: 140, sessions: 840, bounceRate: '30%' },
    { id: 4, date: '2024-06-04', users: 420, sales: 180, sessions: 900, bounceRate: '27%' },
    { id: 5, date: '2024-06-05', users: 460, sales: 200, sessions: 950, bounceRate: '25%' },
  ];

  return (
    <>
      <Navbar />
      <div className="container-fluid p-4">
        <h1 className="mb-4 text-primary">Dashboard Analytics</h1>

        <div className="row g-4 mb-5">
          {metrics.map(({ id, label, value, icon, color }) => (
            <div key={id} className="col-sm-6 col-md-3">
              <div className={`card text-white bg-${color} h-100 shadow-sm`}>
                <div className="card-body d-flex align-items-center">
                  <div className="me-3">
                    <i className={`bi ${icon} fs-1`}></i>
                  </div>
                  <div>
                    <h5 className="card-title">{label}</h5>
                    <h3 className="card-text">{value}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row mb-5">
          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-header bg-white">
                <h5 className="mb-0">User Sessions Over Time</h5>
              </div>
              <div className="card-body" style={{ height: '300px' }}>
                {/* Chart placeholder */}
                <svg width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="none" style={{ backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  <polyline
                    fill="none"
                    stroke="#0d6efd"
                    strokeWidth="2"
                    points="0,35 15,28 30,22 45,20 60,18 75,15 90,10 100,8"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-header bg-white">
                <h5 className="mb-0">Recent Activity</h5>
              </div>
              <div className="card-body p-0">
                <table className="table table-striped table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Date</th>
                      <th>Users</th>
                      <th>Sales</th>
                      <th>Sessions</th>
                      <th>Bounce Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentData.map(({ id, date, users, sales, sessions, bounceRate }) => (
                      <tr key={id}>
                        <td>{date}</td>
                        <td>{users}</td>
                        <td>${sales}</td>
                        <td>{sessions}</td>
                        <td>{bounceRate}</td>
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


