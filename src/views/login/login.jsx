import React from 'react';

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

export default function LoginView() {
  return (
    <Container className="login-view">
      <Row>
        <Col md={{ offset: 4, span: 4 }}>
          <Card>
            <Card.Header>
              <h5>Login</h5>
            </Card.Header>
            <Card.Body>
              <Form>
                <FloatingLabel label="Email" className="mb-3">
                  <Form.Control type="email" placeholder="Email" />
                </FloatingLabel>
                <FloatingLabel label="Password" className="mb-3">
                  <Form.Control type="password" placeholder="Password" />
                </FloatingLabel>
                <Button variant="primary" type="submit" className="w-100">
                  Login
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
