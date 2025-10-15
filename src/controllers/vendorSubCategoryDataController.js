
const db = require("../models");
const { Vendor, VendorType, VendorSubCategory, VendorSubCategoryData } = require("../models");
const { Op } = require("sequelize");

// Helper: parse JSON if needed
function parseMaybeJson(value) {
  if (value == null) return value;
  if (typeof value === "string") {
    try { return JSON.parse(value); } catch (_) { return value; }
  }
  return value;
}

// Helper: build media object from uploaded files + body
function buildMediaFromRequest(req, initialMedia) {
  const files = req.files || {};
  const result = { ...(initialMedia || {}) };

  const toWebPath = (file) => `/uploads/${file.filename}`;

  if (files.coverImage && files.coverImage[0]) {
    result.coverImage = toWebPath(files.coverImage[0]);
  }
  if (files.gallery && files.gallery.length) {
    const galleryPaths = files.gallery.map(toWebPath);
    result.gallery = Array.isArray(result.gallery)
      ? [...result.gallery, ...galleryPaths]
      : galleryPaths;
  }
  if (files.brochurePdf && files.brochurePdf[0]) {
    result.brochurePdf = toWebPath(files.brochurePdf[0]);
  }
  if (files.videoThumbnail && files.videoThumbnail[0]) {
    result.video = {
      ...(result.video || {}),
      thumbnail: toWebPath(files.videoThumbnail[0])
    };
  }
  if (files.view360Pano && files.view360Pano[0]) {
    result.view360 = {
      ...(result.view360 || {}),
      panoImage: toWebPath(files.view360Pano[0])
    };
  }

  return result;
}
exports.addSubCategoryData = async (req, res) => {
  try {
    // Use authenticated vendor id from token; allow optional body vendor_id but must match
    const authVendorId = req.vendor?.id;
    const { vendor_id: bodyVendorId, vendor_subcategory_id } = req.body;
    const attributesRaw = req.body.attributes;
    const mediaRaw = req.body.media;

    if (!authVendorId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!vendor_subcategory_id || attributesRaw == null) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    if (bodyVendorId && Number(bodyVendorId) !== Number(authVendorId)) {
      return res.status(403).json({ error: "vendor_id mismatch with token" });
    }

    // Parse JSON fields if sent as strings and merge uploaded files
    const attributes = parseMaybeJson(attributesRaw);
    let media = parseMaybeJson(mediaRaw);
    media = buildMediaFromRequest(req, media);

    // 1. Find vendor
    const vendor = await db.Vendor.findByPk(authVendorId);
    if (!vendor) return res.status(404).json({ error: "Vendor not found" });

    // 2. Get vendor_type_id from vendor
    const vendor_type_id = vendor.vendor_type_id;

    // 3. Check if the subcategory belongs to this vendor type
    const subcategory = await db.VendorSubCategory.findOne({
      where: {
        id: vendor_subcategory_id,
        vendor_type_id: vendor_type_id, // validate link
      },
    });

    if (!subcategory) {
      // Try to find the subcategory anyway to provide a clearer message
      const subcategoryAny = await db.VendorSubCategory.findByPk(
        vendor_subcategory_id
      );
      return res.status(403).json({
        error: "Selected subcategory does not belong to vendor type",
        details: {
          vendor_id: authVendorId,
          vendor_type_id,
          vendor_subcategory_id,
          subcategory_vendor_type_id: subcategoryAny
            ? subcategoryAny.vendor_type_id
            : null,
        },
      });
    }

    // 4. Prevent posting for more than one subcategory in total
    const alreadyPosted = await db.VendorSubCategoryData.findOne({
      where: {
        vendor_id: authVendorId,
      },
    });
    if (alreadyPosted) {
      return res
        .status(400)
        .json({
          error:
            "You have already posted data for a subcategory. Only one subcategory data is allowed per vendor.",
        });
    }

    // 5. Create the subcategory data
    const data = await db.VendorSubCategoryData.create({
      vendor_id: authVendorId,
      vendor_subcategory_id,
      attributes,
      media,
    });

    res.status(201).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateSubCategoryData = async (req, res) => {
  try {
    const { id } = req.params; // ID of VendorSubCategoryData to update
    const attributesRaw = req.body.attributes;
    const mediaRaw = req.body.media;

    if (!id) return res.status(400).json({ error: "ID is required" });

    // Find the existing data
    const data = await db.VendorSubCategoryData.findByPk(id);
    if (!data) return res.status(404).json({ error: "Subcategory data not found" });

    // Ownership check
    if (!req.vendor || Number(req.vendor.id) !== Number(data.vendor_id)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    // Update fields if provided
    if (attributesRaw !== undefined) {
      data.attributes = parseMaybeJson(attributesRaw);
    }
    if (mediaRaw !== undefined || (req.files && Object.keys(req.files).length)) {
      const currentMedia = mediaRaw !== undefined ? parseMaybeJson(mediaRaw) : data.media;
      data.media = buildMediaFromRequest(req, currentMedia);
    }

    await data.save();

    res.status(200).json({ message: "Subcategory data updated successfully", data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ============================
// DELETE SUBCATEGORY DATA
// ============================
exports.deleteSubCategoryData = async (req, res) => {
  try {
    const { id } = req.params; // ID of VendorSubCategoryData to delete

    if (!id) return res.status(400).json({ error: "ID is required" });

    const data = await db.VendorSubCategoryData.findByPk(id);
    if (!data) return res.status(404).json({ error: "Subcategory data not found" });

    await data.destroy();

    res.status(200).json({ message: "Subcategory data deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// Get vendor's subcategory data
exports.getVendorSubCategoryData = async (req, res) => {
  try {
    const { vendor_id } = req.params;

    const data = await db.VendorSubCategoryData.findAll({
      where: { vendor_id },
      include: [
        {
          model: db.VendorSubCategory,
          as: "subcategory",
          attributes: ["id", "name"],
        },
      ],
    });

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};



// Get all vendor subcategory data

exports.getAllSubCategoryData = async (req, res) => {
  try {
    const { city, vendorType, subCategory } = req.query;

    const vendorTypeWhereClause = {};
    const subCategoryWhereClause = {};
    const subCategoryDataWhereClause = {};

    if (vendorType) {
      vendorTypeWhereClause.name = { [Op.iLike]: `%${vendorType}%` };
    }

    if (city) {
      subCategoryDataWhereClause["attributes.location.city"] = {
        [Op.iLike]: `%${city}%`,
      };
    }

    if (subCategory) {
      subCategoryWhereClause.name = { [Op.iLike]: `%${subCategory}%` };
    }

    const data = await VendorSubCategoryData.findAll({
      where: subCategoryDataWhereClause,
      include: [
        {
          model: Vendor,
          as: "vendor",
          attributes: [
            "id",
            "businessName",
            "firstName",
            "lastName",
            "email",
            "phone",
            "city",
          ],
          include: [
            {
              model: VendorType,
              as: "vendorType",
              where: vendorTypeWhereClause,
              attributes: ["id", "name"],
              required: !!vendorType,
            },
          ],
          required: !!vendorType, // This is the fix
        },
        {
          model: VendorSubCategory,
          as: "subcategory",
          where: subCategoryWhereClause,
          attributes: ["id", "name", "description"],
          include: [
            {
              model: VendorType,
              as: "vendorType",
              attributes: ["id", "name"],
            },
          ],
          required: !!subCategory,
        },
      ],
      order: [["created_at", "DESC"]],
    });

    if (!data.length) {
      return res
        .status(404)
        .json({ message: "No services found matching your criteria." });
    }

    res.json(data);
  } catch (err) {
    console.error("Error fetching subcategory data:", err);
    res.status(500).json({ error: err.message });
  }
};
//get subcategory data by services Id
exports.getSubCategoryDataById = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await db.VendorSubCategoryData.findOne({
      where: { id },
      include: [
        {
          model: db.Vendor,
          as: "vendor",
          attributes: [
            "id",
            "businessName",
            "firstName",
            "lastName",
            "email",
            "phone",
            "city",
          ],
          include: [
            {
              model: db.VendorType,
              as: "vendorType",
              attributes: ["id", "name"],
            },
          ],
        },
        {
          model: db.VendorSubCategory,
          as: "subcategory",
          attributes: ["id", "name", "description"],
          include: [
            {
              model: db.VendorType,
              as: "vendorType",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
    });

    if (!data) {
      return res.status(404).json({ message: "No record found for this ID" });
    }

    res.json(data);
  } catch (err) {
    console.error("Error fetching subcategory data by ID:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get all subcategory data grouped by subcategory
exports.getSubCategoryDataGrouped = async (req, res) => {
  try {
    const data = await db.VendorSubCategoryData.findAll({
      include: [
        {
          model: db.Vendor,
          as: "vendor",
          attributes: ["id", "businessName", "firstName", "lastName", "email", "phone", "city"],
          include: [
            {
              model: db.VendorType,
              as: "vendorType",
              attributes: ["id", "name"],
            },
          ],
        },
        {
          model: db.VendorSubCategory,
          as: "subcategory",
          attributes: ["id", "name", "description"],
          include: [
            {
              model: db.VendorType,
              as: "vendorType",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
      order: [
        ["subcategory", "name", "ASC"],
        ["created_at", "DESC"],
      ],
    });

    // Group data by subcategory
    const groupedData = data.reduce((acc, item) => {
      const subcategoryId = item.subcategory.id;
      const subcategoryName = item.subcategory.name;
      
      if (!acc[subcategoryId]) {
        acc[subcategoryId] = {
          subcategory: {
            id: item.subcategory.id,
            name: item.subcategory.name,
            description: item.subcategory.description,
            vendorType: item.subcategory.vendorType,
          },
          data: [],
        };
      }
      
      acc[subcategoryId].data.push({
        id: item.id,
        attributes: item.attributes,
        media: item.media,
        vendor: item.vendor,
        created_at: item.created_at,
        updated_at: item.updated_at,
      });
      
      return acc;
    }, {});

    // Convert to array format
    const result = Object.values(groupedData);

    res.json(result);
  } catch (err) {
    console.error("Error fetching grouped subcategory data:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get subcategory data by specific subcategory ID
exports.getSubCategoryDataBySubCategory = async (req, res) => {
  try {
    const { subcategory_id } = req.params;

    if (!subcategory_id) {
      return res.status(400).json({ error: "subcategory_id is required" });
    }

    const data = await db.VendorSubCategoryData.findAll({
      where: { vendor_subcategory_id: subcategory_id },
      include: [
        {
          model: db.Vendor,
          as: "vendor",
          attributes: ["id", "businessName", "firstName", "lastName", "email", "phone", "city"],
          include: [
            {
              model: db.VendorType,
              as: "vendorType",
              attributes: ["id", "name"],
            },
          ],
        },
        {
          model: db.VendorSubCategory,
          as: "subcategory",
          attributes: ["id", "name", "description"],
          include: [
            {
              model: db.VendorType,
              as: "vendorType",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    res.json(data);
  } catch (err) {
    console.error("Error fetching subcategory data by subcategory:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getVendorsByType = async (req, res) => {
  try {
    const { vendor_type_id } = req.params;

    if (!vendor_type_id) {
      return res.status(400).json({ error: "vendor_type_id is required" });
    }

    const vendors = await db.Vendor.findAll({
      where: { vendor_type_id },
      include: [
        {
          model: db.VendorType,
          as: "vendorType",
          attributes: ["id", "name"],
        },
        {
          model: db.VendorSubCategory,
          as: "subcategory",
          attributes: ["id", "name"],
        },
        {
          model: db.VendorSubCategoryData,
          as: "subcategoryData",
          attributes: ["id", "attributes", "media"],
          include: [
            {
              model: db.VendorSubCategory,
              as: "subcategory",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
    });

    res.json(vendors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
