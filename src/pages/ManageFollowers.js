import React, { useState } from "react";
import { Drawer, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button } from "react-bootstrap";
import swal from "sweetalert";
import { useFormik } from "formik";

const ManageFollowers = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [mode, setMode] = useState("add"); // add | edit | view
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Followers state
  const [followers, setFollowers] = useState([
    { id: 1, name: "Ahmed Raza", email: "ahmed@example.com", date: "2025-08-01" },
    { id: 2, name: "Hina Malik", email: "hina@example.com", date: "2025-07-30" },
  ]);

  // ✅ Filter followers by search
  const filteredFollowers = followers.filter(
    (f) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.date.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Drawer close confirm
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
      name: row.name,
      email: row.email,
      date: row.date,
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
      text: "This follower will be removed!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        setFollowers(followers.filter((f) => f.id !== id));
        swal("Removed!", "Follower deleted successfully", "success");
      }
    });
  };

  // ✅ Formik Validation
  const formik = useFormik({
    initialValues: { name: "", email: "", date: "" },
    validate: (values) => {
      const errors = {};

      if (!values.name) {
        errors.name = "Name is required";
      } else if (values.name.length < 5) {
        errors.name = "Name must be at least 5 characters";
      } else if (!/^[A-Za-z\s]+$/.test(values.name)) {
        errors.name = "Name can only contain letters and spaces";
      }

      if (!values.email) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = "Invalid email address";
      }

      if (!values.date) {
        errors.date = "Date is required";
      }

      return errors;
    },
    onSubmit: (values) => {
      if (mode === "edit") {
        const updated = followers.map((f) =>
          f.id === editData.id ? { ...f, ...values } : f
        );
        setFollowers(updated);
        swal("Updated!", "Follower updated successfully", "success");
      } else {
        const newFollower = {
          id: followers.length + 1,
          ...values,
        };
        setFollowers([...followers, newFollower]);
        swal("Saved!", "New follower added successfully", "success");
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
        <h3 className="mb-0">Manage Followers</h3>

        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2">
          {/* Search */}
          <div className="input-group" style={{ width: "100%", maxWidth: "250px" }}>
            <span className="input-group-text bg-light">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search followers..."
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
            + Add Follower
          </Button>
        </div>
      </div>

      {/* Followers Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th style={{ width: "60px" }}>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Date</th>
              <th style={{ width: "200px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredFollowers.length > 0 ? (
              filteredFollowers.map((f) => (
                <tr key={f.id}>
                  <td>{f.id}</td>
                  <td>{f.name}</td>
                  <td>{f.email}</td>
                  <td>{f.date}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(f)}
                    >
                      Edit
                    </Button>
                    <IconButton
                      size="small"
                      className="me-2"
                      onClick={() => handleView(f)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(f.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  No matching followers found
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
              <h4>Follower Details</h4>
              <p><b>Name:</b> {editData?.name}</p>
              <p><b>Email:</b> {editData?.email}</p>
              <p><b>Date:</b> {editData?.date}</p>
            </>
          ) : (
            <>
              <h4 style={{ marginTop: 0 }}>
                {mode === "edit" ? "Edit Follower" : "Add New Follower"}
              </h4>

              <form onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    className={`form-control ${
                      formik.touched.name && formik.errors.name ? "is-invalid" : ""
                    }`}
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.name && formik.errors.name && (
                    <div className="invalid-feedback">{formik.errors.name}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${
                      formik.touched.email && formik.errors.email ? "is-invalid" : ""
                    }`}
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.email && formik.errors.email && (
                    <div className="invalid-feedback">{formik.errors.email}</div>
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
};

export default ManageFollowers;
