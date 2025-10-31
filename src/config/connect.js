require("dotenv").config();
const { Sequelize } =require("sequelize");
const sequelize = new Sequelize(process.env.DB_NAME,process.env.DB_USER,process.env.DB_PASS, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false,
});

class Database {
    async connect() {
        try {
            await sequelize.authenticate();
            console.log('Kết nối database thành công 🥇.');
        } catch (error) {
            console.error('Kết nối database không thành công .', error);
        }
    }
}

module.exports = new Database();