import React from 'react';
import PropTypes from 'prop-types';

import Col from 'react-bootstrap/Col';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Row from 'react-bootstrap/Row';

import ColorModeSelector from '../color-mode-selector/color-mode-selector';

export default function SiteSettings({ isDisplayed, onClose }) {
  return (
    <Offcanvas
      show={isDisplayed}
      onHide={onClose}
      placement="end"
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Site Settings</Offcanvas.Title>
      </Offcanvas.Header>
      <hr />
      <Offcanvas.Body>
        <Row>
          <Col xs={4} className="d-flex align-items-center">Color Mode</Col>
          <Col xs={8}>
            <ColorModeSelector />
          </Col>
        </Row>
      </Offcanvas.Body>
    </Offcanvas>
  )
}

SiteSettings.propTypes = {
  isDisplayed: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired
};
