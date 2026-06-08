import React from "react";

export default function Navbar({ user, error, onViewChange }) {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <>
      <nav class="navbar navbar-expand-lg bg-dark navbar-dark mb-4 shadow-sm" data-bs-theme="dark">
        <div class="container-fluid">
          <span class="navbar-brand fw-bold fs-3 ps-2" style={{ cursor: "pointer" }} onClick={() => onViewChange("home")}>
            Blogify
          </span>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavDropdown">
            <ul class="navbar-nav ms-auto pe-2">
              <li class="nav-item">
                <button class="nav-link btn btn-link text-start active" onClick={() => onViewChange("home")}>Home</button>
              </li>
              {user ? (
                <>
                  <li class="nav-item">
                    <button class="nav-link btn btn-link text-start" onClick={() => onViewChange("add-blog")}>Add Blog</button>
                  </li>
                  <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle text-info fw-bold text-capitalize" href="#" role="button" data-bs-toggle="dropdown">
                      {user.fullName}
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end shadow border-0">
                      <li>
                        <button class="dropdown-item text-danger fw-bold" onClick={handleLogout}>Logout</button>
                      </li>
                    </ul>
                  </li>
                </>
              ) : (
                <>
                  <li class="nav-item">
                    <button class="nav-link btn btn-link text-start" onClick={() => onViewChange("signup")}>Create Account</button>
                  </li>
                  <li class="nav-item">
                    <button class="nav-link btn btn-link text-start fw-bold text-primary" onClick={() => onViewChange("signin")}>Signin</button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {error && (
        <div class="container">
          <div class="alert alert-danger shadow-sm border-0" role="alert">
            {error}
          </div>
        </div>
      )}
    </>
  );
}