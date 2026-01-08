const { Product, Category } = require('../models');
const { Op } = require('sequelize');

const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';
    const categories = req.query.categories ? req.query.categories.split(',') : [];

    let whereClause = {};
    if (search) {
      whereClause.name = { [Op.like]: `%${search}%` };
    }

    let includeClause = {
      model: Category,
      through: { attributes: [] }
    };

    if (categories.length > 0) {
      includeClause.where = { id: { [Op.in]: categories } };
    }

    const { count, rows } = await Product.findAndCountAll({
      where: whereClause,
      include: [includeClause],
      limit,
      offset,
      order: [['createdAt', 'DESC']],
      distinct: true
    });

    res.json({
      products: rows,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      totalItems: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, description, quantity, categoryIds } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({ message: 'Product name is required' });
    }

    if (quantity < 0) {
      return res.status(400).json({ message: 'Quantity cannot be negative' });
    }

    const existingProduct = await Product.findOne({ where: { name: name.trim() } });
    if (existingProduct) {
      return res.status(400).json({ message: 'Product with this name already exists' });
    }

    const product = await Product.create({
      name: name.trim(),
      description,
      quantity
    });

    if (categoryIds && categoryIds.length > 0) {
      const categories = await Category.findAll({ where: { id: categoryIds } });
      await product.setCategories(categories);
    }

    const productWithCategories = await Product.findByPk(product.id, {
      include: [{ model: Category, through: { attributes: [] } }]
    });

    res.status(201).json(productWithCategories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProducts, createProduct, deleteProduct };
