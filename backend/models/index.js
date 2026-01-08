const sequelize = require('../config/database');
const Product = require('./Product');
const Category = require('./Category');

Product.belongsToMany(Category, {
  through: 'product_categories',
  foreignKey: 'productId',
  otherKey: 'categoryId'
});

Category.belongsToMany(Product, {
  through: 'product_categories',
  foreignKey: 'categoryId',
  otherKey: 'productId'
});

module.exports = { sequelize, Product, Category };
