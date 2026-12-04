import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaUser, FaCalendarCheck, FaChartLine, FaIdCard } from 'react-icons/fa';
import api from '../../services/api';
import { toast } from 'react-toastify';

const ParentChildren = () => {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchChildren();
  }, []);

  const fetchChildren = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/parent/dashboard');
      const data = response.data?.data;
      setChildren(data?.children || []);
    } catch (error) {
      console.error('Error fetching children:', error);
      setError('Failed to load children');
      toast.error('Failed to load children');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading children...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <div className="alert alert-danger">{error}</div>
      </Container>
    );
  }

  return (
    <Container fluid className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>My Children</h2>
          <p className="text-muted">Total {children.length} children</p>
        </Col>
      </Row>

      <Row>
        {children.length > 0 ? (
          children.map((child, index) => (
            <Col md={6} lg={4} key={child._id || index}>
              <Card className="shadow-sm mb-4">
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <img
                      src={child.user?.profilePicture || 'https://via.placeholder.com/60'}
                      alt={child.user?.name}
                      className="rounded-circle me-3"
                      width={60}
                      height={60}
                    />
                    <div>
                      <h5 className="mb-0">{child.user?.name}</h5>
                      <small className="text-muted">
                        Class {child.class}-{child.section} | Roll: {child.rollNumber}
                      </small>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">
                      <FaUser className="me-1" /> Email:
                    </span>
                    <small>{child.user?.email || 'N/A'}</small>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">
                      <FaIdCard className="me-1" /> Roll:
                    </span>
                    <small>{child.rollNumber || 'N/A'}</small>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Attendance:</span>
                    <Badge bg={child.attendance?.percentage >= 75 ? 'success' : 'warning'}>
                      {child.attendance?.percentage || 0}%
                    </Badge>
                  </div>

                  <div className="d-flex justify-content-between mb-3">
                    <small className="text-muted">
                      Present: {child.attendance?.present || 0} / {child.attendance?.total || 0}
                    </small>
                  </div>

                  <hr />
                  <div className="d-grid gap-2">
                    <Link to={`/parent/attendance/${child._id}`} className="text-decoration-none">
                      <Button variant="outline-primary" size="sm" className="w-100">
                        <FaCalendarCheck className="me-1" /> View Attendance
                      </Button>
                    </Link>
                    <Link to={`/parent/results/${child._id}`} className="text-decoration-none">
                      <Button variant="outline-success" size="sm" className="w-100">
                        <FaChartLine className="me-1" /> View Results
                      </Button>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <Card className="shadow-sm">
              <Card.Body className="text-center py-5">
                <p className="text-muted">No children found</p>
              </Card.Body>
            </Card>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default ParentChildren;