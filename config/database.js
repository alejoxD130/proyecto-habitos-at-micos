const mongoose = require('mongoose');
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
const connectDB = async () => {
  try {
    // Ponemos el link directamente aquí para que NO sea "undefined"
    const url = "mongodb+srv://rodriguezjosealejandro4_db_user:hLTiDVykSjn9DhYJ@cluster0.qd31632.mongodb.net/habitosApp?appName=Cluster0";
    
    console.log("⏳ Intentando conectar con el link directo...");
    
    await mongoose.connect(url);
    
    console.log('✅ ¡CONECTADO POR FIN A MONGO!');
  } catch (error) {
    console.error('❌ Error de conexión:', error.message);
  }
};

module.exports = connectDB;