import React, { useState } from "react";
import { Drawer, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button } from "react-bootstrap";
import swal from "sweetalert";
import { useFormik } from "formik";

function ManageUsers() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [mode, setMode] = useState("add"); // add | edit | view
  const [searchTerm, setSearchTerm] = useState("");

  // Users state
  const [users, setUsers] = useState([
    { id: 1, name: "Mujahid Ali", email: "mujahid@example.com", status: "Active" },
    { id: 2, name: "Aliza Khan", email: "aliza@example.com", status: "Inactive" },
    { id: 3, name: "Ahmed Raza", email: "ahmed@example.com", status: "Active" },
    { id: 4, name: "Ali Raza", email: "ali.raza@example.com", status: "Inactive" },
  ]);

  // Filter users by search term
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const handleEdit = (row) => {
    setMode("edit");
    setEditData(row);
    formik.setValues({
      name: row.name,
      email: row.email,
      status: row.status,
    });
    setDrawerOpen(true);
  };

  const handleView = (user) => {
    setMode("view");
    setEditData(user);
    setDrawerOpen(true);
  };

  const formik = useFormik({
    initialValues: { name: "", email: "", status: "Active" },
    validate: (values) => {
      const errors = {};

      // ✅ Name validation
      if (!values.name) {
        errors.name = "Name is required";
      } else if (values.name.length < 8) {
        errors.name = "Name must be at least 8 characters";
      } else if (!/^[A-Za-z\s]+$/.test(values.name)) {
        errors.name = "Name can only contain letters and spaces";
      }

      // Email validation
      if (!values.email) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = "Invalid email address";
      }

      // Status validation
      if (!values.status) {
        errors.status = "Status is required";
      }

      return errors;
    },
    onSubmit: (values) => {
      if (mode === "edit") {
        // Update existing user
        const updatedUsers = users.map((u) =>
          u.id === editData.id ? { ...u, ...values } : u
        );
        setUsers(updatedUsers);
        swal("Updated!", "User data updated successfully", "success");
      } else {
        // Add new user
        const newUser = {
          id: users.length + 1,
          ...values,
        };
        setUsers([...users, newUser]);
        swal("Saved!", "New user added successfully", "success");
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
        <h3 className="mb-0">Manage Users</h3>

        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2">
          {/* Search Box */}
          <div className="input-group" style={{ width: "100%", maxWidth: "250px" }}>
            <span className="input-group-text bg-light">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Add User Button */}
          <Button
            variant="primary"
            onClick={() => {
              setMode("add");
              setEditData(null);
              formik.resetForm();
              setDrawerOpen(true);
            }}
          >
            + Add User
          </Button>
        </div>
      </div>

      {/* Users Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th style={{ width: "60px" }}>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th style={{ width: "100px" }}>Status</th>
              <th style={{ width: "200px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span
                      className={`badge ${
                        user.status === "Active" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </Button>
                    <IconButton
                      size="small"
                      className="me-2"
                      onClick={() => handleView(user)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <Button size="sm" variant="danger">
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  No matching users found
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
              <h4>User Details</h4>
              <p><b>Name:</b> {editData?.name}</p>
              <p><b>Email:</b> {editData?.email}</p>
              <p>
                <b>Status:</b>{" "}
                <span
                  className={`badge ${
                    editData?.status === "Active" ? "bg-success" : "bg-danger"
                  }`}
                >
                  {editData?.status}
                </span>
              </p>
            </>
          ) : (
            <>
              <h4 style={{ marginTop: 0 }}>
                {mode === "edit" ? "Edit User" : "Add New User"}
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
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                  {formik.touched.status && formik.errors.status && (
                    <div className="invalid-feedback">{formik.errors.status}</div>
                  )}
                </div>

                {/* Save/Cancel buttons left-aligned */}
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

export default ManageUsers;
