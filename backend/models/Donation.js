const { DataTypes } = require("sequelize");

const sequelize =
  require("../config/database");

const User =
  require("./User");

const Donation =
  sequelize.define("Donation", {

    bloodType: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    hospital: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    note: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    // Bagisi alan kullanici
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    // Kaydi olusturan yetkili
    createdBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

  });

// Kullanici iliskisi
User.hasMany(Donation, {
  foreignKey: "userId",
});

Donation.belongsTo(User, {
  foreignKey: "userId",
});

module.exports = Donation;