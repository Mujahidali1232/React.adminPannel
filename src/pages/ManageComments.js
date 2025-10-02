import React, { useState } from "react";
import { Drawer, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button } from "react-bootstrap";
import swal from "sweetalert";
import { useFormik } from "formik";

function ManageComments() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [mode, setMode] = useState("add"); // add | edit | view
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Comments state
  const [comments, setComments] = useState([
    { id: 1, comment: "Nice Post!", user: "Mujahid", status: "Approved" },
    { id: 2, comment: "Good Work!", user: "Aliza", status: "Pending" },
    { id: 3, comment: "Not good", user: "Ahmed", status: "Rejected" },
  ]);

  // ✅ Filter comments by search term
  const filteredComments = comments.filter(
    (c) =>
      c.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ SweetAlert confirm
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

  // ✅ Edit
  const handleEdit = (row) => {
    setMode("edit");
    setEditData(row);
    formik.setValues({
      comment: row.comment,
      user: row.user,
      status: row.status,
    });
    setDrawerOpen(true);
  };

  // ✅ View
  const handleView = (row) => {
    setMode("view");
    setEditData(row);
    setDrawerOpen(true);
  };

  // ✅ Delete
  const handleDelete = (id) => {
    swal({
      title: "Are you sure?",
      text: "This comment will be deleted!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        setComments(comments.filter((c) => c.id !== id));
        swal("Deleted!", "Comment deleted successfully", "success");
      }
    });
  };

  // ✅ Formik form
  const formik = useFormik({
    initialValues: { comment: "", user: "", status: "Approved" },
    validate: (values) => {
      const errors = {};
      if (!values.comment) {
        errors.comment = "Comment is required";
      } else if (values.comment.length < 5) {
        errors.comment = "Comment must be at least 5 characters";
      }

      if (!values.user) {
        errors.user = "User name is required";
      } else if (!/^[A-Za-z\s]+$/.test(values.user)) {
        errors.user = "User name can only contain letters and spaces";
      }

      if (!values.status) {
        errors.status = "Status is required";
      }
      return errors;
    },
    onSubmit: (values) => {
      if (mode === "edit") {
        const updated = comments.map((c) =>
          c.id === editData.id ? { ...c, ...values } : c
        );
        setComments(updated);
        swal("Updated!", "Comment updated successfully", "success");
      } else {
        const newComment = {
          id: comments.length + 1,
          ...values,
        };
        setComments([...comments, newComment]);
        swal("Saved!", "New comment added successfully", "success");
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
        <h3 className="mb-0">Manage Comments</h3>

        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2">
          {/* Search Box */}
          <div className="input-group" style={{ width: "100%", maxWidth: "250px" }}>
            <span className="input-group-text bg-light">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search comments..."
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
            + Add Comment
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th style={{ width: "60px" }}>ID</th>
              <th>Comment</th>
              <th>User</th>
              <th style={{ width: "100px" }}>Status</th>
              <th style={{ width: "200px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredComments.length > 0 ? (
              filteredComments.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.comment}</td>
                  <td>{c.user}</td>
                  <td>
                    <span
                      className={`badge ${
                        c.status === "Approved"
                          ? "bg-success"
                          : c.status === "Pending"
                          ? "bg-warning"
                          : "bg-danger"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(c)}
                    >
                      Edit
                    </Button>
                    <IconButton
                      size="small"
                      className="me-2"
                      onClick={() => handleView(c)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(c.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  No matching comments found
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
              <h4>Comment Details</h4>
              <p><b>Comment:</b> {editData?.comment}</p>
              <p><b>User:</b> {editData?.user}</p>
              <p>
                <b>Status:</b>{" "}
                <span
                  className={`badge ${
                    editData?.status === "Approved"
                      ? "bg-success"
                      : editData?.status === "Pending"
                      ? "bg-warning"
                      : "bg-danger"
                  }`}
                >
                  {editData?.status}
                </span>
              </p>
            </>
          ) : (
            <>
              <h4 style={{ marginTop: 0 }}>
                {mode === "edit" ? "Edit Comment" : "Add New Comment"}
              </h4>

              <form onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                  <label>Comment</label>
                  <textarea
                    name="comment"
                    rows={3}
                    className={`form-control ${
                      formik.touched.comment && formik.errors.comment
                        ? "is-invalid"
                        : ""
                    }`}
                    value={formik.values.comment}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.comment && formik.errors.comment && (
                    <div className="invalid-feedback">
                      {formik.errors.comment}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label>User</label>
                  <input
                    type="text"
                    name="user"
                    className={`form-control ${
                      formik.touched.user && formik.errors.user
                        ? "is-invalid"
                        : ""
                    }`}
                    value={formik.values.user}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.user && formik.errors.user && (
                    <div className="invalid-feedback">
                      {formik.errors.user}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label>Status</label>
                  <select
                    name="status"
                    className={`form-select ${
                      formik.touched.status && formik.errors.status
                        ? "is-invalid"
                        : ""
                    }`}
                    value={formik.values.status}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  >
                    <option value="Approved">Approved</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                  {formik.touched.status && formik.errors.status && (
                    <div className="invalid-feedback">
                      {formik.errors.status}
                    </div>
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

export default ManageComments;
