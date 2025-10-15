const { Vendor, VendorType, VendorSubCategory, VendorSubCategoryData, sequelize } = require("../models");
const { Op } = require("sequelize");

/**
 * Filter vendors based on various criteria like city, vendor type, and subcategory.
 * This is a powerful search endpoint for the frontend.
 *
 * Query parameters:
 * - city: (Optional) Filter by city name (case-insensitive).
 * - vendorType: (Optional) Filter by the name of the vendor type (e.g., "Venues").
 * - subCategory: (Optional) Filter by the name of the subcategory.
 */
exports.filterVendors = async (req, res) => {
  try {
    const { city, vendorType, subCategory } = req.query;

    const vendorWhereClause = {};
    const vendorTypeWhereClause = {};
    const subCategoryWhereClause = {};

    // Build filter conditions based on query parameters
    if (city) {
      // Case-insensitive search for city
      vendorWhereClause.city = { [Op.iLike]: `%${city}%` };
    }

    if (vendorType) {
      vendorTypeWhereClause.name = { [Op.iLike]: `%${vendorType}%` };
    }

    if (subCategory) {
      subCategoryWhereClause.name = { [Op.iLike]: `%${subCategory}%` };
    }

    const vendors = await Vendor.findAll({
      where: vendorWhereClause,
      attributes: {
        exclude: ["password"], // Never send the password back
      },
      include: [
        {
          model: VendorType,
          as: "vendorType",
          where: vendorTypeWhereClause,
          attributes: ["id", "name"],
          required: !!vendorType, // Makes the join an INNER JOIN if vendorType is specified
        },
        {
          model: VendorSubCategoryData,
          as: "subcategoryData",
          attributes: ["id", "attributes", "media"],
          include: [
            {
              model: VendorSubCategory,
              as: "subcategory",
              where: subCategoryWhereClause,
              attributes: ["id", "name"],
              required: !!subCategory, // Makes the join an INNER JOIN if subCategory is specified
            },
          ],
          // If a subcategory filter is applied, we only want vendors that have matching data.
          required: !!subCategory,
        },
      ],
      order: [["businessName", "ASC"]],
    });

    if (!vendors.length) {
      return res.status(404).json({ message: "No vendors found matching your criteria." });
    }

    res.status(200).json(vendors);
  } catch (err) {
    console.error("Error filtering vendors:", err);
    res.status(500).json({ error: "An error occurred while filtering vendors.", details: err.message });
  }
};
