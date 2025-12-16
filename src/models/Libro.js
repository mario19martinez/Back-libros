const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  sequelize.define(
    "libro",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      titulo: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      autor: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      anioPublicacion: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      editorial: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      comentarios: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      existencias: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        validate: {
          min: 0,
        },
      },
      estado: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      timestamps: true,
    }
  );
};
