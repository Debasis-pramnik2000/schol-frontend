import React, { useState, useEffect } from 'react';
import { Nav, Button, Offcanvas, Badge, Navbar, Container } from 'react-bootstrap';
import {
  FaUserGraduate, FaChalkboardTeacher, FaSchool, FaBook, FaCalendarAlt,
  FaChartLine, FaClipboardList, FaBell, FaUserCog, FaSignOutAlt, FaBars,
  FaFileAlt, FaCheckCircle, FaTachometerAlt, FaEdit, FaUpload, FaDownload,
  FaCog, FaUserFriends, FaFilePdf, FaCalendarCheck, FaUserPlus, FaUsers,
  FaSun, FaMoon
} from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { API_ORIGIN } from '../../services/api';
import './Sidebar.css';

const resolvePhotoUrl = (url) => {
  if (!url) return 'https://via.placeholder.com/80';
  if (/^https?:\/\//i.test(url)) return url;
  return `${API_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`;
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [show, setShow] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 992);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setShow(false);
  };

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const adminMenuItems = [
    { path: '/admin/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/admin/admissions', icon: <FaUserPlus />, label: 'Admissions' },
    { path: '/admin/students', icon: <FaUserGraduate />, label: 'Students' },
    { path: '/admin/parents', icon: <FaUserFriends />, label: 'Parents' },
    { path: '/admin/teachers', icon: <FaChalkboardTeacher />, label: 'Teachers' },
    { path: '/admin/classes', icon: <FaSchool />, label: 'Classes' },
    { path: '/admin/subjects', icon: <FaBook />, label: 'Subjects' },
    { path: '/admin/timetable', icon: <FaCalendarAlt />, label: 'Timetable' },
    { path: '/admin/attendance-reports', icon: <FaChartLine />, label: 'Attendance Reports' },
    { path: '/admin/exams', icon: <FaClipboardList />, label: 'Exams' },
    { path: '/admin/notices', icon: <FaBell />, label: 'Notices' },
    { path: '/admin/leaves', icon: <FaCalendarCheck />, label: 'Leave Management' },
    { path: '/admin/profile', icon: <FaUserCog />, label: 'Profile' }
  ];

  const teacherMenuItems = [
    { path: '/teacher/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/teacher/classes', icon: <FaSchool />, label: 'My Classes' },
    { path: '/teacher/attendance', icon: <FaCheckCircle />, label: 'Mark Attendance' },
    { path: '/teacher/attendance-report', icon: <FaChartLine />, label: 'Attendance Report' },
    { path: '/teacher/marks', icon: <FaEdit />, label: 'Enter Marks' },
    { path: '/teacher/materials', icon: <FaUpload />, label: 'Study Materials' },
    { path: '/teacher/timetable', icon: <FaCalendarAlt />, label: 'My Timetable' },
    { path: '/teacher/students', icon: <FaUsers />, label: 'My Students' },
    { path: '/teacher/leaves', icon: <FaCalendarCheck />, label: 'My Leaves' },
    { path: '/teacher/notices', icon: <FaBell />, label: 'Notices' },
    { path: '/teacher/profile', icon: <FaUserCog />, label: 'Profile' }
  ];

  const studentMenuItems = [
    { path: '/student/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/student/attendance', icon: <FaCheckCircle />, label: 'My Attendance' },
    { path: '/student/timetable', icon: <FaCalendarAlt />, label: 'Timetable' },
    { path: '/student/results', icon: <FaFileAlt />, label: 'Results' },
    { path: '/student/report-card', icon: <FaFilePdf />, label: 'Report Card' },
    { path: '/student/exams', icon: <FaClipboardList />, label: 'Exam Schedule' },
    { path: '/student/materials', icon: <FaDownload />, label: 'Study Materials' },
    { path: '/student/leaves', icon: <FaCalendarCheck />, label: 'My Leaves' },
    { path: '/student/notices', icon: <FaBell />, label: 'Notices' },
    { path: '/student/profile', icon: <FaUserCog />, label: 'Profile' }
  ];

  const parentMenuItems = [
    { path: '/parent/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/parent/children', icon: <FaUsers />, label: 'My Children' },
    { path: '/parent/notices', icon: <FaBell />, label: 'Notices' },
    { path: '/parent/profile', icon: <FaUserCog />, label: 'Profile' }
  ];

  const getMenuItems = () => {
    if (!user) return [];
    switch (user.role) {
      case 'admin': return adminMenuItems;
      case 'teacher': return teacherMenuItems;
      case 'student': return studentMenuItems;
      case 'parent': return parentMenuItems;
      default: return [];
    }
  };

  const menuItems = getMenuItems();

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + '/');

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'admin': return 'danger';
      case 'teacher': return 'success';
      case 'student': return 'primary';
      case 'parent': return 'warning';
      default: return 'secondary';
    }
  };

  const SidebarContent = () => (
    <div className="sidebar-content">
      <div className="sidebar-header text-center py-3">
        <div className="profile-image-wrapper">
          <img
            src={resolvePhotoUrl(user?.profilePicture)}
            alt={user?.name || 'User'}
            className="profile-image"
          />
        </div>
        <h5 className="mt-2 mb-0 text-white">{user?.name}</h5>
        <Badge bg={getRoleBadgeColor(user?.role)} className="mt-1">
          {user?.role?.toUpperCase()}
        </Badge>
        <p className="text-muted small mb-0">@{user?.username}</p>
      </div>

      <Nav className="flex-column sidebar-nav">
        {menuItems.map((item, index) => (
          <Nav.Link
            key={index}
            as={Link}
            to={item.path}
            className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
            onClick={handleClose}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </Nav.Link>
        ))}
      </Nav>

      <hr className="sidebar-divider" />

      <Nav className="flex-column sidebar-nav">
        <Nav.Link
          as={Link}
          to={`/${user?.role}/change-password`}
          className="sidebar-link"
          onClick={handleClose}
        >
          <span className="sidebar-icon"><FaCog /></span>
          <span className="sidebar-label">Change Password</span>
        </Nav.Link>

        <Nav.Link onClick={handleLogout} className="sidebar-link text-danger">
          <span className="sidebar-icon"><FaSignOutAlt /></span>
          <span className="sidebar-label">Logout</span>
        </Nav.Link>
      </Nav>

      <div className="sidebar-footer text-center text-muted small py-2">
        <p className="mb-0">Version 1.0.0</p>
        <p className="mb-0">&copy; 2024 School Management</p>
      </div>
    </div>
  );

  return (
    <>
      {/* ================= TOP BAR (all roles) ================= */}
      <Navbar
        bg="white"
        className="dashboard-topbar shadow-sm fixed-top"
        style={{ zIndex: 1050 }}
      >
        <Container fluid className="px-3 d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            {isMobile && (
              <Button
                variant="outline-primary"
                size="sm"
                onClick={handleShow}
                className="border-0 d-lg-none"
              >
                <FaBars size={20} />
              </Button>
            )}
            <span className="fw-bold text-primary">
              🏫 Dashboard
            </span>
          </div>

          <Button
            variant={darkMode ? 'outline-light' : 'outline-dark'}
            size="sm"
            onClick={() => setDarkMode(!darkMode)}
            className="d-flex align-items-center gap-2 theme-toggle-btn"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
            <span className="d-none d-sm-inline">
              {darkMode ? 'Light' : 'Dark'}
            </span>
          </Button>
        </Container>
      </Navbar>

      {/* ================= MOBILE OFFCANVAS ================= */}
      <Offcanvas
        show={show}
        onHide={handleClose}
        placement="start"
        className="sidebar-offcanvas"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="text-primary fw-bold">
            🏫 School Management
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <SidebarContent />
        </Offcanvas.Body>
      </Offcanvas>

      {/* ================= DESKTOP SIDEBAR ================= */}
      {!isMobile && (
        <div className="sidebar-wrapper">
          <div className="sidebar-container">
            <div className="sidebar-brand text-center py-3">
              <h4 className="text-white mb-0">
                <span className="school-icon">🏫</span> School
              </h4>
              <small className="text-light opacity-75">
                Management System
              </small>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      <style>
        {`
          .dashboard-topbar {
            height: 56px;
            margin-left: ${!isMobile ? '250px' : '0'};
            width: ${!isMobile ? 'calc(100% - 250px)' : '100%'};
          }

          .dashboard-content-offset {
            padding-top: 70px;
          }

          .theme-toggle-btn {
            border-radius: 20px !important;
            font-weight: 600 !important;
          }

          @media (max-width: 991.98px) {
            .dashboard-topbar {
              margin-left: 0 !important;
              width: 100% !important;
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

          body.dark-mode .dashboard-topbar {
            background-color: #1a1a1a !important;
            border-bottom: 1px solid #333;
          }

          body.dark-mode .sidebar-container,
          body.dark-mode .sidebar-offcanvas {
            background-color: #1a1a1a !important;
          }

          body.dark-mode .sidebar-link {
            color: #ddd !important;
          }

          body.dark-mode .sidebar-link:hover {
            background-color: #2a2a2a !important;
          }

          body.dark-mode .sidebar-link.active {
            background-color: #0d6efd !important;
            color: #fff !important;
          }

          body.dark-mode .sidebar-divider {
            border-color: #333 !important;
          }
        `}
      </style>
    </>
  );
};

export default Sidebar;