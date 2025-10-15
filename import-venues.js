const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

const FILE_PATH = path.join(__dirname, "venues.json");
const BATCH_SIZE = 100;

// ✅ Utility functions
function generateEmail(name) {
  const clean = name.replace(/\s+/g, "").toLowerCase();
  return `${clean}@venueimport.com`;
}

function extractCityFromAddress(address) {
  if (!address) return null;
  const parts = address.split(",").map((p) => p.trim());
  return parts[parts.length - 1] || null;
}

// ✅ Auto-match venue subcategory by keywords in name/aboutus
function determineVenueSubcategory(v) {
  const text = `${v.Name || ""} ${v.Aboutus || ""}`.toLowerCase();

  // Resorts
  if (text.includes("resort") || text.includes("resorts"))
    return { id: 33, name: "Wedding Resorts" };

  // Priority 1: Banquet Hall
  if (
    text.includes("banquet") ||
    text.includes("hall") ||
    text.includes("halls")
  )
    return { id: 2, name: "Banquet Hall" };

  // Gardens / Lawns
  if (
    text.includes("lawn") ||
    text.includes("garden") ||
    text.includes("gardens")
  )
    return { id: 3, name: "Marriage Garden / Lawns" };

  // Destination wedding venues
  if (text.includes("destination"))
    return { id: 35, name: "Destination Wedding Venues" };

  // Hotels
  if (text.includes("hotel") || text.includes("hotels"))
    return { id: 37, name: "4 Star And Above Wedding Hotels" };

  // Farmhouses
  if (
    text.includes("farm") ||
    text.includes("farmhouse") ||
    text.includes("Farm")
  )
    return { id: 38, name: "Wedding Farmhouses" };

  // Small / Party halls
  if (text.includes("small") || text.includes("party"))
    return { id: 34, name: "Small Functions / Party Halls" };

  // Default fallback → Banquet Hall
  return { id: 2, name: "Banquet Halls" };
}

// ✅ Vendor Type ID for Venues
const VENDOR_TYPE_ID = 2;

async function importVenues() {
  const raw = fs.readFileSync(FILE_PATH, "utf8");
  const parsed = JSON.parse(raw);

  const venues = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed.data)
    ? parsed.data
    : parsed.data && Array.isArray(parsed.data.data)
    ? parsed.data.data
    : [];

  console.log(`Found ${venues.length} venues to import`);

  if (venues.length === 0) {
    console.log("No venues found — exiting.");
    return;
  }

  const client = await pool.connect();
  let processed = 0,
    inserted = 0,
    updated = 0,
    errors = 0;

  try {
    await client.query("BEGIN");

    for (let i = 0; i < venues.length; i++) {
      const v = venues[i];
      const savepoint = `sp_${i}`;
      await client.query(`SAVEPOINT ${savepoint}`);

      try {
        const email = generateEmail(v.Name);
        const city = extractCityFromAddress(v.Address);

        // ✅ Check if vendor already exists
        const vendorRes = await client.query(
          'SELECT id FROM "vendors" WHERE email = $1 LIMIT 1',
          [email]
        );

        let vendorId;

        if (vendorRes.rowCount > 0) {
          vendorId = vendorRes.rows[0].id;
          await client.query(
            'UPDATE "vendors" SET "businessName"=$1, city=$2, vendor_type_id=$3, "updatedAt"=NOW() WHERE id=$4',
            [v.Name, city, VENDOR_TYPE_ID, vendorId]
          );
          updated++;
        } else {
          const ins = await client.query(
            'INSERT INTO "vendors" ("businessName", email, phone, city, vendor_type_id, password, profile_completed, status, "createdAt", "updatedAt") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW(),NOW()) RETURNING id',
            [
              v.Name,
              email,
              v.Phone || "0000000000",
              city,
              VENDOR_TYPE_ID,
              "temp_password_123",
              false,
              "approved",
            ]
          );
          vendorId = ins.rows[0].id;
          inserted++;
        }

        // ✅ Match to subcategory by name/aboutus keywords
        const subcat = determineVenueSubcategory(v);
        const subId = subcat.id;

        // ✅ Prepare attributes JSON (WITHOUT raw)
        const attributes = {
          vendor_name: v.Name,
          url: v.URL || null,
          address: v.Address || null,
          city,
          rating: v.rating || null,
          review_count: v.review || 0,
          area: v.Area || null,
          veg_price: v.Veg_Price || null,
          non_veg_price: v.Non_veg_price || null,
          about_us: v.Aboutus || null,
          rooms: v.RoomCount || null,
          catering_policy: v.Catering_policyy || v.Catering_policy || null,
          decor_policy: v.Decor_policy || null,
          imported_at: new Date().toISOString(),
        };

        const attrStr = JSON.stringify(attributes);

        // ✅ Insert or update vendor_subcategory_data
        const exists = await client.query(
          "SELECT id FROM vendor_subcategory_data WHERE vendor_id=$1 AND vendor_subcategory_id=$2",
          [vendorId, subId]
        );

        if (exists.rowCount > 0) {
          await client.query(
            "UPDATE vendor_subcategory_data SET attributes=$1, updated_at=NOW() WHERE vendor_id=$2 AND vendor_subcategory_id=$3",
            [attrStr, vendorId, subId]
          );
        } else {
          await client.query(
            "INSERT INTO vendor_subcategory_data (vendor_id, vendor_subcategory_id, attributes, created_at, updated_at) VALUES ($1,$2,$3,NOW(),NOW())",
            [vendorId, subId, attrStr]
          );
        }

        console.log(
          `✅ Imported: ${v.Name} → ${subcat.name} (ID ${subcat.id})`
        );

        await client.query(`RELEASE SAVEPOINT ${savepoint}`);
        processed++;

        if ((i + 1) % BATCH_SIZE === 0) {
          await client.query("COMMIT");
          await client.query("BEGIN");
          console.log(`🔹 Committed batch ${i + 1}/${venues.length}`);
        }
      } catch (err) {
        await client.query(`ROLLBACK TO SAVEPOINT ${savepoint}`);
        console.error(`❌ Error importing ${v.Name}: ${err.message}`);
        errors++;
      }
    }

    await client.query("COMMIT");
    console.log("🎯 Import Complete!");
    console.log(
      `Processed: ${processed}, Inserted: ${inserted}, Updated: ${updated}, Errors: ${errors}`
    );
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("🚨 Fatal Error:", err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

importVenues();