const bcrypt = require("bcrypt");

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      email: { type: DataTypes.STRING, unique: true, allowNull: false },
      password: { type: DataTypes.STRING, allowNull: false },
      isAdmin: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false, // <-- Set the default for isAdmin (usually false)
      },
      role: {
        type: DataTypes.ENUM("customer", "admin", "editor"), // Use ENUM for defined roles
        allowNull: false,
        defaultValue: "customer", // <-- Set the default role here
      },
    },
    {
      hooks: {
        beforeCreate: async (user) => {
          const bcrypt = require("bcrypt");
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        },
      },
    }
  );

  return User;
};
