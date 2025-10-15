
// const { RealWedding, Notification, User } = require("../models");
// const mailService = require("../services/mailService");

// // Create wedding
// exports.createRealWedding = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const data = req.body;

//     const wedding = await RealWedding.create({
//       userId,
//       title: data.title,
//       slug: data.slug,
//       date: data.date,
//       city: data.city,
//       venues: data.venues,
//       bride: data.bride,
//       groom: data.groom,
//       story: data.story,
//       events: data.events,
//       vendors: data.vendors,
//       gallery: data.gallery,
//       highlights: data.highlights,
//       credits: data.credits,
//       featured: data.featured,
//       status: "pending"
//     });

//     res.status(201).json({ message: "Wedding submitted for approval", wedding });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // Admin updates status
// exports.updateStatus = async (req, res) => {
//   try {
//     if (req.user.role !== "admin") return res.status(403).json({ message: "Admin only" });

//     const wedding = await RealWedding.findByPk(req.params.id);
//     if (!wedding) return res.status(404).json({ message: "Wedding not found" });

//     wedding.status = req.body.status; // approved / rejected / published
//     await wedding.save();

//     const user = await User.findByPk(wedding.userId);

//     // Notification
//     await Notification.create({
//       userId: user.id,
//       type: `wedding-${wedding.status.toLowerCase()}`,
//       message: `Your wedding "${wedding.title}" is ${wedding.status}`
//     });

//     // Email
//     let template = "";
//     if (wedding.status === "approved") template = mailService.templates.weddingApproved(wedding.title);
//     else if (wedding.status === "rejected") template = mailService.templates.weddingRejected(wedding.title);
//     else if (wedding.status === "published") template = mailService.templates.weddingPublished(wedding.title);

//     await mailService.sendMail(user.email, `Wedding ${wedding.status}`, template);

//     res.json({ message: `Wedding ${wedding.status}`, wedding });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // Get all weddings (admin)
// exports.getAllRealWeddings = async (_req, res) => {
//   try {
//     const weddings = await RealWedding.findAll();
//     res.json(weddings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // Get user weddings
// exports.getMyRealWeddings = async (req, res) => {
//   try {
//     const weddings = await RealWedding.findAll({ where: { userId: req.user.id } });
//     res.json(weddings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
// const { User, RealWedding, Notification } = require("../models"); // This order should be fine, but let's be explicit

// // ---------------------- CREATE ----------------------
// exports.createRealWedding = async (req, res) => {
//     try {
//         if (!req.user) return res.status(401).json({ message: "Unauthorized" });

//         const payload = req.body.payload ? JSON.parse(req.body.payload) : req.body;
//         payload.userId = req.user.id;
//         // payload.status = "Pending Approval";
//         payload.status = "Published";

//         if (req.files && req.files.length > 0) {
//             payload.gallery = payload.gallery || {};
//             payload.gallery.allPhotos = (payload.gallery.allPhotos || []).concat(
//                 req.files.map(f => f.filename)
//             );
//         }

//         const blog = await RealWedding.create(payload);

//         // Notify Admins
//         const admins = await User.findAll({ where: { role: 'admin' } });
//         const notifications = admins.map(a => ({
//             user_id: a.id,
//             module: "realwedding",
//             reference_id: blog.id,
//             message: `New Real Wedding blog submitted by ${req.user.name}: "${blog.title}"`,
//             read_status: false,
//             type: "info"
//         }));
//         if (notifications.length) await Notification.bulkCreate(notifications);

//         res.status(201).json({ blog, message: "Blog created, notifications sent" });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// // ---------------------- UPDATE ----------------------
// exports.updateRealWedding = async (req, res) => {
//     try {
//         const blog = await RealWedding.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         if (req.user.id !== blog.userId && req.user.role !== "admin") {
//             return res.status(403).json({ message: "Forbidden" });
//         }

//         const payload = req.body.payload ? JSON.parse(req.body.payload) : req.body;

//         // Add uploaded images
//         if (req.files && req.files.length > 0) {
//             blog.gallery = blog.gallery || {};
//             blog.gallery.allPhotos = (blog.gallery.allPhotos || []).concat(
//                 req.files.map(f => f.filename)
//             );
//         }

//         await blog.update(payload);

//         // Notify Admins if user updated
//         if (req.user.role !== "admin") {
//             const admins = await User.findAll({ where: { role: "admin" } });
//             const notifications = admins.map(a => ({
//                 user_id: a.id,
//                 module: "realwedding",
//                 reference_id: blog.id,
//                 message: `Real Wedding blog "${blog.title}" updated by ${req.user.name}`,
//                 read_status: false,
//                 type: "update"
//             }));
//             await Notification.bulkCreate(notifications);
//         }

//         res.json({ blog });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// // ---------------------- UPDATE STATUS (ADMIN) ----------------------
// exports.updateStatus = async (req, res) => {
//     try {
//         const { status } = req.body;
//         const blog = await RealWedding.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });

//         // Security Check: Only admin can publish/reject.
//         if (req.user.role !== 'admin') {
//             return res.status(403).json({ message: "Forbidden: insufficient role" });
//         }

