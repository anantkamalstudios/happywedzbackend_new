// const { Blog } = require("../models");

// /**
//  * Create Hero Section (only one allowed)
//  */
// exports.createHero = async (req, res) => {
//     try {
//         const heroExists = await Blog.findOne({ where: { type: "hero" } });
//         if (heroExists) {
//             return res.status(400).json({ message: "Hero already exists" });
//         }

//         const { heroTitle, heroSubtitle } = req.body;
//         const hero = await Blog.create({
//             type: "hero",
//             heroTitle,
//             heroSubtitle,
//             postTitle: null,
//             postCategory: null,
//             postDescription: null,
//             postTags: null,
//             status: null,
//             images: null,
//         });

//         res.status(201).json(hero);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// /**
//  * Create Post
//  */
// exports.createPost = async (req, res) => {
//     try {
//         const { postTitle, postCategory, postDescription, postTags, status, images } = req.body;

//         const post = await Blog.create({
//             type: "post",
//             heroTitle: null,
//             heroSubtitle: null,
//             postTitle,
//             postCategory,
//             postDescription,
//             postTags,
//             status,
//             images,
//         });

//         res.status(201).json(post);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// /**
//  * Get All Blogs
//  */
// exports.getAll = async (req, res) => {
//     try {
//         const blogs = await Blog.findAll();
//         res.json(blogs);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// /**
//  * Get Blog By ID (Blog Details Page)
//  */
// exports.getById = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const blog = await Blog.findByPk(id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         res.json(blog);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// /**
//  * Update Blog
//  */
// exports.update = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const blog = await Blog.findByPk(id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         await blog.update(req.body);
//         res.json(blog);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// /**
//  * Delete Blog
//  */
// exports.remove = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const blog = await Blog.findByPk(id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         await blog.destroy();
//         res.json({ message: "Blog deleted" });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };
// const { Blog } = require("../models");
// const fs = require("fs");
// const path = require("path");

// /**
//  * Create Hero or Post
//  */
// exports.create = async (req, res) => {
//     try {
//         const { section } = req.body;

//         if (section === "hero") {
//             // ✅ Only one Hero allowed
//             const heroExists = await Blog.findOne({ where: { type: "hero" } });
//             if (heroExists) {
//                 return res.status(400).json({ message: "Hero already exists" });
//             }

//             const hero = await Blog.create({
//                 type: "hero",
//                 heroTitle: req.body.heroTitle || null,
//                 heroSubtitle: req.body.heroSubtitle || null,
//                 images: null, // no image for hero
//                 postTitle: null,
//                 postCategory: null,
//                 postDescription: null,
//                 postTags: null,
//                 status: null,
//             });

//             return res.status(201).json(hero);
//         }

//         if (section === "post") {
//             const imagePath = req.file ? [`/uploads/blog/${req.file.filename}`] : null;

//             const post = await Blog.create({
//                 type: "post",
//                 heroTitle: null,
//                 heroSubtitle: null,
//                 postTitle: req.body.postTitle || null,
//                 postCategory: req.body.postCategory || null,
//                 postDescription: req.body.postDescription || null,
//                 postTags: req.body.postTags ? req.body.postTags.split(",") : null,
//                 status: req.body.status || "draft",
//                 images: imagePath,
//             });

//             return res.status(201).json(post);
//         }

//         return res.status(400).json({ message: "Invalid section. Must be 'hero' or 'post'" });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// /**
//  * Get all blogs (hero + posts)
//  */
// exports.getAll = async (req, res) => {
//     try {
//         const blogs = await Blog.findAll();
//         res.json(blogs);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// /**
//  * Get blog by ID
//  */
// exports.getById = async (req, res) => {
//     try {
//         const blog = await Blog.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });
//         res.json(blog);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// /**
//  * Update Blog
//  */
// exports.update = async (req, res) => {
//     try {
//         const blog = await Blog.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         const { section } = req.body;

//         if (section === "hero") {
//             await blog.update({
//                 heroTitle: req.body.heroTitle || blog.heroTitle,
//                 heroSubtitle: req.body.heroSubtitle || blog.heroSubtitle,
//             });
//             return res.json(blog);
//         }

//         if (section === "post") {
//             let imagePath = blog.images;
//             if (req.file) {
//                 // delete old image if exists
//                 if (blog.images && blog.images[0]) {
//                     const oldPath = path.join(__dirname, "../", blog.images[0]);
//                     if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
//                 }
//                 imagePath = [`/uploads/blog/${req.file.filename}`];
//             }

//             await blog.update({
//                 postTitle: req.body.postTitle || blog.postTitle,
//                 postCategory: req.body.postCategory || blog.postCategory,
//                 postDescription: req.body.postDescription || blog.postDescription,
//                 postTags: req.body.postTags ? req.body.postTags.split(",") : blog.postTags,
//                 status: req.body.status || blog.status,
//                 images: imagePath,
//             });
//             return res.json(blog);
//         }

//         res.status(400).json({ message: "Invalid section. Must be 'hero' or 'post'" });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// /**
//  * Delete Blog
//  */
// exports.remove = async (req, res) => {
//     try {
//         const blog = await Blog.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         // delete image if post has image
//         if (blog.type === "post" && blog.images && blog.images[0]) {
//             const filePath = path.join(__dirname, "../", blog.images[0]);
//             if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
//         }

//         await blog.destroy();
//         res.json({ message: "Blog deleted successfully" });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };
// const { Blog } = require("../models");
// const fs = require("fs");
// const path = require("path");

