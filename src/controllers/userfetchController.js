const { User, UserFetch } = require("../models");


exports.copyUsers = async (req, res) => {
  try {
   
    const users = await User.findAll({
      attributes: ["id", "name", "city"]
    });

   
    for (const u of users) {
      const exists = await UserFetch.findOne({ where: { userId: u.id } });
      if (!exists) {
        await UserFetch.create({
          userId: u.id,
          name: u.name,
          city: u.city
        });
      }
    }

    
    const all = await UserFetch.findAll();
    res.json({ success: true, userfetch: all });

  } catch (err) {
    console.error("❌ copyUsers error:", err.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
