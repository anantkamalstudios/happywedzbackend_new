// const db = require("../models");
// const { Photography, PhotographyType, PhotographyCategory } = db;

// exports.createPhoto = async (req, res) => {
//   try {
//     const {
//       title,
//       photography_type_id,
//       photography_category_id,
//       description,
//       photographer_name,
//       city_name,
//       tags,
//       likes,
//     } = req.body;

//     if (!title || !photography_type_id || !photography_category_id) {
//       return res.status(400).json({ message: "Title, type, and category are required." });
//     }

//     // Process uploaded files from the req.files object
//     const thumbnails = req.files?.thumbnails?.map(file => '/uploads/photography/' + file.filename) || [];
//     const images = req.files?.images?.map(file => '/uploads/photography/' + file.filename) || [];

//     // Validate foreign keys
//     const type = await PhotographyType.findByPk(photography_type_id);
//     if (!type) return res.status(404).json({ message: "Photography Type not found" });

//     const category = await PhotographyCategory.findByPk(photography_category_id);
//     if (!category) return res.status(404).json({ message: "Photography Category not found" });

//     const photo = await Photography.create({
//       title,
//       photography_type_id,
//       photography_category_id,
//       description,
//       photographer_name,
//       city_name,
//       tags: tags ? JSON.parse(tags) : [],
//       likes: likes || 0,
//       thumbnails,
//       images,
//     });

//     res.status(201).json({ message: 'Photo uploaded successfully', data: photo });
//   } catch (err) {
//     res.status(500).json({ message: 'Error uploading photo', error: err.message });
//   }
// };

// exports.updatePhoto = async (req, res) => {
//   try {
//     const {
//       photography_type_id,
//       photography_category_id
//     } = req.body;

//     const photo = await Photography.findByPk(req.params.id);
//     if (!photo) return res.status(404).json({ message: 'Photo not found' });

//     // Process newly uploaded files
//     const newThumbnails = req.files?.thumbnails?.map(file => '/uploads/photography/' + file.filename) || [];
//     const newImages = req.files?.images?.map(file => '/uploads/photography/' + file.filename) || [];

//     // Validate foreign keys if they are being changed
//     if (photography_type_id) {
//       const type = await PhotographyType.findByPk(photography_type_id);
//       if (!type) return res.status(404).json({ message: "Photography Type not found" });
//     }
//     if (photography_category_id) {
//       const category = await PhotographyCategory.findByPk(photography_category_id);
//       if (!category) return res.status(404).json({ message: "Photography Category not found" });
//     }

//     const thumbnails = [...(photo.thumbnails || []), ...newThumbnails];
//     const images = [...(photo.images || []), ...newImages];

//     await photo.update({
//       title: req.body.title ?? photo.title,
//       photography_type_id: req.body.photography_type_id ?? photo.photography_type_id,
//       photography_category_id: req.body.photography_category_id ?? photo.photography_category_id,
//       description: req.body.description ?? photo.description,
//       photographer_name: req.body.photographer_name ?? photo.photographer_name,
//       city_name: req.body.city_name ?? photo.city_name,
//       tags: req.body.tags ? JSON.parse(req.body.tags) : photo.tags,
//       likes: req.body.likes ?? photo.likes,
//       thumbnails,
//       images,
//     });

//     res.json({ message: 'Photo updated successfully', data: photo });
//   } catch (err) {
//     res.status(500).json({ message: 'Error updating photo', error: err.message });
//   }
// };

// exports.getAllPhotos = async (req, res) => {
//   try {
//     const photos = await Photography.findAll({
//       include: [
//         { model: PhotographyType, as: 'type', attributes: ['id', 'name'] },
//         { model: PhotographyCategory, as: 'category', attributes: ['id', 'name'] }
//       ]
//     });
//     res.json(photos);
//   } catch (err) {
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// };

// exports.getPhotoById = async (req, res) => {
//   try {
//     const photo = await Photography.findByPk(req.params.id, {
//       include: [
//         { model: PhotographyType, as: 'type', attributes: ['id', 'name'] },
//         { model: PhotographyCategory, as: 'category', attributes: ['id', 'name'] }
//       ]
//     });
//     if (!photo) return res.status(404).json({ message: 'Photo not found' });
//     res.json(photo);
//   } catch (err) {
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// };

