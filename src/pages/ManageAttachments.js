import React, { useState } from "react";
import { Drawer, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button } from "react-bootstrap";
import swal from "sweetalert";
import { useFormik } from "formik";
import * as Yup from "yup";

// ✅ Validation schema
const validationSchema = Yup.object({
  fileName: Yup.string().required("File name is required"),
  type: Yup.string().required("Type is required"),
  size: Yup.string().required("Size is required"),
  date: Yup.date().required("Upload date is required"),
});

const ManageAttachments = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [mode, setMode] = useState("add"); // add | edit | view
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Attachments state
  const [attachments, setAttachments] = useState([
    { id: 1, fileName: "nature.jpg", type: "Image", size: "2 MB", date: "2025-07-28" },
    { id: 2, fileName: "report.pdf", type: "PDF", size: "1.2 MB", date: "2025-07-25" },
  ]);

  // ✅ Search filter
  const filteredAttachments = attachments.filter(
    (a) =>
      a.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.size.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.date.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ SweetAlert confirm drawer close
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
  const handleEdit = (item) => {
    setMode("edit");
    setEditData(item);
    formik.setValues({
      fileName: item.fileName,
      type: item.type,
      size: item.size,
      date: item.date,
    });
    setDrawerOpen(true);
  };

  // ✅ View
  const handleView = (item) => {
    setMode("view");
    setEditData(item);
    setDrawerOpen(true);
  };

  // ✅ Delete
  const handleDelete = (id) => {
    swal({
      title: "Are you sure?",
      text: "This attachment will be deleted!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        setAttachments(attachments.filter((a) => a.id !== id));
        swal("Deleted!", "Attachment removed successfully", "success");
      }
    });
  };

  // ✅ Formik
  const formik = useFormik({
    initialValues: { fileName: "", type: "Image", size: "", date: "" },
    validationSchema,
    onSubmit: (values) => {
      if (mode === "edit") {
        const updated = attachments.map((a) =>
          a.id === editData.id ? { ...a, ...values } : a
        );
        setAttachments(updated);
        swal("Updated!", "Attachment updated successfully", "success");
      } else {
        const newAttachment = {
          id: attachments.length + 1,
          ...values,
        };
        setAttachments([...attachments, newAttachment]);
        swal("Saved!", "New attachment added successfully", "success");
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
        <h3 className="mb-0">Manage Attachments</h3>

        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2">
          {/* Search Box */}
          <div className="input-group" style={{ width: "100%", maxWidth: "250px" }}>
            <span className="input-group-text bg-light">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search attachments..."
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
            + Add Attachment
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>File Name</th>
              <th>Type</th>
              <th>Size</th>
              <th>Uploaded On</th>
              <th style={{ width: "200px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttachments.length > 0 ? (
              filteredAttachments.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.fileName}</td>
                  <td>{item.type}</td>
                  <td>{item.size}</td>
                  <td>{item.date}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </Button>
                    <IconButton
                      size="small"
                      className="me-2"
                      onClick={() => handleView(item)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No matching attachments found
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
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: '100%', sm: 350 },
            padding: 2.5,
            position: 'relative',
          },
        }}
      >
        <div>
          <IconButton
            onClick={handleCloseWithConfirm}
            style={{ position: "absolute", top: 10, right: 10, color: "red" }}
          >
            <CloseIcon />
          </IconButton>

          {mode === "view" ? (
            <>
              <h4>Attachment Details</h4>
              <p><b>File Name:</b> {editData?.fileName}</p>
              <p><b>Type:</b> {editData?.type}</p>
              <p><b>Size:</b> {editData?.size}</p>
              <p><b>Date:</b> {editData?.date}</p>
            </>
          ) : (
            <>
              <h4 style={{ marginTop: 0 }}>
                {mode === "edit" ? "Edit Attachment" : "Add New Attachment"}
              </h4>

              <form onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                  <label>File Name</label>
                  <input
                    type="text"
                    name="fileName"
                    className={`form-control ${
                      formik.touched.fileName && formik.errors.fileName
                        ? "is-invalid"
                        : ""
                    }`}
                    value={formik.values.fileName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.fileName && formik.errors.fileName && (
                    <div className="invalid-feedback">{formik.errors.fileName}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label>Type</label>
                  <select
                    name="type"
                    className={`form-select ${
                      formik.touched.type && formik.errors.type ? "is-invalid" : ""
                    }`}
                    value={formik.values.type}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  >
                    <option value="Image">Image</option>
                    <option value="PDF">PDF</option>
                    <option value="Document">Document</option>
                  </select>
                  {formik.touched.type && formik.errors.type && (
                    <div className="invalid-feedback">{formik.errors.type}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label>Size</label>
                  <input
                    type="text"
                    name="size"
                    className={`form-control ${
                      formik.touched.size && formik.errors.size ? "is-invalid" : ""
                    }`}
                    value={formik.values.size}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={mode === "view"}
                  />
                  {formik.touched.size && formik.errors.size && (
                    <div className="invalid-feedback">{formik.errors.size}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label>Upload Date</label>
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

export default ManageAttachments;
