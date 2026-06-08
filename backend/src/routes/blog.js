const { Router } = require("express");
const multer = require("multer");
const path = require("path");

const Blog = require("../models/blog");
const Comment = require("../models/comment");

const router = Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads/`));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName);
  },
});

const upload = multer({ storage: storage });

// 1. Fetch all blogs for the home screen
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find({}).populate("createdBy");
    return res.json(blogs);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 2. Fetch a single blog by ID
router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("createdBy");
    const comments = await Comment.find({ blogId: req.params.id }).populate("createdBy");
    return res.json({ blog, comments });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 3. Create a comment
router.post("/comment/:blogId", async (req, res) => {
  try {
    const comment = await Comment.create({
      content: req.body.content,
      blogId: req.params.blogId,
      createdBy: req.user._id,
    });
    return res.json(comment);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 4. Create a blog post
router.post("/", upload.single("coverImage"), async (req, res) => {
  try {
    const { title, body } = req.body;

    const coverImageURL = req.file ? `/uploads/${req.file.filename}` : "";

    const blog = await Blog.create({
      body,
      title,
      createdBy: req.user._id,
      coverImageURL,
    });
    return res.json(blog);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 5. Delete a blog post
router.delete("/:id", async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized: Please log in first." });
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ error: "Blog post not found." });
    }

    // Only allow the creator of the blog to delete it
    if (blog.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Forbidden: You can only delete your own posts." });
    }

    await Blog.findByIdAndDelete(req.params.id);
    
    
    await Comment.deleteMany({ blogId: req.params.id });

    return res.json({ success: true, message: "Blog deleted successfully." });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

module.exports = router;