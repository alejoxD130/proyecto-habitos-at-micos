const mongoose = require('mongoose');

// Ponemos el link directamente aquí para probar
const MONGO_URI = "mongodb+srv://rodriguezjosealejandro4_db_user:bogc6LgXEXTgh7O3@cluster0.n5rc1bn.mongodb.net/habitosApp?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ ¡CONECTADO POR FIN!"))
  .catch(err => {
    console.error("❌ Error de conexión directo:");
    console.error(err);
  });

module.exports = mongoose;