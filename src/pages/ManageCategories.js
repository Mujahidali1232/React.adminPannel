import React, { useState } from "react";
import { Drawer, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button } from "react-bootstrap";
import swal from "sweetalert";
import { useFormik } from "formik";

function ManageCategories() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [mode, setMode] = useState("add"); // add | edit | view
  const [searchTerm, setSearchTerm] = useState("");

  const [categories, setCategories] = useState([
    { id: 1, name: "Technology", status: "Active" },
    { id: 2, name: "Health", status: "Inactive" },
    { id: 3, name: "Education", status: "Active" },
  ]);

  // Filter categories by search term
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.status.toLowerCase().includes(searchTerm.toLowerCase())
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

  const handleEdit = (cat) => {
    setMode("edit");
    setEditData(cat);
    formik.setValues({
      name: cat.name,
      status: cat.status,
    });
    setDrawerOpen(true);
  };

  const handleView = (cat) => {
    setMode("view");
    setEditData(cat);
    setDrawerOpen(true);
  };

  const formik = useFormik({
    initialValues: { name: "", status: "Active" },
    validate: (values) => {
      const errors = {};
      if (!values.name) {
        errors.name = "Category name is required";
      } else if (values.name.length < 3) {
        errors.name = "Category name must be at least 3 characters";
      }
      if (!values.status) {
        errors.status = "Status is required";
      }
      return errors;
    },
    onSubmit: (values) => {
      if (mode === "edit") {
        const updatedCategories = categories.map((c) =>
          c.id === editData.id ? { ...c, ...values } : c
        );
        setCategories(updatedCategories);
        swal("Updated!", "Category updated successfully", "success");
      } else {
        const newCat = { id: categories.length + 1, ...values };
        setCategories([...categories, newCat]);
        swal("Saved!", "New category added successfully", "success");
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
        <h3 className="mb-0">Manage Categories</h3>

        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2">
          {/* Search Box */}
          <div className="input-group" style={{ width: "100%", maxWidth: "250px" }}>
            <span className="input-group-text bg-light">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Add Category Button */}
          <Button
            variant="primary"
            onClick={() => {
              setMode("add");
              setEditData(null);
              formik.resetForm();
              setDrawerOpen(true);
            }}
          >
            + Add Category
          </Button>
        </div>
      </div>

      {/* Categories Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th style={{ width: "60px" }}>ID</th>
              <th>Category Name</th>
              <th style={{ width: "100px" }}>Status</th>
              <th style={{ width: "200px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((cat) => (
                <tr key={cat.id}>
                  <td>{cat.id}</td>
                  <td>{cat.name}</td>
                  <td>
                    <span
                      className={`badge ${
                        cat.status === "Active" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {cat.status}
                    </span>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(cat)}
                    >
                      Edit
                    </Button>
                    <IconButton
                      size="small"
                      className="me-2"
                      onClick={() => handleView(cat)}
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
                <td colSpan="4" className="text-center text-muted">
                  No matching categories found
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
              <h4>Category Details</h4>
              <p>
                <b>Name:</b> {editData?.name}
              </p>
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
                {mode === "edit" ? "Edit Category" : "Add New Category"}
              </h4>

              <form onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                  <label>Category Name</label>
                  <input
                    type="text"
                    name="name"
                    className={`form-control ${
                      formik.touched.name && formik.errors.name
                        ? "is-invalid"
                        : ""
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
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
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

export default ManageCategories;
