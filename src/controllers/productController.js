// const { Product } = require("../models");
// const path = require("path");

// exports.createProduct = async (req, res) => {
//   try {
//     const data = req.body;
//     if (req.file) {
//       data.product_image_path = `/uploads/${req.file.filename}`;
//     }
//     const product = await Product.create(data);
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.findAll();
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.getProduct = async (req, res) => {
//   try {
//     const product = await Product.findByPk(req.params.id);
//     if (!product) return res.status(404).json({ message: "Not found" });
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.updateProduct = async (req, res) => {
//   try {
//     const product = await Product.findByPk(req.params.id);
//     if (!product) return res.status(404).json({ message: "Not found" });
//     const data = req.body;
//     if (req.file) {
//       data.product_image_path = `/uploads/${req.file.filename}`;
//     }
//     await product.update(data);
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.deleteProduct = async (req, res) => {
//   try {
//     const product = await Product.findByPk(req.params.id);
//     if (!product) return res.status(404).json({ message: "Not found" });
//     await product.destroy();
//     res.json({ message: "Deleted" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
// exports.filterProducts = async (req, res) => {
//   try {
//     const { category, detailed_category, brand_name, min_price, max_price } = req.query;

//     const filters = {};

//     if (category) filters.product_category = category;
//     if (detailed_category) filters.product_detailed_category = detailed_category;
//     if (brand_name) filters.brand_name = { [Op.iLike]: `%${brand_name}%` };
//     if (min_price || max_price) {
//       filters.price = {};
//       if (min_price) filters.price[Op.gte] = parseFloat(min_price);
//       if (max_price) filters.price[Op.lte] = parseFloat(max_price);
//     }

//     const products = await Product.findAll({ where: filters });

//     res.json({ count: products.length, products });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
// const Product = require("../models/Product");
// const { Op } = require("sequelize");
// const fs = require("fs");

// // ----------------------- CREATE PRODUCT -----------------------
// exports.createProduct = async (req, res) => {
//   try {
//     const {
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description,
//     } = req.body;

//     let productImageData = null;
//     let productImageType = null;

//     if (req.file) {
//       productImageData = fs.readFileSync(req.file.path);
//       productImageType = req.file.mimetype;
//     }

//     const product = await Product.create({
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description,
//       product_real_image: productImageData,
//       product_real_image_type: productImageType,
//     });

//     res.status(201).json({ message: "Product created", product });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ----------------------- GET ALL PRODUCTS -----------------------
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.findAll();
//     res.json({ count: products.length, products });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ----------------------- GET SINGLE PRODUCT -----------------------
// exports.getProduct = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);
//     if (isNaN(id)) return res.status(400).json({ message: "Invalid product ID" });

//     const product = await Product.findByPk(id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     res.json(product);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ----------------------- UPDATE PRODUCT -----------------------
// exports.updateProduct = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);
//     if (isNaN(id)) return res.status(400).json({ message: "Invalid product ID" });

//     const product = await Product.findByPk(id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     const {
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description,
//     } = req.body;

//     let updatedData = {
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description,
//     };

//     if (req.file) {
//       updatedData.product_real_image = fs.readFileSync(req.file.path);
//       updatedData.product_real_image_type = req.file.mimetype;
//     }

//     await product.update(updatedData);

//     res.json({ message: "Product updated", product });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ----------------------- DELETE PRODUCT -----------------------
// exports.deleteProduct = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);
//     if (isNaN(id)) return res.status(400).json({ message: "Invalid product ID" });

//     const product = await Product.findByPk(id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     await product.destroy();
//     res.json({ message: "Product deleted" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ----------------------- FILTER PRODUCTS -----------------------
// // exports.filterProducts = async (req, res) => {
// //   try {
// //     const { category, detailed_category, brand_name, min_price, max_price } = req.query;

// //     const filters = {};

// //     if (category) filters.product_category = category;
// //     if (detailed_category) filters.product_detailed_category = detailed_category;
// //     if (brand_name) filters.brand_name = { [Op.iLike]: `%${brand_name}%` };
// //     if (min_price || max_price) {
// //       filters.price = {};
// //       if (min_price) filters.price[Op.gte] = parseFloat(min_price);
// //       if (max_price) filters.price[Op.lte] = parseFloat(max_price);
// //     }

// //     const products = await Product.findAll({ where: filters });

// //     res.json({ count: products.length, products });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // };
// exports.filterProducts = async (req, res) => {
//   try {
//     const { category, detailed_category, brand_name, min_price, max_price } = req.query;

//     const filters = {};

//     if (category) filters.product_category = category;
//     if (detailed_category) filters.product_detailed_category = detailed_category;
//     if (brand_name) filters.brand_name = { [Op.iLike]: `%${brand_name}%` };
//     if (min_price || max_price) {
//       filters.price = {};
//       if (min_price) filters.price[Op.gte] = parseFloat(min_price);
//       if (max_price) filters.price[Op.lte] = parseFloat(max_price);
//     }

//     const products = await Product.findAll({ where: filters });

//     res.json({ count: products.length, products });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
// const product = require("../models/product"); // ✅ Correct import (no curly braces)
// const { Op } = require("sequelize");
// const fs = require("fs");

// // ---------------- CREATE PRODUCT ----------------
// exports.createProduct = async (req, res) => {
//   try {
//     const {
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description
//     } = req.body;

//     let productImageData = null;
//     let productImageType = null;

//     if (req.file) {
//       productImageData = fs.readFileSync(req.file.path);
//       productImageType = req.file.mimetype;
//     }

//     const product = await Product.create({
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description,
//       product_real_image: productImageData,
//       product_real_image_type: productImageType
//     });

//     res.status(201).json({ message: "Product created", product });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------------- GET ALL PRODUCTS ----------------
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.findAll();
//     res.json({ count: products.length, products });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------------- GET SINGLE PRODUCT ----------------
// exports.getProduct = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);
//     if (isNaN(id)) return res.status(400).json({ message: "Invalid product ID" });

//     const product = await Product.findByPk(id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     res.json(product);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------------- UPDATE PRODUCT ----------------
// exports.updateProduct = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);
//     if (isNaN(id)) return res.status(400).json({ message: "Invalid product ID" });

//     const product = await Product.findByPk(id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     const {
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description
//     } = req.body;

//     const updatedData = {
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description
//     };

//     if (req.file) {
//       updatedData.product_real_image = fs.readFileSync(req.file.path);
//       updatedData.product_real_image_type = req.file.mimetype;
//     }

//     await product.update(updatedData);

//     res.json({ message: "Product updated", product });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------------- DELETE PRODUCT ----------------
// exports.deleteProduct = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);
//     if (isNaN(id)) return res.status(400).json({ message: "Invalid product ID" });

//     const product = await Product.findByPk(id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     await product.destroy();
//     res.json({ message: "Product deleted" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------------- FILTER PRODUCTS ----------------
// exports.filterProducts = async (req, res) => {
//   try {
//     const { category, detailed_category, brand_name, min_price, max_price } = req.query;

//     const filters = {};

//     if (category) filters.product_category = category;
//     if (detailed_category) filters.product_detailed_category = detailed_category;
//     if (brand_name) filters.brand_name = { [Op.iLike]: `%${brand_name}%` };
//     if (min_price || max_price) {
//       filters.price = {};
//       if (min_price) filters.price[Op.gte] = parseFloat(min_price);
//       if (max_price) filters.price[Op.lte] = parseFloat(max_price);
//     }

//     const products = await Product.findAll({ where: filters });

//     res.json({ count: products.length, products });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
// const product = require("../models/product");
// const { Op } = require("sequelize");
// const fs = require("fs");

// exports.createProduct = async (req, res) => {
//   try {
//     const { product_category, product_detailed_category, product_name, brand_name, price, product_color_hex, description } = req.body;
//     let imageData = null, imageType = null;
//     if(req.file) {
//       imageData = fs.readFileSync(req.file.path);
//       imageType = req.file.mimetype;
//     }

//     const product = await Product.create({
//       product_category,
//       product_detailed_category,
//       product_name,
//       brand_name,
//       price,
//       product_color_hex,
//       description,
//       product_real_image: imageData,
//       product_real_image_type: imageType
//     });

//     res.status(201).json({ message: "Product created", product });
//   } catch(err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.getProducts = async (req,res) => {
//   try {
//     const products = await Product.findAll();
//     res.json({ count: products.length, products });
//   } catch(err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.getProduct = async (req,res) => {
//   const id = parseInt(req.params.id);
//   if(isNaN(id)) return res.status(400).json({ message: "Invalid product ID" });
//   const product = await Product.findByPk(id);
//   if(!product) return res.status(404).json({ message: "Product not found" });
//   res.json(product);
// };

// exports.updateProduct = async (req,res) => {
//   try {
//     const id = parseInt(req.params.id);
//     const product = await Product.findByPk(id);
//     if(!product) return res.status(404).json({ message: "Product not found" });

//     const { product_category, product_detailed_category, product_name, brand_name, price, product_color_hex, description } = req.body;
//     let updatedData = { product_category, product_detailed_category, product_name, brand_name, price, product_color_hex, description };
//     if(req.file) {
//       updatedData.product_real_image = fs.readFileSync(req.file.path);
//       updatedData.product_real_image_type = req.file.mimetype;
//     }

//     await product.update(updatedData);
//     res.json({ message: "Product updated", product });
//   } catch(err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.deleteProduct = async (req,res) => {
//   try {
//     const id = parseInt(req.params.id);
//     const product = await Product.findByPk(id);
//     if(!product) return res.status(404).json({ message: "Product not found" });
//     await product.destroy();
//     res.json({ message: "Product deleted" });
//   } catch(err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.filterProducts = async (req,res) => {
//   try {
//     const { category, detailed_category, brand_name, min_price, max_price } = req.query;
//     const filters = {};
//     if(category) filters.product_category = category;
//     if(detailed_category) filters.product_detailed_category = detailed_category;
//     if(brand_name) filters.brand_name = { [Op.iLike]: `%${brand_name}%` };
//     if(min_price || max_price){
//       filters.price = {};
//       if(min_price) filters.price[Op.gte] = parseFloat(min_price);
//       if(max_price) filters.price[Op.lte] = parseFloat(max_price);
//     }

//     const products = await Product.findAll({ where: filters });
//     res.json({ count: products.length, products });
//   } catch(err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
const Product = require("../models/Product");

// ✅ Create Product
exports.createProduct = async (req, res) => {
  try {
    const {
      product_category,
      product_detailed_category,
      product_name,
      brand_name,
      price,
      product_color_hex,
      description,
    } = req.body;

    // file upload (optional)
    let product_real_image = null;
    let product_real_image_type = null;

    if (req.file) {
      product_real_image = req.file.buffer; // Multer stores buffer
      product_real_image_type = req.file.mimetype;
    }

    const product = await Product.create({
      product_category,
      product_detailed_category,
      product_name,
      brand_name,
      price,
      product_color_hex,
      description,
      product_real_image,
      product_real_image_type,
    });

    return res.status(201).json(product);
  } catch (error) {
    console.error("❌ Error creating product:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Get All Products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Filter Products (by category & detailed category)
exports.filterProducts = async (req, res) => {
  try {
    const { category, detailed_category } = req.query;

    const where = {};
    if (category) where.product_category = category;
    if (detailed_category) where.product_detailed_category = detailed_category;

    const products = await Product.findAll({ where });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Get Product by ID
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Product.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.json({ message: "Product deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
