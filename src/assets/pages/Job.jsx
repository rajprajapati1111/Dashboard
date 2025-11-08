import React from 'react'
import Footer from '../component/Footer';
import Navbar from '../component/Navbar';
import { Link } from 'react-router-dom';

const Job = () => {

     const jobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'Tech Corp Inc.',
      location: 'New York, NY',
      type: 'Full-time',
      status: 'Open',
      posted: '2023-09-20',
      applicants: 15
    },
    {
      id: 2,
      title: 'UX Designer',
      company: 'Digital Solutions',
      location: 'Remote',
      type: 'Contract',
      status: 'Closed',
      posted: '2023-09-18',
      applicants: 8
    },
    // Add more job objects as needed
  ];

  return (
    <div>
        <Navbar/>
      <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-xl-2 bg-light border-end vh-100">
          <div className="sidebar-sticky pt-3">
            <h5 className="px-3 text-muted">Dashboard</h5>
            <ul className="nav flex-column mb-3">
              <li className="nav-item">
                <Link className="nav-link active" to="#">
                  <i className="bi bi-briefcase me-2"></i> Jobs
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">
                  <i className="bi bi-people me-2"></i> Applications
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">
                  <i className="bi bi-bar-chart me-2"></i> Analytics
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-xl-10 p-4">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Job Management</h2>
            <button className="btn btn-primary">
              <i className="bi bi-plus-lg me-2"></i>Create New Job
            </button>
          </div>

          {/* Filters */}
          <div className="row mb-4">
            <div className="col-md-5 mb-3">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search jobs..."
              />
            </div>
            <div className="col-md-3 mb-3">
              <select className="form-select">
                <option>All Status</option>
                <option>Open</option>
                <option>Closed</option>
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <select className="form-select">
                <option>All Types</option>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Remote</option>
              </select>
            </div>
          </div>

          {/* Job List */}
          <div className="row">
            {jobs.map((job) => (
              <div className="col-12 mb-3" key={job.id}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h5 className="card-title">{job.title}</h5>
                        <h6 className="card-subtitle mb-2 text-muted">
                          {job.company} • {job.location}
                        </h6>
                      </div>
                      <span className={`badge ${job.status === 'Open' ? 'bg-success' : 'bg-danger'}`}>
                        {job.status}
                      </span>
                    </div>
                    
                    <div className="mt-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <span className="text-muted me-3">
                            <i className="bi bi-clock me-1"></i> {job.type}
                          </span>
                          <span className="text-muted">
                            <i className="bi bi-people me-1"></i> {job.applicants} applicants
                          </span>
                        </div>
                        <div>
                          <span className="text-muted me-3">
                            Posted: {job.posted}
                          </span>
                          <button className="btn btn-sm btn-outline-secondary me-2">
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-danger">
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  <Footer/>
    </div>
  )
}

export default Job
