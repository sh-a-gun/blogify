import React, { useState, useEffect } from "react";
import API from "../services/api";

export default function BlogDetails({ blogId, user, onViewChange }) {
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadDetails();
  }, [blogId]);

  const loadDetails = async () => {
    try {
      const res = await API.get(`/api/v1/blog/${blogId}`);
      setBlog(res.data.blog);
      setComments(res.data.comments || []);
    } catch (err) {
      setError("Unable to process individual blog details query parameters.");
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await API.post(`/api/v1/blog/comment/${blogId}`, { content: newComment });
      setNewComment("");
      loadDetails();
    } catch (err) {
      setError("Could not write requested text transaction data element.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to permanently remove this article?")) return;

    try {
      await API.delete(`/api/v1/blog/${blogId}`);
      if (onViewChange) {
        onViewChange("home");
      } else {
        window.location.reload();
      }
    } catch (err) {
      setError("Could not complete the request to remove this data node.");
    }
  };

  if (error) return <div class="container mt-4"><div class="alert alert-danger">{error}</div></div>;
  if (!blog) return <div class="container text-center py-5"><div class="spinner-border text-primary"></div></div>;

  // Extract string IDs cleanly for an absolute fallback check
  const loggedInUserId = user?._id || user?.id || "";
  const articleCreatorId = blog.createdBy?._id || blog.createdBy || "";
  const isAuthor = loggedInUserId && articleCreatorId && String(loggedInUserId) === String(articleCreatorId);

  return (
    <div class="container mb-5" style={{ maxWidth: "800px" }}>
      
      {/* Visual Debug Box — Tells us exactly why it's hiding */}
      <div class="alert alert-info mt-4 p-2 small font-monospace">
        <div><strong>Logged-In User ID:</strong> {JSON.stringify(user)}</div>
        <div><strong>Article Creator Payload:</strong> {JSON.stringify(blog.createdBy)}</div>
        <div><strong>Match Result:</strong> {isAuthor ? "✅ MATCHED" : "❌ MISMATCHED"}</div>
      </div>

      <div class="d-flex justify-content-between align-items-center mb-3 mt-3">
        <h1 class="display-4 fw-bold text-dark m-0">{blog.title}</h1>
        
        {/* Universal Absolute String Fallback Check */}
        {isAuthor && (
          <button class="btn btn-danger fw-bold shadow-sm" onClick={handleDelete}>
            Delete Article
          </button>
        )}
      </div>
      
      <div class="d-flex align-items-center mb-4 p-3 bg-white border rounded shadow-sm">
        <img 
          src={blog.createdBy?.profileImageURL ? `http://localhost:5000${blog.createdBy.profileImageURL}` : "https://api.dicebear.com/7.x/bottts/svg?seed=default"} 
          onError={(e) => { e.target.onerror = null; e.target.src = "https://api.dicebear.com/7.x/bottts/svg?seed=default"; }}
          class="rounded-circle me-3 border border-2 border-primary" 
          width="50" 
          height="50"
          alt="Avatar" 
        />
        <div>
          <h6 class="m-0 fw-bold">{blog.createdBy?.fullName || "Unknown Author"}</h6>
          <small class="text-muted">Platform Contributor ({blog.createdBy?.role || "User"})</small>
        </div>
      </div>

      <img 
        src={blog.coverImageURL ? `http://localhost:5000${blog.coverImageURL}` : "https://via.placeholder.com/1200x600"} 
        class="img-fluid rounded-3 shadow-sm mb-4 w-100" 
        style={{ maxHeight: "450px", objectFit: "cover" }} 
        alt="Main Display Banner"
      />

      <div class="bg-white p-4 border rounded shadow-sm mb-5">
        <p class="fs-5 text-secondary lh-base" style={{ whiteSpace: "pre-wrap" }}>{blog.body}</p>
      </div>

      <hr />

      <h3 class="fw-bold mb-4 mt-5">Comments ({comments.length})</h3>

      {user ? (
        <form onSubmit={handleCommentSubmit} class="card p-3 shadow-sm border-0 mb-4 bg-white">
          <div class="input-group">
            <input
              type="text"
              class="form-control"
              placeholder="Enter your comment text securely..."
              value={newComment}
              required
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button class="btn btn-primary fw-bold px-4" type="submit">Add</button>
          </div>
        </form>
      ) : (
        <div class="alert alert-warning border-0 shadow-sm mb-4">Please sign in to participate in the comments section.</div>
      )}

      <div class="mt-3">
        {comments.map((comment) => (
          <div key={comment._id} class="d-flex align-items-start p-3 mb-2 bg-white border rounded shadow-sm">
            <img 
              src={comment.createdBy?.profileImageURL ? `http://localhost:5000${comment.createdBy.profileImageURL}` : "https://api.dicebear.com/7.x/bottts/svg?seed=initials"} 
              onError={(e) => { e.target.onerror = null; e.target.src = "https://api.dicebear.com/7.x/bottts/svg?seed=initials"; }}
              class="rounded-circle me-3 border" 
              width="40" 
              height="40" 
              alt="Avatar" 
            />
            <div>
              <span class="fw-bold d-block text-dark small">{comment.createdBy?.fullName}</span>
              <p class="m-0 text-secondary mt-1 text-break" style={{ whiteSpace: "pre-wrap" }}>{comment.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}