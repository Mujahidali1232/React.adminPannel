import React, { useState } from "react";
import { Table, Button, Card } from "react-bootstrap";
import { Drawer, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import swal from "sweetalert";
import { useFormik } from "formik";

function ManagePosts() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [mode, setMode] = useState("add"); // add | edit | view
  const [searchTerm, setSearchTerm] = useState("");

  // Posts state
  const [posts, setPosts] = useState([
    { id: 1, title: "Introduction to React", author: "John", date: "2025-08-01", status: "Published" },
    { id: 2, title: "Learning JavaScript", author: "Jane Smith", date: "2025-08-02", status: "Draft" },
    { id: 3, title: "Advanced CSS Tricks", author: "Alex Lee", date: "2025-08-03", status: "Published" }
  ]);

  // Filter posts by search term
  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.status.toLowerCase().includes(searchTerm.toLowerCase())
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

  const handleEdit = (post) => {
    setMode("edit");
    setEditData(post);
    formik.setValues(post);
    setDrawerOpen(true);
  };

  const handleView = (post) => {
    setMode("view");
    setEditData(post);
    setDrawerOpen(true);
  };

  const formik = useFormik({
    initialValues: {
      id: null,
      title: "",
      author: "",
      date: "",
      status: "Published",
    },
    validate: (values) => {
      const errors = {};
      if (!values.title) errors.title = "Title is required";
      if (!values.author) errors.author = "Author is required";
      else if (values.author.length < 5) errors.author = "Author name must be at least 5 letters";
      if (!values.date) errors.date = "Date is required";
      return errors;
    },
    onSubmit: (values) => {
      if (mode === "edit") {
        const updatedPosts = posts.map((p) => (p.id === editData.id ? { ...values, id: editData.id } : p));
        setPosts(updatedPosts);
        swal("Updated!", "Post updated successfully.", "success");
      } else {
        const newPost = { ...values, id: posts.length + 1 };
        setPosts([...posts, newPost]);
        swal("Saved!", "New post added successfully.", "success");
      }
      setDrawerOpen(false);
      setEditData(null);
      formik.resetForm();
    },
  });

  return (
    <Card>
      <Card.Body>
        {/* Heading + Search + Add Button */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="mb-0">Manage Posts</h3>

          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2">
            {/* Search Box */}
            <div className="input-group" style={{ width: "100%", maxWidth: "250px" }}>
              <span className="input-group-text bg-light">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Add Post Button */}
            <Button
              variant="primary"
              onClick={() => {
                setMode("add");
                setEditData(null);
                formik.resetForm();
                setDrawerOpen(true);
              }}
            >
              + Add Post
            </Button>
          </div>
        </div>

        {/* Posts Table */}
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead className="table-light">
              <tr>
                <th style={{ width: "60px" }}>#</th>
                <th>Title</th>
                <th>Author</th>
                <th>Date</th>
                <th>Status</th>
                <th style={{ width: "200px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <tr key={post.id}>
                    <td>{post.id}</td>
                    <td>{post.title}</td>
                    <td>{post.author}</td>
                    <td>{post.date}</td>
                    <td>
                      <span className={`badge ${post.status === "Published" ? "bg-success" : "bg-secondary"}`}>
                        {post.status}
                      </span>
                    </td>
                    <td>
                      <Button size="sm" variant="warning" className="me-2" onClick={() => handleEdit(post)}>
                        Edit
                      </Button>
                      <IconButton size="small" className="me-2" onClick={() => handleView(post)}>
                        <VisibilityIcon />
                      </IconButton>
                      <Button size="sm" variant="danger">Delete</Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    No matching posts found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* Drawer */}
        <Drawer anchor="right" open={drawerOpen} onClose={(event, reason) => {
          if (reason === "backdropClick" || reason === "escapeKeyDown") handleCloseWithConfirm();
        }}>
          <div style={{ width: 350, padding: 20, position: "relative" }}>
            <IconButton
              onClick={handleCloseWithConfirm}
              style={{ position: "absolute", top: 10, right: 10, color: "red" }}
            >
              <CloseIcon />
            </IconButton>

            {mode === "view" ? (
              <>
                <h4>Post Details</h4>
                <p><b>Title:</b> {editData?.title}</p>
                <p><b>Author:</b> {editData?.author}</p>
                <p><b>Date:</b> {editData?.date}</p>
                <p><b>Status:</b> {editData?.status}</p>
              </>
            ) : (
              <>
                <h4 style={{ marginTop: 0 }}>{mode === "edit" ? "Edit Post" : "Add New Post"}</h4>

                <form onSubmit={formik.handleSubmit}>
                  <div className="mb-3">
                    <label>Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formik.values.title}
                      onChange={formik.handleChange}
                      className={`form-control ${formik.touched.title && formik.errors.title ? "is-invalid" : ""}`}
                      disabled={mode === "view"}
                    />
                    {formik.touched.title && formik.errors.title && (
                      <div className="invalid-feedback">{formik.errors.title}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label>Author</label>
                    <input
                      type="text"
                      name="author"
                      value={formik.values.author}
                      onChange={formik.handleChange}
                      className={`form-control ${formik.touched.author && formik.errors.author ? "is-invalid" : ""}`}
                      disabled={mode === "view"}
                    />
                    {formik.touched.author && formik.errors.author && (
                      <div className="invalid-feedback">{formik.errors.author}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label>Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formik.values.date}
                      onChange={formik.handleChange}
                      className={`form-control ${formik.touched.date && formik.errors.date ? "is-invalid" : ""}`}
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
                      value={formik.values.status}
                      onChange={formik.handleChange}
                      className="form-select"
                      disabled={mode === "view"}
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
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
      </Card.Body>
    </Card>
  );
}

export default ManagePosts;