// exports.deletePhoto = async (req, res) => {
//   try {
//     const photo = await Photography.findByPk(req.params.id);
//     if (!photo) return res.status(404).json({ message: 'Photo not found' });

//     await photo.update({ status: 'inactive' });
//     res.json({ message: 'Photo deleted (soft delete)', data: photo });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// };




// const Photography = require("../models").Photography;
// const path = require("path");
// const fs = require("fs");

// // ✅ CREATE Photography Record
// exports.createPhotography = async (req, res) => {
//   try {
//     const {
//       title,
//       photography_type_id,
//       photography_category_id,
//       description,
//       photographer_name,
//       city_name,
//       tags,
//     } = req.body;

//     // ✅ Collect uploaded files
//     const thumbnails = req.files["thumbnails"]
//       ? req.files["thumbnails"].map((file) => `/uploads/photography/${file.filename}`)
//       : [];

//     const images = req.files["images"]
//       ? req.files["images"].map((file) => `/uploads/photography/${file.filename}`)
//       : [];

//     // ✅ Create photography entry
//     const newPhoto = await Photography.create({
//       title,
//       photography_type_id,
//       photography_category_id,
//       description,
//       photographer_name,
//       city_name,
//       tags: tags ? JSON.parse(tags) : [],
//       thumbnails,
//       images,
//       status: "active",
//     });

//     res.status(201).json({
//       success: true,
//       message: "Photography entry created successfully",
//       data: newPhoto,
//     });
//   } catch (error) {
//     console.error("❌ Error uploading photo:", error);
//     res.status(500).json({
//       success: false,
//       message: "Error uploading photo",
//       error: error.message,
//     });
//   }
// };

// // ✅ GET All Photography
// exports.getAllPhotography = async (req, res) => {
//   try {
//     const photos = await Photography.findAll({
//       include: ["type", "category"],
//     });
//     res.json({ success: true, data: photos });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ✅ GET Photography by ID
// exports.getPhotographyById = async (req, res) => {
//   try {
//     const photo = await Photography.findByPk(req.params.id, {
//       include: ["type", "category"],
//     });
//     if (!photo)
//       return res.status(404).json({ success: false, message: "Photography not found" });

//     res.json({ success: true, data: photo });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ✅ DELETE Photography
// exports.deletePhotography = async (req, res) => {
//   try {
//     const photo = await Photography.findByPk(req.params.id);
//     if (!photo)
//       return res.status(404).json({ success: false, message: "Photography not found" });

//     // Delete images from server (optional)
//     if (photo.thumbnails) {
//       photo.thumbnails.forEach((img) => {
//         const filePath = path.join(__dirname, "../", img);
//         if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
//       });
//     }

//     if (photo.images) {
//       photo.images.forEach((img) => {
//         const filePath = path.join(__dirname, "../", img);
//         if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
//       });
//     }

//     await photo.destroy();
//     res.json({ success: true, message: "Photography deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };



// const { Photography } = require("../models");
// const path = require("path");

// exports.createPhotography = async (req, res) => {
//   try {
//     // ✅ Access form fields
//     const {
//       title,
//       photography_type_id,
//       photography_category_id,
//       description,
//       photographer_name,
//       city_name,
//       tags,
//       likes,
//       status,
//     } = req.body;

//     if (!title || !photography_type_id || !photography_category_id) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     // ✅ Handle file uploads (max 25)
//     const imageFiles = req.files?.images || [];
//     const thumbnailFiles = req.files?.thumbnails || [];

//     const baseUrl = `${req.protocol}://${req.get("host")}`;

//     // ✅ Store URLs (for cPanel hosting)
//     const images = imageFiles.map(
//       (file) => `${baseUrl}/uploads/photography/${file.filename}`
//     );
//     const thumbnails = thumbnailFiles.map(
//       (file) => `${baseUrl}/uploads/photography/${file.filename}`
//     );

//     // ✅ Parse tags safely
//     let parsedTags = [];
//     try {
//       parsedTags = tags ? JSON.parse(tags) : [];
//     } catch (err) {
//       parsedTags = [];
//     }

