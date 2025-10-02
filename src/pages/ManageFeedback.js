import React, { useState } from "react";
import { Drawer, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button, Badge } from "react-bootstrap";
import swal from "sweetalert";
import { useFormik } from "formik";
import * as Yup from "yup";

function ManageFeedback() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [mode, setMode] = useState("add"); // add | edit | view
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Feedback state
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      user: "Ali Khan",
      message: "Great website!",
      date: "2025-08-05",
      status: "Read",
    },
    {
      id: 2,
      user: "Sara Ahmed",
      message: "Please add dark mode",
      date: "2025-08-03",
      status: "Unread",
    },
  ]);

  // ✅ Search filter
  const filteredFeedbacks = feedbacks.filter(
    (fb) =>
      fb.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fb.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fb.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Drawer close confirmation
  const handleCloseWithConfirm = () => {
    swal({
      title: "Are you sure?",
      text: "Do you want to close the drawer?",
      icon: "warning",
      buttons: ["No", "Yes"],
      dangerMode: true,
    }).then((willClose) => {
      if (willClose) {
        setDrawerOpen(false);
        setEditData(null);
        formik.resetForm();
      }
    });
  };

  // ✅ Edit handler
  const handleEdit = (row) => {
    setMode("edit");
    setEditData(row);
    formik.setValues({
      user: row.user,
      message: row.message,
      date: row.date,
      status: row.status,
    });
    setDrawerOpen(true);
  };

  // ✅ View handler
  const handleView = (row) => {
    setMode("view");
    setEditData(row);
    setDrawerOpen(true);
  };

  // ✅ Delete handler
  const handleDelete = (id) => {
    swal({
      title: "Are you sure?",
      text: "This feedback will be deleted!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        setFeedbacks(feedbacks.filter((fb) => fb.id !== id));
        swal("Deleted!", "Feedback deleted successfully", "success");
      }
    });
  };

  // ✅ Formik with Yup validation
  const formik = useFormik({
    initialValues: { user: "", message: "", date: "", status: "Unread" },
    validationSchema: Yup.object({
      user: Yup.string()
        .min(3, "User name must be at least 3 characters")
        .required("User name is required"),
      message: Yup.string()
        .min(5, "Message must be at least 5 characters")
        .required("Message is required"),
      date: Yup.date().required("Date is required"),
      status: Yup.string().required("Status is required"),
    }),
    onSubmit: (values) => {
      if (mode === "edit") {
        const updated = feedbacks.map((fb) =>
          fb.id === editData.id ? { ...fb, ...values } : fb
        );
        setFeedbacks(updated);
        swal("Updated!", "Feedback updated successfully", "success");
      } else {
        const newFeedback = {
          id: feedbacks.length + 1,
          ...values,
        };
        setFeedbacks([...feedbacks, newFeedback]);
        swal("Saved!", "New feedback added successfully", "success");
      }
      setDrawerOpen(false);
      setEditData(null);
      formik.resetForm();
    },
  });

  return (
    <div>
      {/* Heading + Search + Add Button */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Manage Feedback</h3>

        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2">
          {/* Search */}
          <div className="input-group" style={{ width: "100%", maxWidth: "250px" }}>
            <span className="input-group-text bg-light">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search feedback..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Button
            variant="primary"
            onClick={() => {
              setMode("add");
              setEditData(null);
              formik.resetForm();
              setDrawerOpen(true);
            }}
          >
            + Add Feedback
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th style={{ width: "60px" }}>ID</th>
              <th>User</th>
              <th>Message</th>
              <th>Date</th>
              <th style={{ width: "100px" }}>Status</th>
              <th style={{ width: "200px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredFeedbacks.length > 0 ? (
              filteredFeedbacks.map((fb) => (
                <tr key={fb.id}>
                  <td>{fb.id}</td>
                  <td>{fb.user}</td>
                  <td>{fb.message}</td>
                  <td>{fb.date}</td>
                  <td>
                    <Badge bg={fb.status === "Read" ? "success" : "warning"}>
                      {fb.status}
                    </Badge>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(fb)}
                    >
                      Edit
                    </Button>
                    <IconButton
                      size="small"
                      className="me-2"
                      onClick={() => handleView(fb)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(fb.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No matching feedback found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={(event, reason) => {
          if (reason === "backdropClick" || reason === "escapeKeyDown") {
            handleCloseWithConfirm();
          }
        }}
      >
        <div style={{ width: 350, padding: 20, position: "relative" }}>
          <IconButton
            onClick={handleCloseWithConfirm}
            style={{ position: "absolute", top: 10, right: 10, color: "red" }}
          >
            <CloseIcon />
          </IconButton>

          {mode === "view" ? (
            <>
              <h4>Feedback Details</h4>
              <p><b>User:</b> {editData?.user}</p>
              <p><b>Message:</b> {editData?.message}</p>
              <p><b>Date:</b> {editData?.date}</p>
              <p>
                <b>Status:</b>{" "}
                <Badge bg={editData?.status === "Read" ? "success" : "warning"}>
                  {editData?.status}
                </Badge>
              </p>
            </>
          ) : (
            <>
              <h4 style={{ marginTop: 0 }}>
                {mode === "edit" ? "Edit Feedback" : "Add New Feedback"}
              </h4>

              <form onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                  <label>User</label>
                  <input
                    type="text"
                    name="user"
                    className={`form-control ${
                      formik.touched.user && formik.errors.user ? "is-invalid" : ""
                    }`}
                    value={formik.values.user}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.user && formik.errors.user && (
                    <div className="invalid-feedback">{formik.errors.user}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label>Message</label>
                  <textarea
                    name="message"
                    rows={3}
                    className={`form-control ${
                      formik.touched.message && formik.errors.message ? "is-invalid" : ""
                    }`}
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.message && formik.errors.message && (
                    <div className="invalid-feedback">{formik.errors.message}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    className={`form-control ${
                      formik.touched.date && formik.errors.date ? "is-invalid" : ""
                    }`}
                    value={formik.values.date}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.date && formik.errors.date && (
                    <div className="invalid-feedback">{formik.errors.date}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label>Status</label>
                  <select
                    name="status"
                    className={`form-select ${
                      formik.touched.status && formik.errors.status ? "is-invalid" : ""
                    }`}
                    value={formik.values.status}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  >
                    <option value="Read">Read</option>
                    <option value="Unread">Unread</option>
                  </select>
                  {formik.touched.status && formik.errors.status && (
                    <div className="invalid-feedback">{formik.errors.status}</div>
                  )}
                </div>

                <div className="d-flex justify-content-start gap-2 mt-3">
                  <Button type="submit" variant="primary">
                    {mode === "edit" ? "Update" : "Save"}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </Drawer>
    </div>
  );
}

export default ManageFeedback;
