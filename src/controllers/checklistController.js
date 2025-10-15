
// const db = require("../models");
// const { Checklist, VendorType } = db;

// // âž• Create Task
// exports.createTask = async (req, res) => {
//   try {
//     // const { title, category, period } = req.body;
//     const { vendor_type_id, text, time_period } = req.body;
//     const userId = req.user?.id;

//     if (!userId) {
//       return res.status(401).json({ error: "Unauthorized: User not authenticated" });
//     }
//     if (!title || !category || !period) {
//       return res.status(400).json({ error: "Missing required fields: title, category, period" });
//     }
    
//     const vendorType = await VendorType.findByPk(category);
//     if (!vendorType) {
//       return res.status(400).json({ error: "Invalid category/vendor type" });
//     }

//     const task = await Checklist.create({
//   user_id: userId,
//   category: vendor_type_id,
//   title: text,
//   period: time_period,
//   status: "pending",
// });

//     res.status(201).json(task);
//   } catch (err) {
//     console.error("Error creating task:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };


// exports.getTasks = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) {
//       return res.status(401)    .json({ error: "Unauthorized: User not authenticated" });
//     }

//     const { status, category, period } = req.query;

//     const where = { user_id: userId };
//     if (status && status !== "all") where.status = status;
//     if (category) where.category = category;
//     if (period) where.period = period;

//     const tasks = await Checklist.findAll({
//       where,
//       include: [
//         {
//           model: VendorType,
//           as: "vendorType",
//           attributes: ["id", "name"],
//         },
//       ],
//       order: [["id", "ASC"]],
//     });

//     res.json(tasks);
//   } catch (err) {
//     console.error("Error fetching tasks:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };
// // ðŸ“Œ Get Task by ID
// exports.getTaskById = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) {
//       return res.status(401).json({ error: "Unauthorized: User not authenticated" });
//     }

//     const { id } = req.params;
//     const task = await Checklist.findOne({
//       where: { id, user_id: userId },
//       include: [
//         {
//           model: VendorType,
//           as: "vendorType",
//           attributes: ["id", "name"],
//         },
//       ],
//     });

//     if (!task) {
//       return res.status(404).json({ error: "Task not found" });
//     }

//     res.json(task);
//   } catch (err) {
//     console.error("Error fetching task by ID:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // âœ… Toggle Status
// exports.updateStatus = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) {
//       return res.status(401).json({ error: "Unauthorized: User not authenticated" });
//     }

//     const { id } = req.params;
//     const task = await Checklist.findByPk(id);

//     if (!task) {
//       return res.status(404).json({ error: "Task not found" });
//     }

//     // Authorization check
//     if (task.user_id !== userId) {
//       return res.status(403).json({ error: "Forbidden: Cannot update task of another user" });
//     }

//     const newStatus = task.status === "completed" ? "pending" : "completed";
//     await task.update({ status: newStatus });

//     res.json(task);
//   } catch (err) {
//     console.error("Error updating task:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // ðŸ—‘ Delete Task
// exports.deleteTask = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) {
//       return res.status(401).json({ error: "Unauthorized: User not authenticated" });
//     }

//     const { id } = req.params;
//     const task = await Checklist.findByPk(id);

//     if (!task) {
//       return res.status(404).json({ error: "Task not found" });
//     }

//     // Authorization check
//     if (task.user_id !== userId) {
//       return res.status(403).json({ error: "Forbidden: Cannot delete task of another user" });
//     }

//     await task.destroy();
//     res.json({ message: "Task deleted successfully" });
//   } catch (err) {
//     console.error("Error deleting task:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };




// const db = require("../models");
// const { Checklist, VendorType } = db;

// // ✅ Create Task
// exports.createTask = async (req, res) => {
//   try {
//     const { vendor_type_id, text, time_period } = req.body;
//     const userId = req.user?.id;

//     if (!userId) {
//       return res.status(401).json({ error: "Unauthorized: User not authenticated" });
//     }

//     if (!vendor_type_id || !text || !time_period) {
//       return res.status(400).json({ error: "Missing required fields: vendor_type_id, text, time_period" });
//     }

//     const vendorType = await VendorType.findByPk(vendor_type_id);
//     if (!vendorType) {
//       return res.status(400).json({ error: "Invalid vendor_type_id" });
//     }

//     const task = await Checklist.create({
//       user_id: userId,
//       category: vendor_type_id,
//       title: text,
//       period: time_period,
//       status: "pending",
//     });

//     res.status(201).json(task);
//   } catch (err) {
//     console.error("Error creating task:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // 📋 Get Tasks
// exports.getTasks = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     const { status, category, period } = req.query;

