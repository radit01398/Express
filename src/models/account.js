import { DataTypes } from "sequelize";
import { sequelize } from "src/config/sequelize.js";


export class Account extends Model { }



Account.init({
    id: {
        primaryKey: true,
        type: DataTypes.STRING,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    userId: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
            model: 'Users',
            key: 'id'
        }
    },
    bankName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    accountNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    accountType: {
        type: DataTypes.ENUM('savings', 'checking', 'fixed', ),
        allowNull: false,
        defaultValue: 'savings'

    },
    balance: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        defaultValue: 0.00
    },
    currency: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'USD'
    },
    status: {
        type: DataTypes.ENUM('active', 'inactive', 'dormant'),
        allowNull: false,
        defaultValue: 'active'
    },
},
{
    sequelize,
    modelName: "Account",
}   
)