//     // ✅ Save record
//     const newPhotography = await Photography.create({
//       title,
//       photography_type_id,
//       photography_category_id,
//       description,
//       photographer_name,
//       city_name,
//       tags: parsedTags,
//       likes: likes ? parseInt(likes) : 0,
//       thumbnails,
//       images,
//       status: status || "active",
//     });

//     res.status(201).json({
//       message: "Photography uploaded successfully",
//       data: newPhotography,
//     });
//   } catch (error) {
//     console.error("Upload error:", error);
//     res.status(500).json({
//       message: "Error uploading photo",
//       error: error.message,
//     });
//   }
// };

const { Photography } = require("../models");
const fs = require("fs");
const path = require("path");

// ✅ CREATE
exports.createPhotography = async (req, res) => {
  try {
    const {
      title,
      photography_type_id,
      photography_category_id,
      description,
      photographer_name,
      city_name,
      tags,
      likes,
      status,
    } = req.body;

    if (!title || !photography_type_id || !photography_category_id) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const imageFiles = req.files?.images || [];
    const thumbnailFiles = req.files?.thumbnails || [];

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const images = imageFiles.map(
      (file) => `${baseUrl}/uploads/photography/${file.filename}`
    );
    const thumbnails = thumbnailFiles.map(
      (file) => `${baseUrl}/uploads/photography/${file.filename}`
    );

    const parsedTags = tags ? JSON.parse(tags) : [];

    const photo = await Photography.create({
      title,
      photography_type_id,
      photography_category_id,
      description,
      photographer_name,
      city_name,
      tags: parsedTags,
      likes: likes ? parseInt(likes) : 0,
      thumbnails,
      images,
      status: status || "active",
    });

    res.status(201).json({
      message: "Photography uploaded successfully",
      data: photo,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Error uploading photo", error: error.message });
  }
};

// ✅ GET ALL
exports.getAllPhotography = async (req, res) => {
  try {
    const photos = await Photography.findAll();
    res.json({ count: photos.length, data: photos });
  } catch (error) {
    res.status(500).json({ message: "Error fetching photos", error: error.message });
  }
};



// ✅ GET BY ID
exports.getPhotographyById = async (req, res) => {
  try {
    const photo = await Photography.findByPk(req.params.id);
    if (!photo) return res.status(404).json({ message: "Photo not found" });
    res.json(photo);
  } catch (error) {
    res.status(500).json({ message: "Error fetching photo", error: error.message });
  }
};

exports.getFilteredPhotography = async (req, res) => {
  try {
    const { type, category, city, status, search } = req.query;

    // Build dynamic filter
    const where = {};

    if (type) where.photography_type_id = type;
    if (category) where.photography_category_id = category;
    if (city) where.city_name = { [Op.iLike]: `%${city}%` };
    if (status) where.status = status;

    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { photographer_name: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const photos = await Photography.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });

    res.json({ count: photos.length, data: photos });
  } catch (error) {
    res.status(500).json({ message: "Error fetching photos", error: error.message });
  }
};


// ✅ UPDATE
exports.updatePhotography = async (req, res) => {
  try {
    const photo = await Photography.findByPk(req.params.id);
    if (!photo) return res.status(404).json({ message: "Photo not found" });

    const imageFiles = req.files?.images || [];
    const thumbnailFiles = req.files?.thumbnails || [];

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const newImages = imageFiles.map(
      (file) => `${baseUrl}/uploads/photography/${file.filename}`
    );
    const newThumbnails = thumbnailFiles.map(
      (file) => `${baseUrl}/uploads/photography/${file.filename}`
    );

    const updated = await photo.update({
      ...req.body,
      images: [...(photo.images || []), ...newImages],
      thumbnails: [...(photo.thumbnails || []), ...newThumbnails],
    });

    res.json({ message: "Photography updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ message: "Error updating photo", error: error.message });
  }
};

// ✅ DELETE
exports.deletePhotography = async (req, res) => {
  try {
    const photo = await Photography.findByPk(req.params.id);
    if (!photo) return res.status(404).json({ message: "Photo not found" });

    await photo.update({ status: "inactive" });
    res.json({ message: "Photography deleted (soft delete)", data: photo });
  } catch (error) {
    res.status(500).json({ message: "Error deleting photo", error: error.message });
  }
};
