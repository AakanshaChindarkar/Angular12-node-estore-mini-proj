const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("angular_node_proj", "root", "", {
  host: "mysql",
  dialect: "mysql",
  logging: false,
});

module.exports = sequelize;
