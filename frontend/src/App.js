import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Homepage from "./pages/Homepage";
import BlogDetails from "./pages/BlogDetails";
import AddBlog from "./pages/AddBlog";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";

export default function App() {
  const [view, setView] = useState("home"); // home, blog-details, add-blog, signin, signup
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [globalError, setGlobalError] = useState("");
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setGlobalError("");
    setView("home");
  };

  const handleSelectBlog = (id) => {
    setSelectedBlogId(id);
    setView("blog-details");
  };

  return (
    <>
      <Navbar user={user} error={globalError} onViewChange={setView} />
      <div class="pb-5">
        {view === "home" && <Homepage onSelectBlog={handleSelectBlog} />}
        {view === "blog-details" && <BlogDetails blogId={selectedBlogId} user={user} onViewChange={setView} />}
        {view === "add-blog" && <AddBlog onAddSuccess={() => setView("home")} />}
        {view === "signin" && <Signin onAuthSuccess={handleAuthSuccess} onViewChange={setView} />}
        {view === "signup" && <Signup onViewChange={setView} />}
      </div>
    </>
  );
}