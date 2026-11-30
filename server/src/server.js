require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SETRA API http://localhost:${PORT} adresinde çalışıyor.`);
});