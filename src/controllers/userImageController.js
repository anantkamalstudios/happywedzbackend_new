const { UserImage, UserMakeupResultImage } = require("../models");

exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const image = await UserImage.create({
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`,
      mimetype: req.file.mimetype,
      size: req.file.size,
      image_type: req.body.image_type || "ORIGINAL",
    });

    res.json(image);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.linkImageToProduct = async (req, res) => {
  try {
    const { image_id, product_id } = req.body;
    const link = await UserMakeupResultImage.create({
      user_image_id: image_id,
      product_id,
    });
    res.json(link);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
