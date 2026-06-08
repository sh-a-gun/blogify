import React, { useState } from "react";
import API from "../services/api";

export default function Signin({ onAuthSuccess, onViewChange }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/api/v1/user/signin", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      onAuthSuccess(res.data.user);
    } catch (err) {
      setError("Incorrect Email or Password");
    }
  };

  return (
    <div class="container" style={{ maxWidth: "450px" }}>
      {error && <div class="alert alert-danger mt-4 shadow-sm border-0">{error}</div>}
      <div class="card shadow border-0 p-4 bg-white mt-5">
        <h3 class="fw-bold text-center mb-3 text-dark">Sign In</h3>
        <form onSubmit={handleSubmit}>
          <div class="mb-3">
            <label class="form-label fw-bold text-secondary">Email address</label>
            <input type="email" class="form-control" placeholder="name@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <div id="emailHelp" class="form-text text-muted small">We'll never share your credentials profile.</div>
          </div>
          <div class="mb-4">
            <label class="form-label fw-bold text-secondary">Password</label>
            <input type="password" class="form-control" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" class="btn btn-primary w-100 fw-bold py-2 shadow-sm">Submit</button>
          <div class="text-center mt-3 text-muted small">
            New here? <span class="text-primary fw-bold" style={{ cursor: "pointer", textDecoration: "underline" }} onClick={() => onViewChange("signup")}>Register an account</span>
          </div>
        </form>
      </div>
    </div>
  );
}