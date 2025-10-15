// const db = require("../models");
// const GuestList = db.GuestList;

// exports.addGuest = async (req, res) => {
//   console.log("addGuest called");
//   try {
//     const { userId, name, email, group, status, type, menu, companions, seat_number } = req.body;

//     if (!userId || !name || !type || !menu) {
//       return res.status(400).json({ error: "Required fields: userId, name, type, menu" });
//     }

//     const guest = await GuestList.create({ userId, name, email, group, status, type, menu, companions, seat_number });
//     console.log("Guest created:", guest.id);

//     return res.status(201).json({ success: true, guest });
//   } catch (error) {
//     console.error("Add Guest Error:", error);
//     return res.status(500).json({ error: error.message });
//   }
// };

// exports.getGuests = async (req, res) => {
//   console.log("getGuests called");
//   try {
//     const guests = await GuestList.findAll({
//       include: [{ model: db.User, as: "user", attributes: ["id", "name", "email"] }],
//     });

//     console.log("Guests fetched:", guests.length);
//     return res.json({ success: true, guests });
//   } catch (error) {
//     console.error("Get Guests Error:", error);
//     return res.status(500).json({ error: error.message });
//   }
// };

// exports.getGuestById = async (req, res) => {
//   console.log(`getGuestById called with id=${req.params.id}`);
//   try {
//     const guest = await GuestList.findByPk(req.params.id, {
//       include: [{ model: db.User, as: "user", attributes: ["id", "name", "email"] }],
//     });

//     if (!guest) {
//       return res.status(404).json({ error: "Guest not found" });
//     }

//     return res.json({ success: true, guest });
//   } catch (error) {
//     console.error("Get Guest By ID Error:", error);
//     return res.status(500).json({ error: error.message });
//   }
// };
// // exports.getGuestsByUserId = async (req, res) => {
// //   const { userId } = req.params; // assuming you call /guests/user/:userId
// //   console.log(`getGuestsByUserId called with userId=${userId}`);

// //   try {
// //     const guests = await GuestList.findAll({
// //       where: { userId },   // filter by userId
// //       include: [
// //         { model: db.User, as: "user", attributes: ["id", "name", "email"] },
// //       ],
// //     });

// //     if (!guests || guests.length === 0) {
// //       return res.status(404).json({ error: "No guests found for this user" });
// //     }

// //     return res.json({ success: true, guests });
// //   } catch (error) {
// //     console.error("Get Guests By UserId Error:", error);
// //     return res.status(500).json({ error: error.message });
// //   }
// // };


// exports.updateGuest = async (req, res) => {
//   console.log(`updateGuest called with id=${req.params.id}`);
//   try {
//     const guest = await GuestList.findByPk(req.params.id);
//     if (!guest) {
//       return res.status(404).json({ error: "Guest not found" });
//     }

//     await guest.update(req.body);
//     console.log("Guest updated:", guest.id);

//     return res.json({ success: true, guest });
//   } catch (error) {
//     console.error("Update Guest Error:", error);
//     return res.status(500).json({ error: error.message });
//   }
// };

// exports.deleteGuest = async (req, res) => {
//   console.log(`deleteGuest called with id=${req.params.id}`);
//   try {
//     const guest = await GuestList.findByPk(req.params.id);
//     if (!guest) {
//       return res.status(404).json({ error: "Guest not found" });
//     }

//     await guest.destroy();
//     console.log("Guest deleted:", req.params.id);

//     return res.json({ success: true, message: "Guest deleted" });
//   } catch (error) {
//     console.error("Delete Guest Error:", error);
//     return res.status(500).json({ error: error.message });
//   }
// };




const db = require("../models");
const GuestList = db.GuestList;

// ➕ Add Guest
exports.addGuest = async (req, res) => {
  console.log("addGuest called");
  try {
    const { userId, name, email, group, status, type, menu, companions, seat_number } = req.body;

    if (!userId || !name || !type || !menu) {
      return res.status(400).json({ error: "Required fields: userId, name, type, menu" });
    }

    const guest = await GuestList.create({
      userId,
      name,
      email,
      group,
      status,
      type,
      menu,
      companions,
      seat_number,
    });

    console.log("Guest created:", guest.id);
    return res.status(201).json({ success: true, guest });
  } catch (error) {
    console.error("Add Guest Error:", error);
    return res.status(500).json({ error: error.message });
  }
};

// 📋 Get all guests
exports.getGuests = async (req, res) => {
  console.log("getGuests called");
  try {
    const guests = await GuestList.findAll({
      include: [{ model: db.User, as: "user", attributes: ["id", "name", "email"] }],
    });

    console.log("Guests fetched:", guests.length);
    return res.json({ success: true, guests });
  } catch (error) {
    console.error("Get Guests Error:", error);
    return res.status(500).json({ error: error.message });
  }
};

