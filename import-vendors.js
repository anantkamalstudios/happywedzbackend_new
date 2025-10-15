const fs = require("fs");
const { Pool } = require("pg");
require("dotenv").config();

// --- START: Configuration for Target Vendor/Subcategory IDs (FIXED) ---
// We are only importing all vendors under Photographers (ID 1, Subcategory ID 1)
const TARGET_VENDOR_TYPE_ID = 1;
const TARGET_SUBCATEGORY_ID = 1;
const TARGET_VENDOR_TYPE_NAME = "Photographers";
// --- END: Configuration for Target Vendor/Subcategory IDs ---

// Database connection pool
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

const FILE_PATH = "./vendors.json";
const BATCH_SIZE = 100; // Process in smaller batches for better performance

// Helper function to generate email from vendor name
function generateEmail(vendorName) {
  const cleanName = vendorName.replace(/\s+/g, "").toLowerCase();
  return `${cleanName}@autogen.happywedz.com`;
}

function generateSlug(name) {
  const cleanName = name
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // remove special characters
    .replace(/\s+/g, "-") // spaces → dashes
    .replace(/-+/g, "-"); // multiple dashes → single dash
  const uniqueId = Math.floor(Math.random() * 9000) + 1000; // 4-digit random number
  return `${cleanName}-${uniqueId}`;
}

// Helper function to extract city from Aboutus text
function extractCity(aboutUs) {
  if (!aboutUs) return "Unknown";

  // Common city patterns
  const cityPatterns = [
    /(?:based in|located in|from)\s+([^,]+)/i,
    /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s*,?\s*(?:Mumbai|Delhi|Bangalore|Chennai|Kolkata|Pune|Hyderabad|Ahmedabad|Jaipur|Lucknow|Kanpur|Nagpur|Indore|Thane|Bhopal|Visakhapatnam|Pimpri|Patna|Vadodara|Ghaziabad|Ludhiana|Agra|Nashik|Faridabad|Meerut|Rajkot|Kalyan|Vasai|Varanasi|Srinagar|Aurangabad|Navi Mumbai|Solapur|Vijayawada|Kolhapur|Amritsar|Noida|Ranchi|Howrah|Coimbatore|Raipur|Jabalpur|Gwalior|Chandigarh|Tiruchirappalli|Mysore|Bhubaneswar|Kochi|Bhavnagar|Salem|Warangal|Guntur|Bhiwandi|Amravati|Nanded|Kolhapur|Sangli|Malegaon|Ulhasnagar|Jalgaon|Latur|Ahmadnagar|Dhule|Ichalkaranji|Parbhani|Jalna|Bhusawal|Panvel|Satara|Beed|Yavatnagar|Kamptee|Gondia|Barshi|Achalpur|Osmanabad|Nandurbar|Wardha|Udgir|Hinganghat)/i,
  ];

  for (const pattern of cityPatterns) {
    const match = aboutUs.match(pattern);
    if (match) {
      return match[1].trim();
    }
  }

  return "Unknown";
}

// Helper function to determine vendor type based on services
// 🔥 MODIFIED: This function now ALWAYS returns "Photographers"
function determineVendorType(aboutUs, offerings) {
  return TARGET_VENDOR_TYPE_NAME;
}

