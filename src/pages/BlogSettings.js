import React from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";

function BlogSettings() {
  return (
    <div className="container-fluid mt-4">
      <Card className="shadow-lg border-0 rounded-4">
        <Card.Body className="p-4">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-primary mb-0">Blog Settings</h3>
            <Button variant="success" size="sm">
              Reset to Default
            </Button>
          </div>
          <hr />

          <Form>
            {/* Site Title & Posts Per Page */}
            <Row className="mb-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Site Title</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter blog title"
                    defaultValue="My Awesome Blog"
                    className="rounded-3 shadow-sm"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Posts Per Page</Form.Label>
                  <Form.Control
                    type="number"
                    defaultValue={10}
                    className="rounded-3 shadow-sm"
                  />
                </Form.Group>
              </Col>
            </Row>

            {/* Logo Upload */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Site Logo</Form.Label>
              <Form.Control type="file" className="rounded-3 shadow-sm" />
              <small className="text-muted">
                Recommended size: 200x200px (PNG/JPG)
              </small>
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Write short description"
                defaultValue="This is a demo blog for admin panel settings."
                className="rounded-3 shadow-sm"
              />
            </Form.Group>

            {/* Save Button */}
            <div className="text-end">
              <Button variant="primary" size="lg" className="px-4 rounded-3 shadow-sm">
                💾 Save Changes
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default BlogSettings;
