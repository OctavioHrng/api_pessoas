const mongoose = require("mongoose")

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, { // AQUI ESTAVA SENDO CHAMADO A VARIÁVEL PELO NOME ERRADO
            serverSelectionTimeoutMS: 8000,
        });
        console.log("MongoDB conectado!");

    } catch (err) {
        console.log("Erro ao conectar no MongoDB", err.message);
        process.exit(1)
    }
}
module.exports = { connectDB }; //chave em vez de parentes