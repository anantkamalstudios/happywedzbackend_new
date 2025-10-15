'use strict';

const jwt = require("jsonwebtoken");
const { Vendor } = require("../models");

/**
 * Authenticate requests made by Vendors.
 * - Expects Authorization: Bearer <token>
 * - Token payload should include { id, role: 'vendor' }
 * - Attaches the Vendor instance to req.vendor
 */
module.exports = function authenticateVendor() {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token, not authorized" });
      }

      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (!decoded || !decoded.id) {
        return res.status(401).json({ message: "Token missing vendor id" });
      }

      if (decoded.role && decoded.role !== "vendor") {
        return res.status(403).json({ message: "Forbidden: not a vendor token" });
      }

      const vendor = await Vendor.findByPk(decoded.id);
      if (!vendor) {
        return res.status(401).json({ message: "Vendor not found" });
      }

      req.vendor = vendor;
      return next();
    } catch (err) {
      console.error("Vendor auth error:", err.message);
      return res.status(401).json({ message: "Token invalid" });
    }
  };
}