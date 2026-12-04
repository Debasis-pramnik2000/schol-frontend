import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useMediaQuery } from 'react-responsive';
import { FaSun, FaMoon } from 'react-icons/fa';

import {
  FaUser,
  FaHome,
  FaUserPlus,
  FaSearch,
  FaInfoCircle
} from 'react-icons/fa';

const NavigationBar = () => {
  const { isAuthenticated } = useAuth();
  const isMobile = useMediaQuery({ maxWidth: 991 });

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <>
      <Navbar bg="primary" variant="dark" sticky="top" className="navbar-main">
        <Container fluid className="navbar-container">

          {!isMobile && (
            <Navbar.Brand as={Link} to="/" className="fw-bold school-name">
              🏫 Mansinghaberh Banishree Vidyaniketan
            </Navbar.Brand>
          )}

          <Nav className="navbar-menu">
            <Nav.Link as={Link} to="/" className="fw-bold nav-item-custom">
              <FaHome className="nav-icon" />
              <span>Home</span>
            </Nav.Link>

            {!isMobile && (
              <Nav.Link as={Link} to="/about" className="fw-bold nav-item-custom">
                <FaInfoCircle className="nav-icon" />
                <span>About</span>
              </Nav.Link>
            )}

            {!isMobile && (
              <Nav.Link as={Link} to="/apply-online" className="fw-bold nav-item-custom">
                <FaUserPlus className="nav-icon" />
                <span>Apply Online admission</span>
              </Nav.Link>
            )}

            <Nav.Link as={Link} to="/application-status" className="fw-bold nav-item-custom">
              <FaSearch className="nav-icon" />
              <span>Check Status</span>
            </Nav.Link>

            {!isAuthenticated && (
              <Nav.Link as={Link} to="/login" className="fw-bold nav-item-custom">
                <FaUser className="nav-icon" />
                <span>Login</span>
              </Nav.Link>
            )}

            <Button
              variant="outline-light"
              size="sm"
              className="ms-2 theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </Button>
          </Nav>
        </Container>
      </Navbar>

      <style>
        {`
          .navbar-main {
            width: 100%;
            min-height: 56px;
            z-index: 9999;
          }

          .navbar-container {
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            flex-wrap: nowrap !important;
            width: 100%;
          }

          .school-name {
            white-space: nowrap !important;
            flex-shrink: 0 !important;
          }

          .navbar-menu {
            display: flex !important;
            align-items: center !important;
            justify-content: flex-end !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            margin-left: auto !important;
            width: auto !important;
          }

          .nav-item-custom {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            white-space: nowrap !important;
            flex-shrink: 0 !important;
            color: white !important;
          }

          .nav-icon {
            flex-shrink: 0 !important;
            margin-right: 5px;
          }

          .nav-item-custom span {
            white-space: nowrap !important;
          }

          .nav-item-custom:hover {
            color: white !important;
          }

          .theme-toggle {
            flex-shrink: 0 !important;
            border-radius: 50% !important;
            width: 32px !important;
            height: 32px !important;
            padding: 0 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }

          @media (max-width: 991.98px) {
            .navbar-main {
              padding: 7px 0 !important;
              min-height: 55px !important;
            }

            .navbar-container {
              padding-left: 8px !important;
              padding-right: 8px !important;
              justify-content: center !important;
            }

            .navbar-menu {
              display: flex !important;
              width: 100% !important;
              margin: 0 !important;
              padding: 0 !important;
              justify-content: center !important;
              align-items: center !important;
              gap: 16px !important;
            }

            .nav-item-custom {
              padding: 5px 6px !important;
              margin: 0 !important;
              font-size: 14px !important;
              line-height: 1 !important;
              flex: 0 0 auto !important;
            }

            .nav-icon {
              font-size: 15px !important;
              margin-right: 4px !important;
            }
          }

          @media (max-width: 380px) {
            .navbar-menu {
              gap: 10px !important;
            }

            .nav-item-custom {
              font-size: 13px !important;
              padding: 5px 3px !important;
            }

            .nav-icon {
              font-size: 14px !important;
              margin-right: 3px !important;
            }
          }

          @media (max-width: 340px) {
            .navbar-menu {
              gap: 8px !important;
            }

            .nav-item-custom {
              font-size: 12px !important;
              padding-left: 2px !important;
              padding-right: 2px !important;
            }

            .nav-icon {
              font-size: 13px !important;
              margin-right: 2px !important;
            }
          }

          /* ===== DARK MODE ===== */
          body.dark-mode {
            background-color: #121212 !important;
            color: #e0e0e0 !important;
          }

          body.dark-mode .card,
          body.dark-mode .navbar,
          body.dark-mode .dropdown-menu,
          body.dark-mode .modal-content,
          body.dark-mode .list-group-item,
          body.dark-mode .table,
          body.dark-mode .table td,
          body.dark-mode .table th {
            background-color: #1e1e1e !important;
            color: #e0e0e0 !important;
            border-color: #333 !important;
          }

          body.dark-mode .table-striped > tbody > tr:nth-of-type(odd) > * {
            background-color: #1a1a1a !important;
            color: #e0e0e0 !important;
          }

          body.dark-mode .text-muted {
            color: #aaa !important;
          }

          body.dark-mode .form-control,
          body.dark-mode .form-select {
            background-color: #2a2a2a !important;
            color: #e0e0e0 !important;
            border-color: #444 !important;
          }

          body.dark-mode .bg-light {
            background-color: #1a1a1a !important;
          }

          body.dark-mode .bg-white {
            background-color: #1e1e1e !important;
          }

          body.dark-mode .text-dark {
            color: #e0e0e0 !important;
          }
        `}
      </style>
    </>
  );
};

export default NavigationBar;