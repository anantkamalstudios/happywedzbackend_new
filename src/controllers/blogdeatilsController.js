// controllers/blogdeatilsController.js
// const path = require("path");
// const { BlogDetail } = require("../models");
// require("dotenv").config();

// const BASE_URL = process.env.BASE_URL || `https://happywedz.com:${process.env.PORT || 5000}`;
// const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads/blogs";

// // Helper: convert filename to full URL
// const fileUrl = (filename) => {
//   if (!filename) return null;
//   if (filename.startsWith("http")) return filename;
//   const urlPath = "/" + UPLOAD_DIR.replace(/^\/+/, "");
//   return `${BASE_URL}${urlPath}/${filename}`;
// };

// // CREATE blog
// exports.createBlog = async (req, res) => {
//   try {
//     const body = req.body || {};
//     const {
//       title = "",
//       shortDescription = "",
//       author = "",
//       category = "",
//       readTime = "",
//       status = "Published",
//       section = null
//     } = body;

//     // Parse fullDescription
//     let fullDescription = [];
//     if (body.fullDescription) {
//       try {
//         fullDescription =
//           typeof body.fullDescription === "string"
//             ? JSON.parse(body.fullDescription)
//             : body.fullDescription;
//       } catch {
//         fullDescription = String(body.fullDescription)
//           .split(/\r?\n|\|/)
//           .map((s) => s.trim())
//           .filter(Boolean);
//       }
//     }

//     if (body["fullDescription[]"]) {
//       const extra = body["fullDescription[]"];
//       if (Array.isArray(extra)) {
//         fullDescription = fullDescription.concat(extra);
//       } else {
//         fullDescription.push(extra);
//       }
//     }

//     // Parse tags
//     let tags = [];
//     if (body.tags) {
//       try {
//         tags = typeof body.tags === "string" ? JSON.parse(body.tags) : body.tags;
//       } catch {
//         tags = String(body.tags)
//           .split(",")
//           .map((t) => t.trim())
//           .filter(Boolean);
//       }
//     }

//     // Handle uploaded images
//     const uploadedFiles = req.files || [];
//     const imagesFilenames = uploadedFiles.map((f) => f.filename);

//     // Create blog
//     const blog = await BlogDetail.create({
//       title,
//       shortDescription,
//       fullDescription,
//       images: imagesFilenames,
//       author,
//       authorImage: null,
//       category,
//       tags,
//       readTime,
//       status
//     });

//     const result = blog.toJSON();
//     result.images = (result.images || []).map(fileUrl);
//     if (result.authorImage) result.authorImage = fileUrl(result.authorImage);

//     return res.status(201).json({ success: true, data: result });
//   } catch (err) {
//     console.error("createBlog error:", err);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };

// // GET all blogs (summary)
// exports.getAllBlogs = async (req, res) => {
//   try {
//     const blogs = await BlogDetail.findAll({ order: [["createdDate", "DESC"]] });

//     const list = blogs.map((b) => {
//       const obj = b.toJSON();
//       return {
//         id: obj.id,
//         title: obj.title,
//         shortDescription: obj.shortDescription,
//         image: obj.images?.length ? fileUrl(obj.images[0]) : null,
//         author: obj.author,
//         postDate: obj.createdDate
//       };
//     });

//     return res.json({ success: true, data: list });
//   } catch (err) {
//     console.error("getAllBlogs error:", err);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };

// // GET blog by ID (detailed view)
// exports.getBlogById = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const blog = await BlogDetail.findByPk(id);
//     if (!blog) {
//       return res.status(404).json({ success: false, message: "Blog not found" });
//     }

//     const obj = blog.toJSON();
//     obj.images = (obj.images || []).map(fileUrl);
//     if (obj.authorImage) obj.authorImage = fileUrl(obj.authorImage);

//     return res.json({ success: true, data: obj });
//   } catch (err) {
//     console.error("getBlogById error:", err);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };




// controllers/blogdetailsController.js
const path = require("path");
const { BlogDetail } = require("../models");
require("dotenv").config();

const BASE_URL = process.env.BASE_URL || `https://happywedz.com:${process.env.PORT || 5000}`;
const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads/blogs";

// Helper: convert filename to full URL
const fileUrl = (filename) => {
  if (!filename) return null;
  if (filename.startsWith("http")) return filename;
  const urlPath = "/" + UPLOAD_DIR.replace(/^\/+/, "");
  return `${BASE_URL}${urlPath}/${filename}`;
};

