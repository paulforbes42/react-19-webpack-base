import React from 'react';

import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';

export default function OverviewView() {
  return (
    <Container>
      <h1 className="mb-2 pb-2 border-bottom">Overview</h1>
      <Breadcrumb>
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="/overview" active>Overview</Breadcrumb.Item>
      </Breadcrumb>
      <Row>
        <Col>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John Doe</td>
                <td>john.doe@example.com</td>
                <td>123-456-7890</td>
              </tr>
              <tr>
                <td>Jane Doe</td>
                <td>jane.doe@example.com</td>
                <td>098-765-4321</td>
              </tr>
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
};
