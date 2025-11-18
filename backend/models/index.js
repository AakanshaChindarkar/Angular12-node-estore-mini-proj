const { Sequelize, DataTypes } = require("sequelize");
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
  }
);

const User = require("./user")(sequelize, DataTypes);
const Category = require("./category")(sequelize, DataTypes);
const Product = require("./product")(sequelize, DataTypes);

// Relations
Category.hasMany(Product, { foreignKey: "categoryId" });
Product.belongsTo(Category, { foreignKey: "categoryId" });

module.exports = { sequelize, User, Category, Product };
