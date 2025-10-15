
// const jwt = require("jsonwebtoken"); // ✅ Import this at the top
// const { User } = require("../models");

// const authenticate = (roles = []) => {
//   return async (req, res, next) => {
//     try {
//       const authHeader = req.headers.authorization;
//       if (!authHeader || !authHeader.startsWith("Bearer")) {
//         return res.status(401).json({ message: "No token, not authorized" });
//       }

//       const token = authHeader.split(" ")[1];
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       const user = await User.findByPk(decoded.id);
//       if (!user) return res.status(401).json({ message: "User not found" });

//       if (roles.length && !roles.includes(user.role)) {
//         return res.status(403).json({ message: "Forbidden: insufficient role" });
//       }

//       req.user = user;
//       req.userRole = user.role;
//       next();
//     } catch (err) {
//       console.error("Auth error:", err.message);
//       res.status(401).json({ message: "Token invalid" });
//     }
//   };
// };

// module.exports = authenticate;



const jwt = require("jsonwebtoken");
const { User } = require("../models");

const authenticate = (roles = []) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token, not authorized" });
      }

      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (!decoded?.id) {
        return res.status(401).json({ message: "Invalid token payload" });
      }

      // ✅ Explicitly ensure integer ID for PostgreSQL
      const userId = parseInt(decoded.id, 10);

      // ✅ Add logging for debugging (optional)
      console.log("Decoded userId:", userId);

      // ✅ Use findOne instead of findByPk (safer for schema issues)
      const user = await User.findOne({ where: { id: userId } });

      if (!user) {
        console.error("User not found in DB for ID:", userId);
        return res.status(404).json({ message: "User not found" });
      }

      // ✅ Check roles if required
      if (roles.length && !roles.includes(user.role)) {
        return res.status(403).json({ message: "Forbidden: insufficient role" });
      }

      req.user = user;
      next();
    } catch (err) {
      console.error("Auth error:", err.message);
      return res.status(401).json({ message: "Token invalid or expired" });
    }
  };
};

module.exports = authenticate;




