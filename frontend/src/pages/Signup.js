import React, { useState } from "react";
import API from "../services/api";

export default function Signup({ onViewChange }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/api/v1/user/signup", { fullName, email, password });
      onViewChange("signin");
    } catch (err) {
      setError("Registration error. Check network state specifications.");
    }
  };

  return (
    <div class="container" style={{ maxWidth: "450px" }}>
      {error && <div class="alert alert-danger mt-4 shadow-sm border-0">{error}</div>}
      <div class="card shadow border-0 p-4 bg-white mt-5">
        <h3 class="fw-bold text-center mb-3 text-dark">Create Account</h3>
        <form onSubmit={handleSubmit}>
          <div class="mb-3">
            <label class="form-label fw-bold text-secondary">Full Name</label>
            <input type="text" class="form-control" placeholder="John Doe" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold text-secondary">Email address</label>
            <input type="email" class="form-control" placeholder="name@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <div id="emailHelp" class="form-text text-muted small">We'll use this address for identity verification tokens.</div>
          </div>
          <div class="mb-4">
            <label class="form-label fw-bold text-secondary">Password Configuration</label>
            <input type="password" class="form-control" placeholder="Minimum 6 characters" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" class="btn btn-success w-100 fw-bold py-2 shadow-sm">Submit Registration</button>
          <div class="text-center mt-3 text-muted small">
            Already registered? <span class="text-primary fw-bold" style={{ cursor: "pointer", textDecoration: "underline" }} onClick={() => onViewChange("signin")}>Sign In</span>
          </div>
        </form>
      </div>
    </div>
  );
}