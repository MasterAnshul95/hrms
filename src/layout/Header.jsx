import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a.nav-link, a.dropdown-item');
      if (anchor && !anchor.classList.contains('dropdown-toggle')) {
        const href = anchor.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const targetId = href.substring(1);
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 70,
              behavior: 'smooth',
            });
          }
        }
      }
    };

    const handleMouseEnter = (e) => {
      const submenu = e.currentTarget.querySelector('.dropdown-menu');
      submenu && submenu.classList.add('show');
    };

    const handleMouseLeave = (e) => {
      const submenu = e.currentTarget.querySelector('.dropdown-menu');
      submenu && submenu.classList.remove('show');
    };

    document.addEventListener('click', handleAnchorClick);
    const submenus = document.querySelectorAll('.dropdown.dropend');

    submenus.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      submenus.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <header className="branding-header bg-light py-3 border-bottom">
        <div className="container">
          <h1 className="mb-0">Business Name</h1>
          <p className="mb-0 text-muted">Your trusted partner for innovative solutions</p>
        </div>
      </header>

      <nav className="sticky-nav navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="recruitmentDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Recruitment
                </a>
                <ul className="dropdown-menu" aria-labelledby="recruitmentDropdown">

                  {/* Interview submenu */}
                  <li className="dropdown dropend">
                    <a
                      className="dropdown-item dropdown-toggle"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Interview
                    </a>
                    <ul className="dropdown-menu">
                      <li><Link className="dropdown-item" to="/interview/new-interview-type">New Interview Type</Link></li>
                      <li><Link className="dropdown-item" to="/interview/new-interview-round">New Interview Round</Link></li>
                      <li><Link className="dropdown-item" to="/interview/new-interview">New Interview </Link></li>
                    </ul>
                  </li>

                  {/* Appointment submenu */}
                  <li className="dropdown dropend">
                    <a
                      className="dropdown-item dropdown-toggle"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Appointment
                    </a>
                    <ul className="dropdown-menu">
                      <li><Link className="dropdown-item" to="/appointment/appointment-letter">Appointment Letter Template</Link></li>
                      <li><Link className="dropdown-item" to="/appointment/new-appointment-letter">New Appointment Letter</Link></li>
                    </ul>
                  </li>

                  {/* Job submenu */}
                  <li className="dropdown dropend">
                    <a
                      className="dropdown-item dropdown-toggle"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Job
                    </a>
                    <ul className="dropdown-menu">
                      <li><Link className="dropdown-item" to="/job/new-staffing-plan">New Staffing Plan</Link></li>
                      <li><Link className="dropdown-item" to="/job/new-job-requisition">New Job Requisition</Link></li>
                      <li><Link className="dropdown-item" to="/job/new-job-opening">New Job Opening</Link></li>
                      <li><Link className="dropdown-item" to="/job/new-job-applicant">New Job Applicant </Link></li>
                      <li><Link className="dropdown-item" to="/job/new-job-offer">New Job Offer </Link></li>
                      <li><Link className="dropdown-item" to="/job/new-employee-referral">New Employee Referral </Link></li>
                    </ul>
                  </li>

                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