//     const where = { user_id: userId };
//     if (status && status !== "all") where.status = status;
//     if (category) where.category = category;
//     if (period) where.period = period;

//     const tasks = await Checklist.findAll({
//       where,
//       include: [
//         {
//           model: VendorType,
//           as: "vendorType",
//           attributes: ["id", "name"],
//         },
//       ],
//       order: [["id", "ASC"]],
//     });

//     res.json(tasks);
//   } catch (err) {
//     console.error("Error fetching tasks:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // 📌 Get Task by ID
// exports.getTaskById = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     const { id } = req.params;
//     const task = await Checklist.findOne({
//       where: { id, user_id: userId },
//       include: [
//         {
//           model: VendorType,
//           as: "vendorType",
//           attributes: ["id", "name"],
//         },
//       ],
//     });

//     if (!task) return res.status(404).json({ error: "Task not found" });

//     res.json(task);
//   } catch (err) {
//     console.error("Error fetching task by ID:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // ✅ Toggle Status
// exports.updateStatus = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     const { id } = req.params;
//     const task = await Checklist.findByPk(id);
//     if (!task) return res.status(404).json({ error: "Task not found" });
//     if (task.user_id !== userId) return res.status(403).json({ error: "Forbidden" });

//     const newStatus = task.status === "completed" ? "pending" : "completed";
//     await task.update({ status: newStatus });

//     res.json(task);
//   } catch (err) {
//     console.error("Error updating task:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // ❌ Delete Task
// exports.deleteTask = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     const { id } = req.params;
//     const task = await Checklist.findByPk(id);
//     if (!task) return res.status(404).json({ error: "Task not found" });
//     if (task.user_id !== userId) return res.status(403).json({ error: "Forbidden" });

//     await task.destroy();
//     res.json({ message: "Task deleted successfully" });
//   } catch (err) {
//     console.error("Error deleting task:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };



const db = require('../models');
const { Checklist, VendorType } = db;

// ✅ Create Task
// exports.createTask = async (req, res) => {
//   try {
//     const { vendor_type_id, text, time_period } = req.body;
//     const userId = req.user?.id;

//     if (!userId) return res.status(401).json({ error: 'Unauthorized' });
//     if (!vendor_type_id || !text || !time_period)
//       return res.status(400).json({ error: 'Missing required fields' });

//     const vendorType = await VendorType.findByPk(vendor_type_id);
//     if (!vendorType) return res.status(400).json({ error: 'Invalid vendor_type_id' });

//     const task = await Checklist.create({
//       userId,
//       category: vendor_type_id,
//       title: text,
//       period: time_period,
//     });

//     res.status(201).json(task);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

exports.createTask = async (req, res) => {
  try {
    const { vendor_type_id, text, time_period } = req.body;   
    const userId = req.user?.id;                            

    if (!userId) return res.status(401).json({ error: 'Unauthorized' });
    if (!vendor_type_id || !text || !time_period)
      return res.status(400).json({ error: 'Missing required fields' });

   
    const vendorType = await VendorType.findByPk(vendor_type_id);
    if (!vendorType) return res.status(400).json({ error: 'Invalid vendor_type_id' });

    const task = await Checklist.create({
      userId,
      category: vendor_type_id,
      title: text,
      period: time_period,
    });

    res.status(201).json(task); // <-- you should get here
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 📋 Get Tasks
exports.getTasks = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const { status, category, period } = req.query;
    const where = { userId };
    if (status && status !== 'all') where.status = status;
    if (category) where.category = category;
    if (period) where.period = period;

    const tasks = await Checklist.findAll({
      where,
      include: [{ model: VendorType, as: 'vendorType', attributes: ['id', 'name'] }],
      order: [['id', 'ASC']],
    });

    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 📌 Get Task by ID
exports.getTaskById = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const { id } = req.params;
    const task = await Checklist.findOne({
      where: { id, userId },
      include: [{ model: VendorType, as: 'vendorType', attributes: ['id', 'name'] }],
    });

    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// ✅ Toggle Status
exports.updateStatus = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const { id } = req.params;
    const task = await Checklist.findByPk(id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (task.userId !== userId) return res.status(403).json({ error: 'Forbidden' });

    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    await task.update({ status: newStatus });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// ❌ Delete Task
exports.deleteTask = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const { id } = req.params;
    const task = await Checklist.findByPk(id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (task.userId !== userId) return res.status(403).json({ error: 'Forbidden' });

    await task.destroy();
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

