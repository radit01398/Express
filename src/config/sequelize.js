import { config } from './env.js';
import { Sequelize } from 'sequelize';



//export const sequelize = new Sequelize(config.db.name, config.db.user, config.db.pass, {
  //logging: false,
  //host: 'localhost',
  //dialect: 'postgres',
  //dialectOptions: {
    //ssl: isProduction ? {
      //requuire: true,
      //rejectUn
  //  }
//});

const isProduction = process.env.NODE_ENV === 'production';

export const sequelize = new Sequelize(config.databaseURI, {
  loggin: false,
  dialect: 'postgres',
  dialectOptions: {
    ssl: isProduction ? {
      require: true,
      rejectUnauthorized: false
    } : false
  }
});