// --- Main Import Function ---
async function importVendors() {
  try {
    console.log("🚀 Starting vendor import process...");

    // Read and parse the vendors.json file
    const rawData = fs.readFileSync(FILE_PATH, "utf-8");
    const parsed = JSON.parse(rawData);

    // ✅ Robust handling: accept raw array, { data: [...] } or nested { data: { data: [...] } }
    let vendors = [];
    if (Array.isArray(parsed)) {
      vendors = parsed;
    } else if (Array.isArray(parsed.data)) {
      vendors = parsed.data;
    } else if (parsed.data && Array.isArray(parsed.data.data)) {
      vendors = parsed.data.data;
    } else {
      vendors = [];
    }

    console.log(`📊 Found ${vendors.length} vendors to process...`);
    console.log(
      `🎯 Importing ALL ${vendors.length} vendors as **${TARGET_VENDOR_TYPE_NAME}** (Type ID: ${TARGET_VENDOR_TYPE_ID}, Subcategory ID: ${TARGET_SUBCATEGORY_ID})`
    );

    if (vendors.length === 0) {
      console.error("❌ No vendors found in the JSON file!");
      return;
    }

    let processed = 0;
    let errors = 0;
    let successful = 0;
    let directImported = 0;
    let generatedImported = 0;

    // Process vendors in batches
    for (let i = 0; i < vendors.length; i += BATCH_SIZE) {
      const batch = vendors.slice(i, i + BATCH_SIZE);
      const client = await pool.connect();

      try {
        await client.query("BEGIN");

        for (const vendorItem of batch) {
          let vendor = vendorItem;
          if (
            vendor &&
            vendor.data &&
            !Array.isArray(vendor.data) &&
            (vendor.data.vendor_id || vendor.data.attributes)
          ) {
            vendor = vendor.data;
          }

          if (!vendor) continue;

          try {
            // --- Direct Import Logic (for pre-shaped data) ---
            if (
              vendor &&
              (vendor.vendor_id || vendor.vendorId || vendor.vendorId === 0) &&
              (vendor.vendor_subcategory_id ||
                vendor.vendorSubcategoryId ||
                vendor.vendor_subcategory_id === 0) &&
              vendor.attributes
            ) {
              const vId = vendor.vendor_id;
              const subcatId = vendor.vendor_subcategory_id;

              // Force skip if the direct import specifies a different subcategory ID
              if (subcatId !== TARGET_SUBCATEGORY_ID) {
                // If it's pre-shaped data but points to a different ID, we skip it
                continue;
              }

              const attributesValue = JSON.stringify(vendor.attributes);
              const mediaValue = vendor.media
                ? JSON.stringify(vendor.media)
                : null;
              const createdAtValue = vendor.createdAt
                ? vendor.createdAt
                : new Date().toISOString();
              const updatedAtValue = vendor.updatedAt
                ? vendor.updatedAt
                : createdAtValue;

              const existingDirect = await client.query(
                "SELECT id FROM vendor_subcategory_data WHERE vendor_id = $1 AND vendor_subcategory_id = $2",
                [vId, subcatId]
              );

              if (existingDirect.rows.length > 0) {
                // Update
                await client.query(
                  'UPDATE vendor_subcategory_data SET attributes = $1, media = $2, "updatedAt" = $3 WHERE vendor_id = $4 AND vendor_subcategory_id = $5',
                  [attributesValue, mediaValue, updatedAtValue, vId, subcatId]
                );
              } else {
                // Insert
                await client.query(
                  'INSERT INTO vendor_subcategory_data (vendor_id, vendor_subcategory_id, attributes, media, "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, $5, $6)',
                  [
                    vId,
                    subcatId,
                    attributesValue,
                    mediaValue,
                    createdAtValue,
                    updatedAtValue,
                  ]
                );
              }

              if (successful < 3) {
                console.log(`📝 Direct-import attributes for vendor_id=${vId}`);
              }

              successful++;
              directImported++;
              continue; // move to next item in batch
            }
            // --- End Direct Import Logic ---

            // --- Generated Import Logic (Importing all as Photographers) ---

            const vendorTypeName = TARGET_VENDOR_TYPE_NAME; // Always "Photographers"
            const vendorTypeId = TARGET_VENDOR_TYPE_ID; // Always 1
            const subcategoryId = TARGET_SUBCATEGORY_ID; // Always 1

            // Generate email if not provided
            const email =
              vendor.email && vendor.email.trim() !== ""
                ? vendor.email
                : generateEmail(vendor.Name);

            // Extract city from Aboutus
            const city = extractCity(vendor.Aboutus);
            const slug = generateSlug(vendor.Name);

            // Truncate strings
            const businessName =
              vendor.Name.length > 255
                ? vendor.Name.substring(0, 252) + "..."
                : vendor.Name;

            const truncatedAboutUs =
              vendor.Aboutus && vendor.Aboutus.length > 1000
                ? vendor.Aboutus.substring(0, 997) + "..."
                : vendor.Aboutus;

            const truncatedOfferings =
              vendor.Offerings && vendor.Offerings.length > 500
                ? vendor.Offerings.substring(0, 497) + "..."
                : vendor.Offerings;

            // Check if vendor already exists in "Vendors" table
            const existingVendor = await client.query(
              'SELECT id FROM "vendors" WHERE email = $1',
              [email]
            );

            let vendorId;
            if (existingVendor.rows.length > 0) {
              // Update existing vendor with FIXED type ID
              const updateResult = await client.query(
                `UPDATE "vendors" SET 
                                 "businessName" = $1,
                                 city = $2,
                                 vendor_type_id = $3,
                                 "updatedAt" = NOW()
                                 WHERE email = $4
                                 RETURNING id`,
                [businessName, city, vendorTypeId, email]
              );
              vendorId = updateResult.rows[0].id;
            } else {
              // Insert new vendor with FIXED type ID
              const insertResult = await client.query(
                `INSERT INTO "vendors" ("businessName", email, phone, city, vendor_type_id, password, profile_completed, status, "createdAt", "updatedAt")
                                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
                                 RETURNING id`,
                [
                  businessName,
                  email,
                  "0000000000",
                  city,
                  vendorTypeId, // Always TARGET_VENDOR_TYPE_ID (1)
                  "temp_password_123",
                  false,
                  "approved",
                ]
              );
              vendorId = insertResult.rows[0].id;
            }

            // Create comprehensive subcategory data (attributes)
            const subcategoryData = {
              vendor_name: businessName,
              slug,
              rating: vendor.rating || null,
              review_count: vendor.review || 0,
              photo_package_price: vendor.PhotoPackage || null,
              photo_video_package_price: vendor.Photo_video || null,
              about_us: truncatedAboutUs || null,
              offerings: truncatedOfferings || null,
              services: vendor.Offerings
                ? vendor.Offerings.split(",").map((s) =>
                    s.trim().substring(0, 100)
                  )
                : [],
              payment_terms: vendor.Payment || null,
              travel_info: vendor.Travel || null,
              delivery_time: vendor.Delivery || null,
              wedmegood_url: vendor.URL || null,
              wedmegood_since: vendor.WedMeGood || null,
              wedmegood_id: vendor.id || null,
              extracted_city: city,
              vendor_type: vendorTypeName,
              generated_email: email,
              imported_at: new Date().toISOString(),
              ...vendor,
              Aboutus: truncatedAboutUs,
              Offerings: truncatedOfferings,
            };

            // Check if vendor subcategory data already exists (using FIXED IDs)
            const existingData = await client.query(
              "SELECT id FROM vendor_subcategory_data WHERE vendor_id = $1 AND vendor_subcategory_id = $2",
              [vendorId, subcategoryId]
            );

            const attributesValue = JSON.stringify(subcategoryData);
            const mediaValue = null;

            if (existingData.rows.length > 0) {
              // Update existing data
              await client.query(
                "UPDATE vendor_subcategory_data SET attributes = $1, media = $2 WHERE vendor_id = $3 AND vendor_subcategory_id = $4",
                [attributesValue, mediaValue, vendorId, subcategoryId]
              );
            } else {
              // Insert new data
              await client.query(
                "INSERT INTO vendor_subcategory_data (vendor_id, vendor_subcategory_id, attributes, media) VALUES ($1, $2, $3, $4)",
                [vendorId, subcategoryId, attributesValue, mediaValue]
              );
            }

            if (successful < 3) {
              console.log(`📝 Sample attributes for ${businessName}`);
            }
            successful++;
            generatedImported++;
          } catch (vendorError) {
            console.error(
              `❌ Error processing vendor ${vendor.Name}:`,
              vendorError.message
            );
            errors++;
          }
        }

        await client.query("COMMIT");
        processed += batch.length;
        console.log(`✅ Processed ${processed}/${vendors.length} vendors`);
      } catch (batchError) {
        await client.query("ROLLBACK");
        console.error("❌ Batch failed:", batchError.message);
        errors += batch.length;
      } finally {
        client.release();
      }
    }

    console.log(`🎉 Import complete!`);
    console.log(`📈 Successfully imported: ${successful} vendors`);
    console.log(`Total processed: ${processed} vendors`);
    console.log(`❌ Errors: ${errors} vendors`);
  } catch (error) {
    console.error("💥 Fatal error:", error);
  } finally {
    await pool.end();
  }
}

// Run the import
importVendors().catch((err) => {
  console.error("💥 Unhandled error:", err);
  process.exit(1);
});