const { VenueFetch, VendorSubCategoryData, Sequelize } = require("../models");
const { Op } = Sequelize;

// 📋 Get all venues that have subcategories
exports.getVenuesWithSubcategories = async (req, res) => {
  try {
    const { city, type, minRating } = req.query;

    const filter = {};
    if (city) filter.city = city;
    if (type) filter.type = type;
    if (minRating) filter.rating = { [Op.gte]: parseFloat(minRating) };

    const venues = await VenueFetch.findAll({
      where: filter,
      include: [
        {
          model: VendorSubCategoryData,
          as: "subcategories",
          required: true, // 🔑 This ensures only venues with subcategories are returned
          attributes: ["id", "name"],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    res.status(200).json({ success: true, data: venues });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// 🔍 Get single venue by ID only if it has subcategories
exports.getVenueByIdWithSubcategories = async (req, res) => {
  try {
    const { id } = req.params;

    const venue = await VenueFetch.findOne({
      where: { id },
      include: [
        {
          model: VendorSubCategoryData,
          as: "subcategories",
          required: true, // 🔑 Ensures only returned if subcategories exist
          attributes: ["id", "name"],
        },
      ],
    });

    if (!venue) {
      return res.status(404).json({ success: false, message: "Venue not found or has no subcategories" });
    }

    res.status(200).json({ success: true, data: venue });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
