import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className="bg-dark text-white text-center py-3 mt-5">
      <div className="container">
        <p className="mb-1">&copy; {new Date().getFullYear()} Your Company Name. All rights reserved.</p>
        <small>
          Made with ❤️ by <a className="text-warning text-decoration-none" href="https://yourportfolio.com" target="_blank" rel="noopener noreferrer">Rajj__77</a>
        </small>
      </div>
    </footer>
    </div>
  )
}

export default Footer
