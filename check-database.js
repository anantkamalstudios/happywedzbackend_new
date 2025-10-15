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

async function checkDatabase() {
    try {
        console.log("🔍 Checking database contents...\n");

        const client = await pool.connect();

        // Check vendors table
        const vendorsResult = await client.query('SELECT COUNT(*) as count FROM "Vendors"');
        console.log(`📊 Total vendors in database: ${vendorsResult.rows[0].count}`);

        // Check vendor types
        const typesResult = await client.query('SELECT COUNT(*) as count FROM vendor_types');
        console.log(`📊 Total vendor types: ${typesResult.rows[0].count}`);

        // Check vendor subcategories
        const subcategoriesResult = await client.query('SELECT COUNT(*) as count FROM vendor_subcategories');
        console.log(`📊 Total vendor subcategories: ${subcategoriesResult.rows[0].count}`);

        // Check vendor subcategory data
        const dataResult = await client.query('SELECT COUNT(*) as count FROM vendor_subcategory_data');
        console.log(`📊 Total vendor subcategory data: ${dataResult.rows[0].count}`);

        // Show sample vendors
        const sampleVendors = await client.query(`
      SELECT 
        v."businessName",
        v.email,
        v.city,
        vt.name as vendor_type,
        vsd.attributes->>'rating' as rating
      FROM "Vendors" v
      LEFT JOIN vendor_types vt ON v.vendor_type_id = vt.id
      LEFT JOIN vendor_subcategory_data vsd ON v.id = vsd.vendor_id
      ORDER BY v.id
      LIMIT 10
    `);

        console.log(`\n📋 Sample vendors in database:`);
        sampleVendors.rows.forEach((vendor, index) => {
            console.log(`${index + 1}. ${vendor.businessName} (${vendor.email}) - ${vendor.city} - ${vendor.vendor_type} - Rating: ${vendor.rating}`);
        });

        // Show vendor types
        const vendorTypes = await client.query('SELECT * FROM vendor_types ORDER BY id');
        console.log(`\n🏷️  Vendor types:`);
        vendorTypes.rows.forEach(type => {
            console.log(`- ${type.id}: ${type.name}`);
        });

        client.release();

    } catch (error) {
        console.error("❌ Database check failed:", error.message);
    } finally {
        await pool.end();
    }
}

// Run the check
checkDatabase().catch(console.error);