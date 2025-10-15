const { Pool } = require("pg");
require("dotenv").config();

// Database connection pool
const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
});

async function queryVendorAttributes() {
    try {
        console.log("🔍 Querying vendor attributes from database...\n");

        const client = await pool.connect();

        // Query to get vendors with their attributes
        const result = await client.query(`
      SELECT 
        v."businessName",
        v.email,
        v.city,
        vt.name as vendor_type,
        vsd.attributes
      FROM "vendors" v
      JOIN vendor_types vt ON v.vendor_type_id = vt.id
      JOIN vendor_subcategory_data vsd ON v.id = vsd.vendor_id
      ORDER BY v.id
      LIMIT 5
    `);

        console.log(`📊 Found ${result.rows.length} vendors with attributes:\n`);

        result.rows.forEach((vendor, index) => {
            console.log(`--- Vendor ${index + 1}: ${vendor.businessName} ---`);
            console.log(`Email: ${vendor.email}`);
            console.log(`City: ${vendor.city}`);
            console.log(`Type: ${vendor.vendor_type}`);
            console.log("Attributes:");
            console.log(JSON.stringify(vendor.attributes, null, 2));
            console.log("\n");
        });

        // Query to show specific attribute fields
        console.log("🎯 Sample attribute queries:\n");

        const ratingQuery = await client.query(`
      SELECT 
        v."businessName",
        vsd.attributes->>'rating' as rating,
        vsd.attributes->>'review_count' as review_count,
        vsd.attributes->>'photo_package_price' as photo_price
      FROM "vendors" v
      JOIN vendor_subcategory_data vsd ON v.id = vsd.vendor_id
      WHERE vsd.attributes->>'rating' IS NOT NULL
      ORDER BY (vsd.attributes->>'rating')::numeric DESC
      LIMIT 3
    `);

        console.log("Top rated vendors:");
        ratingQuery.rows.forEach(vendor => {
            console.log(`- ${vendor.businessName}: ${vendor.rating} stars (${vendor.review_count} reviews) - Photo: ${vendor.photo_price}`);
        });

        // Query to show services breakdown
        const servicesQuery = await client.query(`
      SELECT 
        vsd.attributes->>'services' as services,
        COUNT(*) as count
      FROM vendor_subcategory_data vsd
      WHERE vsd.attributes->>'services' IS NOT NULL
      GROUP BY vsd.attributes->>'services'
      ORDER BY count DESC
      LIMIT 5
    `);

        console.log("\n📋 Most common services:");
        servicesQuery.rows.forEach(service => {
            console.log(`- ${service.services}: ${service.count} vendors`);
        });

        client.release();

    } catch (error) {
        console.error("❌ Query failed:", error.message);
    } finally {
        await pool.end();
    }
}

// Run the query
queryVendorAttributes().catch(console.error);