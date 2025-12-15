import { DataTypes } from "sequelize";
import { sequelize } from "src/config/sequelize.js";

export class user extends model {}

user.init(
  {id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.STRING
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      password: {
        type: DataTypes.STRING
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE
      }
    
  },
  {
    sequelize,
    modelName: "user",
  });
