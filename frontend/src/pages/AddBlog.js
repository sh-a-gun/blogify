import React, { useState } from "react";
import API from "../services/api";

export default function AddBlog({ onAddSuccess }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  // Create a FormData object instead of a raw JSON object
  const formData = new FormData();
  formData.append("title", title);
  formData.append("body", body);
  
  // Get the file instance from your file input field element
  const fileInput = document.querySelector('input[type="file"]');
  if (fileInput && fileInput.files[0]) {
    formData.append("coverImage", fileInput.files[0]);
  }

  try {
    // Send with the correct Multi-part headers automatically handled by FormData
    await API.post("/api/v1/blog", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    onAddSuccess();
  } catch (err) {
    setError("Error uploading data modules.");
  }
};

  return (
    <div class="container" style={{ maxWidth: "650px" }}>
      <div class="card shadow p-4 border-0 bg-white mt-3">
        <h3 class="fw-bold mb-4 text-dark text-center">Publish New Article</h3>
        {error && <div class="alert alert-danger border-0">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div class="mb-3">
            <label class="form-label fw-bold text-secondary">Cover Banner Image</label>
            <input type="file" class="form-control" accept="image/*" required onChange={(e) => setFile(e.target.files[0])} />
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold text-secondary">Blog Post Title</label>
            <input type="text" class="form-control" placeholder="Enter title text..." required value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold text-secondary">Body Narrative Content</label>
            <textarea class="form-control" rows="6" placeholder="Write your full article layout here..." required value={body} onChange={(e) => setBody(e.target.value)}></textarea>
          </div>
          <button type="submit" class="btn btn-primary w-100 fw-bold mt-2 py-2 shadow-sm">Submit Execution</button>
        </form>
      </div>
    </div>
  );
}