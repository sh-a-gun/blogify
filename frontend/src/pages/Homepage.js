import React, { useState, useEffect } from "react";
import API from "../services/api";

export default function Homepage({ onSelectBlog }) {
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/api/v1/blog")
      .then((res) => setBlogs(res.data))
      .catch(() => setError("Failed to pull synchronizations from data network base."));
  }, []);

  return (
    <div class="container mt-3">
      {error && <div class="alert alert-danger shadow-sm border-0">{error}</div>}
      <h2 class="fw-bold text-dark mb-4">Latest Articles</h2>
      <div class="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
        {blogs.map((blog) => (
          <div class="col" key={blog._id}>
            <div class="card h-100 shadow-sm rounded-3 overflow-hidden bg-white">
              <img 
                src={blog.coverImageURL ? `http://localhost:5000${blog.coverImageURL}` : "https://via.placeholder.com/600x400"} 
                class="card-img-top" 
                alt="Cover Image"
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div class="card-body d-flex flex-column justify-content-between">
                <h5 class="card-title fw-bold text-dark text-truncate mb-3">{blog.title}</h5>
                <button class="btn btn-primary btn-sm w-100 fw-bold shadow-sm" onClick={() => onSelectBlog(blog._id)}>
                  View Article
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {blogs.length === 0 && !error && (
        <div class="text-center py-5 text-muted bg-white border rounded shadow-sm mt-4">
          No articles published yet on this instance.
        </div>
      )}
    </div>
  );
}