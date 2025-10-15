const fs = require("fs");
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

async function testConnection() {
    try {
        console.log("🔌 Testing database connection...");
        const client = await pool.connect();

        // Test basic connection
        const result = await client.query("SELECT NOW()");
        console.log("✅ Database connection successful:", result.rows[0].now);

        // Check if required tables exist
        const tables = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name IN ('Vendors', 'vendor_types', 'vendor_subcategories', 'vendor_subcategory_data')
    `);

        console.log("📋 Found tables:", tables.rows.map(row => row.table_name));

        if (tables.rows.length < 4) {
            console.log("⚠️  Warning: Some required tables are missing. Make sure to run migrations first.");
        }

        client.release();

    } catch (error) {
        console.error("❌ Database connection failed:", error.message);
        console.log("\n💡 Make sure to:");
        console.log("1. Update .env file with correct database credentials");
        console.log("2. Ensure PostgreSQL is running");
        console.log("3. Run database migrations if tables don't exist");
    } finally {
        await pool.end();
    }
}

// Test with sample data
async function testSampleImport() {
    try {
        console.log("\n🧪 Testing with sample data...");

        const rawData = fs.readFileSync("./vendors.json", "utf-8");
        const vendors = JSON.parse(rawData);

        console.log(`📊 Total vendors in file: ${vendors.length}`);
        console.log("📝 Sample vendor structure:");
        console.log(JSON.stringify(vendors[0], null, 2));

        // Test data extraction functions
        const sampleVendor = vendors[0];

        function generateEmail(vendorName) {
            const cleanName = vendorName.replace(/\s+/g, "").toLowerCase();
            return `${cleanName}@autogen.happywedz.com`;
        }

        function extractCity(aboutUs) {
            if (!aboutUs) return "Unknown";
            const cityPatterns = [
                /(?:based in|located in|from)\s+([^,]+)/i,
                /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s*,?\s*(?:Mumbai|Delhi|Bangalore|Chennai|Kolkata|Pune|Hyderabad|Ahmedabad|Jaipur|Lucknow)/i
            ];

            for (const pattern of cityPatterns) {
                const match = aboutUs.match(pattern);
                if (match) {
                    return match[1].trim();
                }
            }
            return "Unknown";
        }

        console.log("\n🔍 Data extraction test:");
        console.log("Generated email:", generateEmail(sampleVendor.Name));
        console.log("Extracted city:", extractCity(sampleVendor.Aboutus));

    } catch (error) {
        console.error("❌ Sample test failed:", error.message);
    }
}

// Run tests
async function runTests() {
    await testConnection();
    await testSampleImport();
}

runTests().catch(console.error);