const { Sequelize } = require("sequelize");


const sequelize = new Sequelize("Task", "task", "123456", {
    host: "localhost",
    dialect: "postgres",
});

module.exports = sequelize;