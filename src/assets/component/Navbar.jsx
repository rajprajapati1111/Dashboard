import React from 'react';
import '../component/navbar.css'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <div className="offcanvas" id="btn">
        <div className="col-md-2 sidebar w-100 p-0">
          <div className="offcanvas-header">
            <h4 className="text-white mb-4">Dashboard</h4>
            <button className="btn-close" data-bs-dismiss="offcanvas"></button>
          </div>
          <div className="offcanvas-body">
            <div className="p-3">
              <nav className="nav flex-column">
                <Link className="nav-link" to={'/'}><i class="bi bi-arrow-right-short"></i> Dashboard</Link>
                <Link className="nav-link" to={'/produts'}><i class="bi bi-arrow-right-short"></i> produts</Link>
                <Link className="nav-link" to={'/Analytics'}><i class="bi bi-arrow-right-short"></i> Analytics</Link>
                <Link className="nav-link" to={'/OrdersMap'}><i class="bi bi-arrow-right-short"></i> Orders Map</Link>
                <Link className="nav-link" to={'/Ecommerce'}><i class="bi bi-arrow-right-short"></i>Ecommerce </Link>
                <Link className="nav-link" to={'/Job'}><i class="bi bi-arrow-right-short"></i>Jobs </Link>
                <a className="nav-link" href="#"><i class="bi bi-arrow-right-short"></i> Podcast</a>
                <a className="nav-link" href="#"> <i class="bi bi-arrow-right-short"></i> Courses</a>
                <a className="nav-link" href="#"><i class="bi bi-arrow-right-short"></i> Social media</a>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid">
        <div className="row">
          {/* Main Content */}
          <div className="col-md-12 p-4">
            {/* Top Bar */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3>Sales Dashboard</h3>
              <div className="d-flex align-items-center">
                <div className="input-group me-3">
                  <input type="text" className="form-control" placeholder="Search..." />
                  <button className="btn btn-outline-secondary" type="button">
                    <i className="fas fa-search"></i>
                  </button>
                </div>



                <div className="dropdown">
                  <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                    <i className="fas fa-user me-2"></i>Admin
                  </button>

                  <ul className="dropdown-menu">
                    <li> <Link className="dropdown-item" to={'/signup'} > Signup </Link> </li>
                    <li> <Link className="dropdown-item" to={'/login'} > Login</Link>  </li>
                    <li><a className="dropdown-item" href="#">Logout</a></li>
                  </ul>
                </div>


              </div>
              <button className="btn btn-light" data-bs-target="#btn" data-bs-toggle="offcanvas">
                <i className="fa-solid fa-bars"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