// 🔍 Get guest by ID
exports.getGuestById = async (req, res) => {
  console.log(`getGuestById called with id=${req.params.id}`);
  try {
    const guest = await GuestList.findByPk(req.params.id, {
      include: [{ model: db.User, as: "user", attributes: ["id", "name", "email"] }],
    });

    if (!guest) {
      return res.status(404).json({ error: "Guest not found" });
    }

    return res.json({ success: true, guest });
  } catch (error) {
    console.error("Get Guest By ID Error:", error);
    return res.status(500).json({ error: error.message });
  }
};

// 👥 Get guests by UserId
exports.getGuestsByUserId = async (req, res) => {
  const { userId } = req.params;
  console.log(`getGuestsByUserId called with userId=${userId}`);

  try {
    const guests = await GuestList.findAll({
      where: { userId },
      include: [{ model: db.User, as: "user", attributes: ["id", "name", "email"] }],
    });

    return res.json({ success: true, guests });
  } catch (error) {
    console.error("Get Guests By UserId Error:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✏️ Update guest
exports.updateGuest = async (req, res) => {
  console.log(`updateGuest called with id=${req.params.id}`);
  try {
    const guest = await GuestList.findByPk(req.params.id);
    if (!guest) {
      return res.status(404).json({ error: "Guest not found" });
    }

    await guest.update(req.body);
    console.log("Guest updated:", guest.id);

    return res.json({ success: true, guest });
  } catch (error) {
    console.error("Update Guest Error:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ❌ Delete guest
exports.deleteGuest = async (req, res) => {
  console.log(`deleteGuest called with id=${req.params.id}`);
  try {
    const guest = await GuestList.findByPk(req.params.id);
    if (!guest) {
      return res.status(404).json({ error: "Guest not found" });
    }

    await guest.destroy();
    console.log("Guest deleted:", req.params.id);

    return res.json({ success: true, message: "Guest deleted" });
  } catch (error) {
    console.error("Delete Guest Error:", error);
    return res.status(500).json({ error: error.message });
  }
};




// const db = require('../models');
// const GuestList = db.GuestList;

// // Add Guest
// exports.addGuest = async (req, res) => {
//   try {
//     const { userId, name, email, group, status, type, menu, companions, seat_number } = req.body;

//     if (!userId || !name || !type || !menu) {
//       return res.status(400).json({ error: "Required fields: userId, name, type, menu" });
//     }

//     const guest = await GuestList.create({ userId, name, email, group, status, type, menu, companions, seat_number });
//     res.status(201).json({ success: true, guest });
//   } catch (error) {
//     console.error("Add Guest Error:", error);
//     res.status(500).json({ error: error.message });
//   }
// };

// // Get All Guests
// exports.getGuests = async (req, res) => {
//   try {
//     const guests = await GuestList.findAll({
//       include: [{ model: db.User, as: 'user', attributes: ['id', 'name', 'email'] }]
//     });
//     res.json({ success: true, guests });
//   } catch (error) {
//     console.error("Get Guests Error:", error);
//     res.status(500).json({ error: error.message });
//   }
// };

// // Get Guest by ID
// exports.getGuestById = async (req, res) => {
//   try {
//     const guest = await GuestList.findByPk(req.params.id, {
//       include: [{ model: db.User, as: 'user', attributes: ['id', 'name', 'email'] }]
//     });
//     if (!guest) return res.status(404).json({ error: "Guest not found" });
//     res.json({ success: true, guest });
//   } catch (error) {
//     console.error("Get Guest By ID Error:", error);
//     res.status(500).json({ error: error.message });
//   }
// };

// // Update Guest
// exports.updateGuest = async (req, res) => {
//   try {
//     const guest = await GuestList.findByPk(req.params.id);
//     if (!guest) return res.status(404).json({ error: "Guest not found" });

//     await guest.update({ ...req.body });
//     res.json({ success: true, guest });
//   } catch (error) {
//     console.error("Update Guest Error:", error);
//     res.status(500).json({ error: error.message });
//   }
// };

// // Delete Guest
// exports.deleteGuest = async (req, res) => {
//   try {
//     const guest = await GuestList.findByPk(req.params.id);
//     if (!guest) return res.status(404).json({ error: "Guest not found" });

//     await guest.destroy();
//     res.json({ success: true, message: "Guest deleted" });
//   } catch (error) {
//     console.error("Delete Guest Error:", error);
//     res.status(500).json({ error: error.message });
//   }
// };
