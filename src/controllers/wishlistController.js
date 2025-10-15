
// const db = require("../models");
// const { Wishlist, VendorSubCategoryData } = db;

// // ✅ Add or remove from wishlist (toggle)
// exports.toggleWishlist = async (req, res) => {
//   try {
//     const { vendor_services_id } = req.body;
//     const user_id = req.user?.userId || req.user?.id;

//     // 🔒 Validate input
//     if (!vendor_services_id || !user_id) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing user_id or vendor_services_id",
//       });
//     }

//     // 🔍 Check if already in wishlist
//     const existing = await Wishlist.findOne({
//       where: { user_id, vendor_services_id },
//     });

//     if (existing) {
//       await existing.destroy();
//       return res.json({
//         success: true,
//         message: "Removed from wishlist",
//       });
//     }

//     // ➕ Add new wishlist entry
//     const newItem = await Wishlist.create({ user_id, vendor_services_id });

//     return res.json({
//       success: true,
//       message: "Added to wishlist",
//       data: newItem,
//     });
//   } catch (err) {
//     console.error("toggleWishlist error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: err.message,
//     });
//   }
// };

// // ✅ Get all wishlist items for a user
// exports.getWishlist = async (req, res) => {
//   try {
//     const user_id = req.user?.userId || req.user?.id;

//     if (!user_id) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing user_id",
//       });
//     }

//     const items = await Wishlist.findAll({
//       where: { user_id },
//       include: [
//         {
//           model: VendorSubCategoryData,
//           as: "vendorService",
//           attributes: ["id", "attributes", "media"],
//         },
//       ],
//     });

//     // 🧩 Format response
//     const formatted = items.map((it) => {
//       const v = it.vendorService || {};
//       const attr = v.attributes || {};
//       const media = v.media || {};

//       return {
//         vendor_services_id: v.id,
//         businessName: attr.name || attr.business_name || "Unknown",
//         city: attr.location?.city || "Unknown",
//         image:
//           media.coverImage ||
//           (Array.isArray(media.gallery) && media.gallery.length > 0
//             ? media.gallery[0]
//             : null),
//       };
//     });

//     return res.json({
//       success: true,
//       data: formatted,
//     });
//   } catch (err) {
//     console.error("getWishlist error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: err.message,
//     });
//   }
// };



const db = require("../models");
const { Wishlist, VendorSubCategoryData } = db;

// ✅ Toggle wishlist (add/remove) for logged-in user
exports.toggleWishlist = async (req, res) => {
  try {
    const { vendor_services_id } = req.body;
    const user_id = req.user?.userId || req.user?.id;

    if (!vendor_services_id) {
      return res.status(400).json({ success: false, message: "Missing vendor_services_id" });
    }

    // Check if the item already exists in this user's wishlist
    const existing = await Wishlist.findOne({ where: { user_id, vendor_services_id } });

    if (existing) {
      await existing.destroy();
      return res.json({ success: true, message: "Removed from wishlist" });
    }

    const newItem = await Wishlist.create({ user_id, vendor_services_id });
    return res.json({ success: true, message: "Added to wishlist", data: newItem });
  } catch (err) {
    console.error("toggleWishlist error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ✅ Get all wishlist items for logged-in user
exports.getWishlist = async (req, res) => {
  try {
    const user_id = req.user?.userId || req.user?.id;

    const items = await Wishlist.findAll({
      where: { user_id },
      include: [
        {
          model: VendorSubCategoryData,
          as: "vendorService",
          attributes: ["id", "attributes", "media"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    const formatted = items.map((it) => {
      const v = it.vendorService || {};
      const attr = v.attributes || {};
      const media = v.media || {};
      return {
        wishlist_id: it.id,
        vendor_services_id: v.id,
        businessName: attr.name || attr.business_name || "Unknown",
        city: attr.location?.city || "Unknown",
        image: media.coverImage || (Array.isArray(media.gallery) && media.gallery[0]) || null,
      };
    });

    return res.json({ success: true, data: formatted });
  } catch (err) {
    console.error("getWishlist error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ✅ Get single wishlist item by ID (only if it belongs to the logged-in user)
exports.getWishlistById = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user?.userId || req.user?.id;

    const item = await Wishlist.findOne({
      where: { id, user_id }, // Only fetch item if it belongs to this user
      include: [
        {
          model: VendorSubCategoryData,
          as: "vendorService",
          attributes: ["id", "attributes", "media"],
        },
      ],
    });

    if (!item) return res.status(404).json({ success: false, message: "Wishlist item not found" });

    const v = item.vendorService || {};
    const attr = v.attributes || {};
    const media = v.media || {};

    const formatted = {
      wishlist_id: item.id,
      vendor_services_id: v.id,
      businessName: attr.name || attr.business_name || "Unknown",
      city: attr.location?.city || "Unknown",
      image: media.coverImage || (Array.isArray(media.gallery) && media.gallery[0]) || null,
    };

    return res.json({ success: true, data: formatted });
  } catch (err) {
    console.error("getWishlistById error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ✅ Update wishlist item (only logged-in user can update)
exports.updateWishlist = async (req, res) => {
  try {
    const { id } = req.params;
    const { note } = req.body; // Example field to update
    const user_id = req.user?.userId || req.user?.id;

    const item = await Wishlist.findOne({ where: { id, user_id } });
    if (!item) return res.status(404).json({ success: false, message: "Wishlist item not found" });

    await item.update({ note });
    return res.json({ success: true, message: "Wishlist item updated", data: item });
  } catch (err) {
    console.error("updateWishlist error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ✅ Delete wishlist item (only logged-in user can delete)
exports.deleteWishlist = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user?.userId || req.user?.id;

    const item = await Wishlist.findOne({ where: { id, user_id } });
    if (!item) return res.status(404).json({ success: false, message: "Wishlist item not found" });

    await item.destroy();
    return res.json({ success: true, message: "Wishlist item deleted" });
  } catch (err) {
    console.error("deleteWishlist error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};
