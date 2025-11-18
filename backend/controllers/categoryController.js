const { Category } = require("../models");

// Create a new category
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.create({ name });
    res.status(201).json(category);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to create category", details: err.message });
  }
};

// Bulk create categories
exports.bulkCreateCategories = async (req, res) => {
  try {
    const categories = req.body; // expecting an array of objects
    if (!Array.isArray(categories)) {
      return res.status(400).json({ error: "Body must be an array" });
    }

    const createdCategories = await Category.bulkCreate(categories);
    res.status(201).json(createdCategories);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to create categories", details: err.message });
  }
};

// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to fetch categories", details: err.message });
  }
};

// Get single category by ID
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ error: "Category not found" });
    res.json(category);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to fetch category", details: err.message });
  }
};

// Update a category
exports.updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ error: "Category not found" });

    category.name = name || category.name;
    await category.save();
    res.json(category);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to update category", details: err.message });
  }
};

// Delete a category
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ error: "Category not found" });

    await category.destroy();
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to delete category", details: err.message });
  }
};
