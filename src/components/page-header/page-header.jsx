import React, {
  useState,
} from 'react';
import {
  NavLink,
  Link,
} from 'react-router';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

// Font Awesome imports
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faCog,
} from '@fortawesome/free-solid-svg-icons';

import SiteSettings from '../site-settings/site-settings';

export default function PageHeader() {
  const [isSiteSettingsDisplayed, setIsSiteSettingsDisplayed] = useState(false);

  return (
    <>
      <Navbar
        variant="dark"
        bg="primary"
        expand="md"
        collapseOnSelect
        className="px-3 mb-4"
      >
        <Container fluid>
          <Navbar.Brand as={Link} to="/" className="me-5">
            <FontAwesomeIcon icon={faHome} className="me-2" />
            Welcome
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/overview">
                Overview
              </Nav.Link>
            </Nav>
            <Nav>
              <Nav.Link role="button" onClick={() => setIsSiteSettingsDisplayed(true)}>
                <FontAwesomeIcon icon={faCog} className="me-1" />
                Settings
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <SiteSettings isDisplayed={isSiteSettingsDisplayed} onClose={() => setIsSiteSettingsDisplayed(false)} />
    </>
  )
}