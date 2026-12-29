const express = require("express");
const Blog = require("../models/Blog");
const protect = require("../middleware/auth");

const router = express.Router();

// GET /api/blogs - list blogs
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name")
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch blogs.", error: error.message });
  }
});

// POST /api/blogs - create a blog (login required)
router.post("/", protect, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required." });
    }

    const blog = await Blog.create({
      title: title.trim(),
      content: content.trim(),
      author: req.user.id
    });

    const savedBlog = await blog.populate("author", "name");
    res.status(201).json({ message: "Blog created successfully.", blog: savedBlog });
  } catch (error) {
    res.status(500).json({ message: "Could not create blog.", error: error.message });
  }
});

module.exports = router;