// /**
//  * Create Blog (Hero or Post)
//  */
// exports.createBlog = async (req, res) => {
//     try {
//         const { section } = req.body;
//         let newBlog;

//         if (section === "hero") {
//             // ✅ Only one hero allowed
//             const heroExists = await Blog.findOne({ where: { type: "hero" } });
//             if (heroExists) {
//                 return res.status(400).json({ message: "Hero already exists" });
//             }

//             newBlog = await Blog.create({
//                 type: "hero",
//                 heroTitle: req.body.heroTitle || null,
//                 heroSubtitle: req.body.heroSubtitle || null,
//                 images: null,
//             });
//         } else if (section === "post") {
//             const imagePath = req.file ? `/uploads/blog/${req.file.filename}` : null;

//             newBlog = await Blog.create({
//                 type: "post",
//                 postTitle: req.body.postTitle || null,
//                 postCategory: req.body.postCategory || null,
//                 postDescription: req.body.postDescription || null,
//                 postTags: req.body.postTags || null,
//                 status: req.body.status || "draft",
//                 images: imagePath,
//             });
//         } else {
//             return res.status(400).json({ message: "Invalid section (hero or post required)" });
//         }

//         res.status(201).json(newBlog);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };
// // Create Blog (Hero or Post)

// /**
//  * Get All Blogs
//  */
// exports.getAllBlogs = async (req, res) => {
//     try {
//         const blogs = await Blog.findAll();
//         res.json(blogs);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// /**
//  * Get Blog by ID
//  */
// exports.getBlogById = async (req, res) => {
//     try {
//         const blog = await Blog.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });
//         res.json(blog);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// /**
//  * Update Blog
//  */
// exports.updateBlog = async (req, res) => {
//     try {
//         const blog = await Blog.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         if (blog.type === "hero") {
//             await blog.update({
//                 heroTitle: req.body.heroTitle || blog.heroTitle,
//                 heroSubtitle: req.body.heroSubtitle || blog.heroSubtitle,
//             });
//         } else if (blog.type === "post") {
//             let imagePath = blog.images;
//             if (req.file) {
//                 // delete old image
//                 if (blog.images) {
//                     const oldPath = path.join(__dirname, "../", blog.images);
//                     if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
//                 }
//                 imagePath = `/uploads/blog/${req.file.filename}`;
//             }

//             await blog.update({
//                 postTitle: req.body.postTitle || blog.postTitle,
//                 postCategory: req.body.postCategory || blog.postCategory,
//                 postDescription: req.body.postDescription || blog.postDescription,
//                 postTags: req.body.postTags || blog.postTags,
//                 status: req.body.status || blog.status,
//                 images: imagePath,
//             });


//         }

//         res.json(blog);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// /**
//  * Delete Blog
//  */
// exports.deleteBlog = async (req, res) => {
//     try {
//         const blog = await Blog.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         if (blog.images) {
//             const filePath = path.join(__dirname, "../", blog.images);
//             if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
//         }

//         await blog.destroy();
//         res.json({ message: "Blog deleted successfully" });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };
const { Blog } = require("../models");
const fs = require("fs");
const path = require("path");

/**
 * Create or Update Blog (Hero or Post)
 */
exports.createBlog = async (req, res) => {
    try {
        const { section } = req.body;
        let newBlog;

        if (section === "hero") {
            const heroExists = await Blog.findOne({ where: { type: "hero" } });
            if (heroExists) return res.status(400).json({ message: "Hero already exists" });

            newBlog = await Blog.create({
                type: "hero",
                heroTitle: req.body.heroTitle || null,
                heroSubtitle: req.body.heroSubtitle || null,
                images: null,
            });
        } else if (section === "post") {
            const imagePath = req.file ? `/uploads/blog/${req.file.filename}` : null;

            const postTags = req.body.postTags ? JSON.parse(req.body.postTags) : null;

            newBlog = await Blog.create({
                type: "post",
                postTitle: req.body.postTitle || null,
                postCategory: req.body.postCategory || null,
                postDescription: req.body.postDescription || null,
                postTags,
                status: req.body.status || "draft",
                images: imagePath,
            });
        } else {
            return res.status(400).json({ message: "Invalid section (hero or post required)" });
        }

        res.status(201).json(newBlog);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Get all blogs
 */
exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.findAll();
        res.json(blogs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Get blog by ID
 */
exports.getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findByPk(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });
        res.json(blog);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Update blog
 */
exports.updateBlog = async (req, res) => {
    try {
        const blog = await Blog.findByPk(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });

        let imagePath = blog.images;
        if (req.file) {
            if (blog.images) {
                const oldPath = path.join(__dirname, "../", blog.images);
                if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
            }
            imagePath = `/uploads/blog/${req.file.filename}`;
        }

        if (blog.type === "hero") {
            await blog.update({
                heroTitle: req.body.heroTitle || blog.heroTitle,
                heroSubtitle: req.body.heroSubtitle || blog.heroSubtitle,
            });
        } else if (blog.type === "post") {
            const postTags = req.body.postTags ? JSON.parse(req.body.postTags) : blog.postTags;
            await blog.update({
                postTitle: req.body.postTitle || blog.postTitle,
                postCategory: req.body.postCategory || blog.postCategory,
                postDescription: req.body.postDescription || blog.postDescription,
                postTags,
                status: req.body.status || blog.status,
                images: imagePath,
            });
        }

        res.json(blog);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Delete blog
 */
exports.deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findByPk(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });

        if (blog.images) {
            const filePath = path.join(__dirname, "../", blog.images);
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }

        await blog.destroy();
        res.json({ message: "Blog deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
