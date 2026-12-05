
require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");
require("./models");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL veritabanı bağlantısı başarılı.");

    await sequelize.sync();
    console.log("Veritabanı tabloları başarıyla oluşturuldu.");

    app.listen(PORT, () => {
      console.log(`SETRA API http://localhost:${PORT} adresinde çalışıyor.`);
    });
  } catch (error) {
    console.error("Sunucu başlatma hatası:", error.message);
    process.exit(1);
  }
};

startServer();
