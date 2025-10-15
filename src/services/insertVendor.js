const { VenueFetch, VendorsFetch, VendorSubCategoryData } = require("../models");

async function insertVendor(data) {
  const { name, type, city, rating, price, description, category, subcategoryId, attributes, media } = data;

  try {
    let insertedVendor;
    let tableUsed;

    // Decide which table to insert into
    if (category && category.toLowerCase() === "venues") {
      insertedVendor = await VendorsFetch.create({ name, type, city, rating, price, description });
      tableUsed = "vendors_fetch";
    } else {
      insertedVendor = await VenueFetch.create({ name, type, city, rating, price, description });
      tableUsed = "venue_fetch";
    }

    // Insert into VendorSubCategoryData if provided
    if (subcategoryId && attributes) {
      await VendorSubCategoryData.create({
        vendor_id: insertedVendor.id,
        vendor_subcategory_id: subcategoryId,
        attributes,
        media: media || null,
      });
    }

    // Log the insertion
    console.log(`[LOG] Vendor "${name}" inserted into "${tableUsed}" with ID ${insertedVendor.id}`);

    return { vendor: insertedVendor, tableUsed };
  } catch (err) {
    console.error("[ERROR] Failed to insert vendor:", err);
    throw err;
  }
}

module.exports = { insertVendor };