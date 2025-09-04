import React from 'react';

import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

export default function HomeView() {
  return (
    <Container className="home-view">
      <h1 className="mb-4 pb-2 border-bottom">Dashboard</h1>
      <Row>
        <Col>
          <Card className="h-100">
            <Card.Body>
              <h3 className="text-center">Metric</h3>
              <div className="large-metric text-success text-center w-100">100</div>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100">
            <Card.Body>
              <h3 className="text-center">Metric</h3>
              <div className="large-metric text-danger text-center w-100">50</div>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100">
            <Card.Body>
              <h3 className="text-center">Metric</h3>
              <div className="large-metric text-warning text-center w-100">75</div>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100">
            <Card.Body>
              <h3 className="text-center">Metric</h3>
              <div className="large-metric text-info text-center w-100">100</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