//         blog.status = status;
//         await blog.save();

//         // Notify blog owner
//         await Notification.create({
//             user_id: blog.userId,
//             module: "realwedding",
//             reference_id: blog.id,
//             message: `Your blog "${blog.title}" has been ${status} by Admin`,
//             read_status: false,
//             type: "status"
//         });

//         res.json({ blog, message: `Blog status updated to ${status}` });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// // ---------------------- GET ----------------------
// exports.getRealWeddingById = async (req, res) => {
//     try {
//         const blog = await RealWedding.findByPk(req.params.id);
//         if (!blog) return res.status(404).json({ message: "Blog not found" });
//         res.json({ blog });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getAllRealWeddings = async (req, res) => {
//     try {
//         // Admin gets all blogs, ordered by most recent
//         const blogs = await RealWedding.findAll({
//             order: [["createdAt", "DESC"]],
//         });
//         res.json({ blogs });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getPublicRealWeddings = async (req, res) => {
//     try {
//         // Public can only see 'Published' blogs
//         const blogs = await RealWedding.findAll({ where: { status: "Published" } });
//         res.json({ blogs });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getMyRealWeddings = async (req, res) => {
//     try {
//         const blogs = await RealWedding.findAll({ where: { userId: req.user.id } });
//         res.json({ blogs });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };
const { User, RealWedding, Notification } = require("../models"); // This order should be fine, but let's be explicit

// ---------------------- CREATE ----------------------
exports.createRealWedding = async (req, res) => {
    try {
        if (!req.user) return res.status(401).json({ message: "Unauthorized" });

        const payload = req.body.payload ? JSON.parse(req.body.payload) : req.body;
        payload.userId = req.user.id;
        // payload.status = "Pending Approval";
        payload.status = "Published";

        if (req.files && req.files.length > 0) {
            payload.gallery = payload.gallery || {};
            payload.gallery.allPhotos = (payload.gallery.allPhotos || []).concat(
                req.files.map(f => f.filename)
            );
        }

        const blog = await RealWedding.create(payload);

        // Notify Admins
        const admins = await User.findAll({ where: { role: 'admin' } });
        const notifications = admins.map(a => ({
            user_id: a.id,
            module: "realwedding",
            reference_id: blog.id,
            message: `New Real Wedding blog submitted by ${req.user.name}: "${blog.title}"`,
            read_status: false,
            type: "info"
        }));
        if (notifications.length) await Notification.bulkCreate(notifications);

        res.status(201).json({ blog, message: "Blog created, notifications sent" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// ---------------------- UPDATE ----------------------
exports.updateRealWedding = async (req, res) => {
    try {
        const blog = await RealWedding.findByPk(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });

        if (req.user.id !== blog.userId && req.user.role !== "admin") {
            return res.status(403).json({ message: "Forbidden" });
        }

        const payload = req.body.payload ? JSON.parse(req.body.payload) : req.body;

        // Add uploaded images
        if (req.files && req.files.length > 0) {
            blog.gallery = blog.gallery || {};
            blog.gallery.allPhotos = (blog.gallery.allPhotos || []).concat(
                req.files.map(f => f.filename)
            );
        }

        await blog.update(payload);

        // Notify Admins if user updated
        if (req.user.role !== "admin") {
            const admins = await User.findAll({ where: { role: "admin" } });
            const notifications = admins.map(a => ({
                user_id: a.id,
                module: "realwedding",
                reference_id: blog.id,
                message: `Real Wedding blog "${blog.title}" updated by ${req.user.name}`,
                read_status: false,
                type: "update"
            }));
            await Notification.bulkCreate(notifications);
        }

        res.json({ blog });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// ---------------------- UPDATE STATUS (ADMIN) ----------------------
exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const blog = await RealWedding.findByPk(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });

        // Security Check: Only admin can publish/reject.
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: "Forbidden: insufficient role" });
        }

        blog.status = status;
        await blog.save();

        // Notify blog owner
        await Notification.create({
            user_id: blog.userId,
            module: "realwedding",
            reference_id: blog.id,
            message: `Your blog "${blog.title}" has been ${status} by Admin`,
            read_status: false,
            type: "status"
        });

        res.json({ blog, message: `Blog status updated to ${status}` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// ---------------------- GET ----------------------
exports.getRealWeddingById = async (req, res) => {
    try {
        const blog = await RealWedding.findByPk(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });
        res.json({ blog });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllRealWeddings = async (req, res) => {
    try {
        // Admin gets all blogs, ordered by most recent
        const blogs = await RealWedding.findAll({
            order: [["createdAt", "DESC"]],
        });
        res.json({ blogs });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getPublicRealWeddings = async (req, res) => {
    try {
        // Public can only see 'Published' blogs
        const blogs = await RealWedding.findAll({ where: { status: "Published" } });
        res.json({ blogs });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMyRealWeddings = async (req, res) => {
    try {
        const blogs = await RealWedding.findAll({ where: { userId: req.user.id } });
        res.json({ blogs });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};