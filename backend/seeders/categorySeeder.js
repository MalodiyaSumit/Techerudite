const { sequelize, Category } = require('../models');

const categories = [
  { name: 'Electronics' },
  { name: 'Clothing' },
  { name: 'Books' },
  { name: 'Home & Kitchen' },
  { name: 'Sports' },
  { name: 'Toys' },
  { name: 'Beauty' },
  { name: 'Automotive' }
];

const seedCategories = async () => {
  try {
    await sequelize.sync();

    for (const category of categories) {
      await Category.findOrCreate({
        where: { name: category.name },
        defaults: category
      });
    }

    console.log('Categories seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();
