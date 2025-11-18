const { Product, Category } = require("../models");
const { processCSV } = require("../utils/bulkUpload");
const { generateReport } = require("../utils/reportGenerator");
const { Op } = require("sequelize");
const XLSX = require("xlsx");

// Create a product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, categoryId, image } = req.body;
    const category = await Category.findByPk(categoryId);
    if (!category) return res.status(404).json({ error: "Category not found" });

    const product = await Product.create({ name, price, categoryId, image });
    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to create product", details: err.message });
  }
};

// Get product list with pagination, sorting, search
exports.getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = "ASC", search = "" } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where.name = { [Op.like]: `%${search}%` };
    }

    const products = await Product.findAndCountAll({
      include: Category,
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["price", sort.toUpperCase()]],
    });

    res.json(products);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to fetch products", details: err.message });
  }
};

// Get single product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: Category,
    });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to fetch product", details: err.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const { name, price, categoryId, image } = req.body;
    if (categoryId) {
      const category = await Category.findByPk(categoryId);
      if (!category)
        return res.status(404).json({ error: "Category not found" });
      product.categoryId = categoryId;
    }

    product.name = name || product.name;
    product.price = price || product.price;
    product.image = image || product.image;

    await product.save();
    res.json(product);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to update product", details: err.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    await product.destroy();
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to delete product", details: err.message });
  }
};

// Bulk upload CSV
exports.bulkUpload = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ error: "CSV file is required" });

    const rowCount = await processCSV(req.file.path);
    res.json({ message: `${rowCount} rows processed` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Bulk upload failed", details: err.message });
  }
};

// Bulk upload via Excel/CSV
exports.bulkUploadProducts = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "File is required" });

    // Read uploaded file
    const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);

    if (!data.length) return res.status(400).json({ error: "Empty file" });

    // Create products in DB
    const createdProducts = await Product.bulkCreate(data);
    res.status(201).json(createdProducts);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to upload products", details: err.message });
  }
};

// Generate XLSX report
exports.downloadReport = async (req, res) => {
  try {
    await generateReport(res);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to generate report", details: err.message });
  }
};

// Bulk create products
exports.bulkCreateProducts = async (req, res) => {
  try {
    const products = req.body; // expecting an array of objects
    if (!Array.isArray(products)) {
      return res
        .status(400)
        .json({ error: "Body must be an array of products" });
    }

    const createdProducts = await Product.bulkCreate(products);
    res.status(201).json(createdProducts);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to create products", details: err.message });
  }
};