// CREATE blog
exports.createBlog = async (req, res) => {
  try {
    const body = req.body || {};
    const {
      title = "",
      shortDescription = "",
      author = "",
      category = "",
      readTime = "",
      status = "Published",
      section = null
    } = body;

    // Parse fullDescription
    let fullDescription = [];
    if (body.fullDescription) {
      try {
        fullDescription =
          typeof body.fullDescription === "string"
            ? JSON.parse(body.fullDescription)
            : body.fullDescription;
      } catch {
        fullDescription = String(body.fullDescription)
          .split(/\r?\n|\|/)
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }

    if (body["fullDescription[]"]) {
      const extra = body["fullDescription[]"];
      if (Array.isArray(extra)) {
        fullDescription = fullDescription.concat(extra);
      } else {
        fullDescription.push(extra);
      }
    }

    // Parse tags
    let tags = [];
    if (body.tags) {
      try {
        tags = typeof body.tags === "string" ? JSON.parse(body.tags) : body.tags;
      } catch {
        tags = String(body.tags)
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
      }
    }

    // Handle uploaded images
    const uploadedFiles = req.files || [];
    const imagesFilenames = uploadedFiles.map((f) => f.filename);

    // Create blog
    const blog = await BlogDetail.create({
      title,
      shortDescription,
      fullDescription,
      images: imagesFilenames,
      author,
      authorImage: null,
      category,
      tags,
      readTime,
      status
    });

    const result = blog.toJSON();
    result.images = (result.images || []).map(fileUrl);
    if (result.authorImage) result.authorImage = fileUrl(result.authorImage);

    return res.status(201).json({ success: true, data: result });
  } catch (err) {
    console.error("createBlog error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET all blogs (summary)
exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await BlogDetail.findAll({ order: [["createdDate", "DESC"]] });

    const list = blogs.map((b) => {
      const obj = b.toJSON();
      return {
        id: obj.id,
        title: obj.title,
        shortDescription: obj.shortDescription,
        image: obj.images?.length ? fileUrl(obj.images[0]) : null,
        author: obj.author,
        postDate: obj.createdDate
      };
    });

    return res.json({ success: true, data: list });
  } catch (err) {
    console.error("getAllBlogs error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET blog by ID (detailed view)
exports.getBlogById = async (req, res) => {
  try {
    const id = req.params.id;
    const blog = await BlogDetail.findByPk(id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    const obj = blog.toJSON();
    obj.images = (obj.images || []).map(fileUrl);
    if (obj.authorImage) obj.authorImage = fileUrl(obj.authorImage);

    return res.json({ success: true, data: obj });
  } catch (err) {
    console.error("getBlogById error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ UPDATE blog
exports.updateBlog = async (req, res) => {
  try {
    const id = req.params.id;
    const blog = await BlogDetail.findByPk(id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    const body = req.body || {};
    const {
      title,
      shortDescription,
      author,
      category,
      readTime,
      status,
      fullDescription,
      tags
    } = body;

    // Handle uploaded images
    let updatedImages = blog.images || [];
    const uploadedFiles = req.files || [];
    if (uploadedFiles.length) {
      updatedImages = updatedImages.concat(uploadedFiles.map((f) => f.filename));
    }

    // Parse fullDescription
    let fullDesc = fullDescription;
    if (typeof fullDescription === "string") {
      try {
        fullDesc = JSON.parse(fullDescription);
      } catch {
        fullDesc = fullDescription.split(/\r?\n|\|/).map((s) => s.trim()).filter(Boolean);
      }
    }

    // Parse tags
    let tagList = tags;
    if (typeof tags === "string") {
      try {
        tagList = JSON.parse(tags);
      } catch {
        tagList = tags.split(",").map((t) => t.trim()).filter(Boolean);
      }
    }

    await blog.update({
      title: title ?? blog.title,
      shortDescription: shortDescription ?? blog.shortDescription,
      fullDescription: fullDesc ?? blog.fullDescription,
      images: updatedImages,
      author: author ?? blog.author,
      category: category ?? blog.category,
      tags: tagList ?? blog.tags,
      readTime: readTime ?? blog.readTime,
      status: status ?? blog.status,
    });

    const result = blog.toJSON();
    result.images = (result.images || []).map(fileUrl);
    if (result.authorImage) result.authorImage = fileUrl(result.authorImage);

    return res.json({ success: true, message: "Blog updated successfully", data: result });
  } catch (err) {
    console.error("updateBlog error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ DELETE blog
exports.deleteBlog = async (req, res) => {
  try {
    const id = req.params.id;
    const blog = await BlogDetail.findByPk(id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    await blog.destroy();
    return res.json({ success: true, message: "Blog deleted successfully" });
  } catch (err) {
    console.error("deleteBlog error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
















