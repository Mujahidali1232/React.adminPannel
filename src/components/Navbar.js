import React from "react";
import { Navbar, Button, Dropdown, Container } from "react-bootstrap";
import { FaBars, FaUserCircle } from "react-icons/fa";

const TopNavbar = ({ toggleSidebar }) => {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm px-3" style={{ position: "sticky", top: 0, zIndex: 1000 }}>
      <Container fluid>
        {/* Sidebar Toggle Button */}
        <Button variant="outline-primary" className="me-3" onClick={toggleSidebar}>
          <FaBars />
        </Button>

        {/* Brand */}
        <Navbar.Brand href="/" className="fw-bold">
          Admin Panel
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          {/* User Menu */}
          <Dropdown align="end" className="ms-auto">
            <Dropdown.Toggle variant="light" id="dropdown-basic">
              <FaUserCircle size={24} className="me-2" /> Admin
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item href="#/profile">Profile</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item href="#/logout" className="text-danger">
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default TopNavbar;
