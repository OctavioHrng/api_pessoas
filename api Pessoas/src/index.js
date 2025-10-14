require("dotenv").config(); //chamada errada (estava usando , e é .)
const { connectDB } = require("./config/db");
const { startServer } = require("./server"); //require errado

/* (async () => {
    await connectDB();
    console.log("Conexão OK.");
    process.exit(0);
})();
 */ //----------REMOVE ESTE BLOCO

(async () => {
    await connectDB();
    startServer(process.env.PORT || 3000); //chama a conexão aqui com o server
})();